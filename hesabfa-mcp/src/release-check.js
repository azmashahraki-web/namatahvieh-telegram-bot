// Short-lived release validation. Only local, read-only MCP calls. Never log accounting data.
export async function verifyRelease(port){
  let id=0;
  const call=async(method,params)=>{
    const r=await fetch('http://127.0.0.1:'+port+'/mcp',{method:'POST',signal:AbortSignal.timeout(40000),
      headers:{'Content-Type':'application/json',Accept:'application/json, text/event-stream'},
      body:JSON.stringify({jsonrpc:'2.0',id:++id,method,params})});
    const raw=await r.text();
    const msg=JSON.parse(raw.startsWith('event:')?raw.split('data: ')[1]:raw);
    if(!msg.result)throw Error();
    return msg.result;
  };
  const tools=(await call('tools/list',{})).tools;
  console.log('PALIZ_CHECK tools '+tools.length);
  async function check(short,args={}){
    const name='hesabfa_'+short;
    try{
      if(!tools.find(t=>t.name===name)?.annotations?.readOnlyHint)throw Error();
      const out=await call('tools/call',{name,arguments:args});
      const raw=out.content[0].text;
      if(out.isError){
        console.log('PALIZ_CHECK '+short+' error '+(raw.match(/API error (\d+)/)?.[1]??'unknown'));
        return;
      }
      if(raw.includes('[Output truncated by bridge')){console.log('PALIZ_CHECK '+short+' truncated');return;}
      const value=JSON.parse(raw);
      if(value==null||value.Success===false)throw Error();
      console.log('PALIZ_CHECK '+short+' ok');
      return value;
    }catch{console.log('PALIZ_CHECK '+short+' invalid');}
  }
  const page={queryInfo:{take:1,skip:0}};
  const range={startDate:'2026-12-19T00:00:00',endDate:'2026-12-19T23:59:59'};
  await check('business_info');
  for(const type of [1,2]){
    const p=await check('list_receipts',{type,...page});
    await check('list_checks',{type,take:2});
    const first=p?.List?.[0];
    if(first?.Number)await check('receipt',{type,number:first.Number});
    if(first?.Id)await check('receipts_by_id',{type,idList:[first.Id]});
  }
  for(const key of ['document','bank_transfer','warehouse_receipt']){
    const p=await check('list_'+key+'s',{...page,...(key==='warehouse_receipt'?{type:1}:{})});
    if(p?.List?.[0]?.Number)await check(key,{number:p.List[0].Number});
    if(key==='warehouse_receipt'&&p?.List?.[0]?.Id)await check('warehouse_receipts_by_id',{idList:[p.List[0].Id]});
  }
  for(const k of ['journal','trial_balance','balance_sheet','profit_and_loss','inventory','debtors_creditors']){
    const report=await check('report_'+k,{...range,...(k==='journal'?{take:1}:{})});
    if(k==='journal'&&report?.List?.[0]?.AccountPath)await check('report_trial_balance_items',{...range,accountPath:report.List[0].AccountPath});
  }
  for(const [list,key] of [['banks','bank'],['cashes','cash'],['petty_cashes','petty_cash']]){
    const accounts=await check(list);
    if(accounts?.[0]?.Code)await check('report_'+key,{...range,code:accounts[0].Code});
  }
  for(const k of ['item','contact','invoice']){
    const row=(await check('list_'+k+'s',page))?.List?.[0];
    if(row?.Id)await check(k+'s_by_id',{idList:[row.Id]});
    if(k==='item'&&row?.Code)await check('all_warehouse_quantities',{codes:[row.Code]});
  }
  for(const k of ['accounts','fiscal_years','product_categories','service_categories','contact_categories','currency_table','default_price_list','change_hooks','list_discounts'])
    await check(k,k==='list_discounts'?page:{});
  console.log('PALIZ_CHECK done');
}
