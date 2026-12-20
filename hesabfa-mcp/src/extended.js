import {pageResult} from './page.js';
import * as z from 'zod/v4';

const str = z.string().trim().min(1);
const int = z.int().nonnegative();
const code = z.union([str, int]);
const record = z.record(str, z.unknown());
const many = z.array(record).min(1);
const ids = { idList: z.array(z.int().positive()).min(1) };
const byId = { id: z.int().positive().optional(), idList: ids.idList.optional() };
const query = { queryInfo: record.describe('Hesabfa filters, sortBy, sortDesc, take, skip').default({take:20,skip:0}) };
const number = code;
const type = int;
const receiptType = z.int().min(1).max(6).describe('1 receive, 2 pay, 3 income, 4 expense, 5 other receive, 6 other pay');
const date = str.regex(/^\d{4}-\d{2}-\d{2}(?:[ T].+)?$/).describe('Gregorian ISO date or timestamp');
const range = {startDate:date.optional(),endDate:date.optional(),project:z.string().optional()};
const index = z.int().min(1).max(3).default(1);
const amount = z.number().positive();
const documentSchema = z.looseObject({
  date, debit:amount, credit:amount,
  transactions:z.array(z.looseObject({accountPath:str,amount,type:z.int().min(0).max(1)})).min(2)
}).refine(d => {
  const sum = t => d.transactions.reduce((n,x)=>n+(x.type===t?x.amount:0),0);
  return d.debit===d.credit && [0,1].every(t=>Math.abs(sum(t)-d.debit)<0.000001);
},'Debit and credit must balance and match transactions (0 debit, 1 credit).');
const transfer = z.looseObject({date,fromAmount:amount,toAmount:amount,
  ...Object.fromEntries(['from','to'].flatMap(p=>['Bank','Cash','PettyCash'].map(k=>[p+k,z.union([z.string(),int]).optional()])))
}).refine(t=>['from','to'].every(p=>['Bank','Cash','PettyCash'].filter(k=>t[p+k]).length===1),
'Select exactly one source and one destination account.');

export const operations = [];
function add(name,path,fields={},mode='read',help=''){
  operations.push({name:'hesabfa_'+name,path,fields,mode,help});
}
add('contacts_by_id','contact/getById',ids);
add('batch_save_contacts','contact/batchSave',{contacts:many},'write');
add('contact_link','contact/getContactLink',{code,showAllAccounts:z.boolean(),days:z.int().positive()},'write','Creates a private link. Never share without permission.');
add('change_hooks','setting/GetChangeHook');
add('set_change_hook','setting/SetChangeHook',{index,url:z.url({protocol:/^https$/})},'admin','Sends business changes externally. Only the preconfigured destination is allowed.');
add('remove_change_hook','setting/SetChangeHook',{index},'delete','Remove this webhook slot.');
add('invoices_by_id','invoice/getById',byId);
add('online_invoice_url','invoice/getOnlineInvoiceUrl',{number,type},'write','Private invoice link. Never share without permission.');
add('items_by_id','item/getById',ids);
add('batch_save_items','item/batchSave',{items:many},'write');
add('all_warehouse_quantities','item/GetQuantity2',{codes:z.array(code).min(1)});
add('update_opening_quantity','item/UpdateOpeningQuantity',{items:z.array(z.looseObject({code,quantity:z.number(),unitPrice:z.number().nonnegative(),warehouseCode:code.optional()})).min(1)},'admin');
add('receipt','receipt/get',{type:receiptType,number});
add('receipts_by_id','receipt/GetById',{type:receiptType,...byId});
add('list_receipts','receipt/getReceipts',{type:receiptType,...query});
add('list_checks','receipt/getReceipts',{type:receiptType,take:z.int().min(1).max(100).default(30),skip:int.default(0),
  checkNumber:str.optional(),sayyad:str.optional(),dueFrom:z.iso.date().optional(),dueTo:z.iso.date().optional()},
  'checks','چک‌های رسیدها. One page of vouchers per type. Follow nextSkip even on empty matches. No clearing status inferred.');
