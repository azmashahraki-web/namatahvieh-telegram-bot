import test from 'node:test';
import assert from 'node:assert/strict';
import {registerExtended, operations, checks} from '../src/extended.js';
import {WriteConsentRequired} from '../src/permissions.js';

const date='2026-01-01';
const sample={code:'1',number:1,id:1,idList:[1],type:1,accountPath:'a',start:0,days:1,showAllAccounts:false,
  contacts:[{name:'a'}],items:[{code:'1',quantity:1,unitPrice:2,amount:2}],item:{title:'x'},codes:['1'],
  document:{date,debit:2,credit:2,transactions:[0,1].map(type=>({type,accountPath:'a',amount:2}))},
  transfer:{date,fromAmount:2,toAmount:2,fromBank:'1',toCash:'2'},url:'https://example.invalid/hook',index:1,
  table:[{from:'USD',to:'IRR',rate:1}],bank:'1',nationalCode:'1',birthDate:date,cardNumber:'1',mobile:'1',
  postalCode:'1',iban:'1',account:'1',dateTime:date,transactions:[{check:{number:1,amount:2,date,payerCode:'1',bankName:'test'}}]};
const page={List:[{Number:1,Transactions:[{Check:{Number:'02',Date:date,Status:0}}]}],FilteredCount:2};

test('65 additions use fixed routes, strict inputs, write consent and delete confirmation', async()=>{
  const registry=new Map();
  const calls=[];
  let granted=false;
  process.env.PALIZ_HOOK_URL_1=sample.url;
  process.env.PALIZ_HOOK_PASSWORD_1='dummy';
  registerExtended({registerTool:(name,config,call)=>registry.set(name,{...config,call})},{
    readPolicy:{policy:'read'},writePolicy:{policy:'write'},destructivePolicy:{policy:'danger'},
    read:async(path,data)=>{calls.push({path,data});return page;},
    write:async(path,data)=>{if(!granted)throw new WriteConsentRequired();calls.push({path,data});return {result:true};},
    result:v=>v,error:e=>e
  });
  assert.equal(registry.size,65);
  for(const {name,path,fields,mode} of operations){
    const {inputSchema:s,policy,call}=registry.get(name);
    const args=Object.fromEntries(Object.keys(fields).filter(k=>k in sample).map(k=>[k,sample[k]]));
    if(name==='hesabfa_save_check_receipt')delete args.number;
    const mutation=!['read','checks'].includes(mode);
    assert.equal(policy==='read',!mutation,name);
    if(mutation){
      assert.equal(s.safeParse(args).success,false,name);
      args[mode==='delete'?'confirmDelete':'confirm']=true;
      granted=false;
      assert.ok(await call(s.parse(args)) instanceof WriteConsentRequired,name);
    }
    assert.equal(s.safeParse({...args,apiKey:'invalid'}).success,false);
    granted=true;
    const value=await call(s.parse(args));
    assert.ok(!(value instanceof Error),name+' '+value);
    const sent=calls.pop();
    assert.equal(sent.path,path);
    assert.ok(!('confirm' in sent.data || 'confirmDelete' in sent.data));
    if(name==='hesabfa_remove_change_hook')assert.equal(sent.data.url,'');
    if(name==='hesabfa_set_change_hook')assert.equal(sent.data.hookPassword,'dummy');
    assert.equal(calls.length,0);
  }
  const invalid=(name,args)=>assert.equal(registry.get('hesabfa_'+name).inputSchema.safeParse({...args,confirm:true}).success,false);
  invalid('save_document',{document:{...sample.document,debit:3}});
  invalid('save_bank_transfer',{transfer:{...sample.transfer,fromCash:1}});
  const spent={type:2,dateTime:date,items:[{amount:2}],transactions:[{spendCheck:{date,amount:2,number:1}}],confirm:true};
  const tool=registry.get('hesabfa_save_check_receipt');
  assert.ok(await tool.call({...spent,type:1}) instanceof Error);
  await tool.call(tool.inputSchema.parse(spent));
  assert.equal(calls.pop().path,'receipt/save2');
  assert.ok(await registry.get('hesabfa_set_change_hook').call({index:1,url:'https://other.invalid',confirm:true}) instanceof Error);
  assert.equal(calls.length,0);
});
test('check filtering retains pagination and never invents status',async()=>{
  const a={type:1,take:1,skip:0};
  const first=await checks(async()=>page,{...a,checkNumber:'01'});
  assert.equal(first.rows.length,0);
  assert.equal(first.nextSkip,1);
  const last=await checks(async()=>page,{...a,skip:1,dueFrom:date,dueTo:date});
  assert.equal(last.rows[0].check.Status,0);
  assert.equal(last.nextSkip,null);
  await assert.rejects(checks(async()=>({List:[{}]}),a));
});

import {pageResult} from '../src/page.js';
test('large lists retain every row and reject changed snapshots',()=>{
  const rows=Array.from({length:500},(_,i)=>({i,s:'x'.repeat(300)}));
  const value={TotalCount:500,List:rows};
  let cursor,all=[];
  do{
    const p=pageResult(value,cursor);
    assert.ok(JSON.stringify(p,null,2).length<50000);
    all.push(...p.data.List);
    cursor=p.page.nextCursor;
    if(cursor)assert.throws(()=>pageResult({List:[]},cursor));
  }while(cursor);
  assert.deepEqual(all,rows);
});
test('compact rows and very large single receipts stay inside the transport cap',()=>{
  for(const value of [Array.from({length:400},()=>Object.fromEntries(Array.from({length:20},(_,i)=>['x'+i,0]))),{List:[{Items:'الف'.repeat(40000)}]}]){
    let cursor,rows=[],text='';
    do{
      const p=pageResult(value,cursor);
      assert.ok(JSON.stringify(p,null,2).length<50000);
      if(typeof p.data==='string')text+=p.data;
      else rows.push(...p.data);
      cursor=p.page.nextCursor;
    }while(cursor);
    assert.deepEqual(text?JSON.parse(text):rows,value);
  }
});
