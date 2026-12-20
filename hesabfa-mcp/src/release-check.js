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
  console.log('PALIZ_FINAL tools '+tools.length);
  async function check(short,args={}){
    const name='hesabfa_'+short;
    try{
      if(!tools.find(t=>t.name===name)?.annotations?.readOnlyHint)throw Error();
      const out=await call('tools/call',{name,arguments:args});
      const raw=out.content[0].text;
      if(out.isError){
        if(short==='currency_table' && /چند ارزی|چندارزی|چند ارز|ارزی نیست|multi.currency/i.test(raw))console.log('PALIZ_FINAL currency prerequisite');
        console.log('PALIZ_FINAL '+short+' error '+(raw.match(/API error (\d+)/)?.[1]??'unknown'));
        return;
      }
      if(raw.includes('[Output truncated by bridge')){console.log('PALIZ_FINAL '+short+' truncated');return;}
      const value=JSON.parse(raw);
      if(value==null||value.Success===false)throw Error();
      console.log('PALIZ_FINAL '+short+' ok');
      return value;
    }catch{console.log('PALIZ_FINAL '+short+' invalid');}
  }
  const page={queryInfo:{take:1,skip:0}};
  const range={startDate:'2026-12-19T00:00:00',endDate:'2026-12-19T23:59:59'};

  for(const [key,args] of [['changes',{start:0}],['report_inventory',range],['report_trial_balance',range],['list_warehouse_receipts',{...page,type:1}]]){
    const v=await check(key,args);
    if(v?.page?.nextCursor)await check(key,{...args,resultCursor:v.page.nextCursor});
    let original=v?.data??v;
    if(key==='list_warehouse_receipts' && typeof original==='string'){
      let cursor=v.page.nextCursor;
      for(let i=0;cursor && i<5;i++){
        const part=await check(key,{...args,resultCursor:cursor});
        if(!part)return;
        original+=part.data;cursor=part.page.nextCursor;
      }
      if(!cursor)original=JSON.parse(original);
    }
    const first=original?.List?.[0];
    if(key==='list_warehouse_receipts'){
      if(first?.Number)await check('warehouse_receipt',{number:first.Number});
      if(first?.Id)await check('warehouse_receipts_by_id',{idList:[first.Id]});
    }
  }
  console.log('PALIZ_FINAL done');
}