const leg = {number:code,date,amount};
add('save_check_receipt','receipt/save2',{type:receiptType,dateTime:date,number:code.optional(),description:str.optional(),
  project:str.optional(),currency:str.optional(),currencyRate:amount.optional(),items:many,
  transactions:z.array(z.union([z.strictObject({check:z.strictObject({...leg,sayyad:str.optional(),payee:str.optional(),bankCode:code.optional(),payerCode:code.optional(),bankName:str.optional(),bankBranch:str.optional()})}),
  z.strictObject({spendCheck:z.strictObject(leg)})])).min(1)},'write',
  'ثبت چک دریافتی، پرداختی یا خرج چک. Items use account/contactCode and amount. For mixed cash and checks use save_receipt_detailed.');
for(const [name,method,more] of [
  ['balance_sheet','balanceSheet'],['debtors_creditors','debtorsCreditors'],['inventory','inventory'],
  ['profit_and_loss','profitandlossStatement'],['trial_balance','trialBalance'],
  ['trial_balance_items','trialBalanceItems',{accountPath:str}],['bank','bank',{code}],
  ['cash','cash',{code}],['petty_cash','pettyCash',{code}],['journal','journal',{take:z.int().min(1).max(100).default(20),skip:int.default(0)}]
]) add('report_'+name,'report/'+method,{...range,...more});
add('changes','setting/getChanges',{start:int});
for(const [name,method] of Object.entries({fiscal_years:'FiscalYears',cashes:'Cashes',petty_cashes:'PettyCashes',
  product_categories:'ProductCategories',service_categories:'ServiceCategories',contact_categories:'ContactCategories',
  currency_table:'CurrencyTable',accounts:'Accounts',default_price_list:'DefaultPriceList'})) add(name,'setting/get'+method);
add('set_currency_table','setting/setCurrencyTable',{table:z.array(z.strictObject({from:str,to:str,rate:amount})).min(1)},'admin');
add('warehouse_receipt','warehouse/get',{number});
add('warehouse_receipts_by_id','warehouse/GetById',byId);
add('list_warehouse_receipts','warehouse/getReceipts',{type,...query});
for(const [name,group,list,field] of [['document','document','getDocuments',{document:documentSchema}],
  ['bank_transfer','bankTransfer','getTransfers',{transfer}]]){
  add(name,group+'/get',{number});
  add('list_'+name+'s',group+'/'+list,query);
  add('save_'+name,group+'/save',field,'write');
  add('delete_'+name,group+'/delete',{number},'delete');
}
add('discount','disCountItem/get',{contactCode:z.union([int,z.string()]).optional(),productCode:z.union([int,z.string()]).optional(),contactPath:z.string().optional(),productPath:z.string().optional(),tag:z.string().optional()});
add('discounts_by_id','disCountItem/getById',ids);
add('list_discounts','disCountItem/getItems',query);
add('save_discount','disCountItem/save',{item:record},'write');
add('batch_save_discounts','disCountItem/batchSave',{items:many},'write');
add('delete_discounts','disCountItem/delete',ids,'delete');
const nationalCode=str,birthDate=date,cardNumber=str,iban=str;
add('inquiry_credit','inquiry/credit');
for(const [name,path,fields] of [
  ['national_identity','nationalIdentity',{nationalCode,birthDate}],['mobile_match','checkMobileAndNationalCode',{nationalCode,mobile:str}],
  ['card_match','checkCardAndNationalCode',{nationalCode,cardNumber,birthDate}],['iban_match','checkIbanAndNationalCode',{nationalCode,birthDate,iban}],
  ['iban','iban',{iban}],['card','card',{cardNumber}],['card_to_iban','cardToIban',{cardNumber}],
  ['account_to_iban','accountToIBAN',{account:str,bank:code}],['postal_code','postalCode',{postalCode:str}]
]) add('inquiry_'+name,'inquiry/'+path,fields,'write','Potentially chargeable inquiry. Requires explicit permission for the data and cost.');

export async function checks(read,a){
  const {type,take,skip,checkNumber,sayyad,dueFrom,dueTo}=a;
  const page=await read('receipt/getReceipts',{type,queryInfo:{sortBy:'DateTime',sortDesc:true,take,skip}});
  if(!Array.isArray(page?.List)) throw Error('Unexpected voucher page.');
  const rows=[];
  for(const r of page.List){
    if(!Array.isArray(r.Transactions)) throw Error('Missing transactions. Inspect receipt by number.');
    for(const t of r.Transactions){
      const c=t.Check??t.SpendCheck;
      if(!c)continue;
      const d=c.Date?.slice(0,10);
      if(checkNumber && String(c.Number)!==checkNumber || sayyad && String(c.Sayyad)!==sayyad ||
        dueFrom && (!d||d<dueFrom) || dueTo && (!d||d>dueTo)) continue;
      rows.push({voucher:r.Number,voucherDate:r.DateTime,transactionType:t.Type,check:c});
    }
  }
  const next=skip+page.List.length;
  const total=page.FilteredCount??page.TotalCount;
  return {type,skip,scanned:page.List.length,rows,nextSkip:page.List.length && (total==null?page.List.length===take:next<total)?next:null};
}

export function registerExtended(server,{read,write,result,error,readPolicy,writePolicy,destructivePolicy}){
  for(const {name,path,fields,mode,help} of operations){
    const mutating=!['read','checks'].includes(mode);
    const confirm=mode==='delete'?'confirmDelete':'confirm';
    const schema=z.strictObject({...fields,...(mutating?{[confirm]:z.literal(true),requestUniqueId:z.uuid().optional()}:{resultCursor:z.string().regex(/^[a-f0-9]{64}:[0-9]{1,12}(:text)?$/).optional().describe('If page.nextCursor is present, repeat identical arguments with this token until null. Then advance upstream skip.') })});
    server.registerTool(name,{
      description:[name.slice(8).replaceAll('_',' '),path,help,mutating?'Only after explicit user approval. Reuse the same requestUniqueId on retries.':''].join(' '),
      inputSchema:schema,
      ...(mutating?(mode==='write'?writePolicy:destructivePolicy):readPolicy)
    },async args=>{
      try{
        const {[confirm]:_,requestUniqueId,resultCursor,...data}=args;
        if(fields===byId || path==='receipt/GetById'){
          if(!data.id&&!data.idList)throw Error('Supply id or idList.');
        }
        if(data.startDate && data.endDate && data.startDate.slice(0,10)>data.endDate.slice(0,10))throw Error('Invalid report range.');
        if(mode==='checks')return result(pageResult(await checks(read,data),resultCursor));
        if(name==='hesabfa_save_check_receipt'){
          for(const t of data.transactions){
            if(t.spendCheck && data.type!==2)throw Error('Spend only on a payment voucher.');
            if(t.check && (data.type%2 ? !t.check.payerCode||!t.check.bankName : !t.check.bankCode||!t.check.payee))
              throw Error('Receiving needs payerCode and bankName. Paying needs bankCode and payee.');
          }
          const total=data.items.reduce((s,x)=>s+(typeof x.amount==='number'&&x.amount>0?x.amount:NaN),0);
          if(!(Math.abs(total-data.transactions.reduce((s,t)=>s+(t.check??t.spendCheck).amount,0))<0.000001))throw Error('Check and item totals differ.');
        }
        if(path==='setting/SetChangeHook'){
          if(mode==='delete')data.url='';
          else {
            if(data.url!==process.env['PALIZ_HOOK_URL_'+data.index])throw Error('Destination must be pre-approved in Render.');
            data.hookPassword=process.env['PALIZ_HOOK_PASSWORD_'+data.index];
            if(!data.hookPassword)throw Error('Configure the webhook password in Render.');
          }
        }
        if(mutating){
          const saved=await write(path,data,requestUniqueId);
          return result(path==='setting/SetChangeHook'?{requestUniqueId:saved.requestUniqueId,accepted:true}:saved);
        }
        const value=await read(path,data);
        if(path==='setting/GetChangeHook'){
          return result([value].flat().filter(Boolean).map(h=>({index:h.index??h.Index,configured:Boolean(h.url??h.Url??h.URL)})));
        }
        return result(pageResult(value,resultCursor));
      }catch(e){
        if(path==='setting/SetChangeHook' && e.constructor.name!=='WriteConsentRequired' && !e.message.includes('in Render.'))
          return error(Error('Webhook update failed. Check configuration before retrying.'));
        return error(e);
      }
    });
  }
}
