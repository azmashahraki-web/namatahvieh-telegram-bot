import {createHash} from 'node:crypto';

// Stateless continuation. Re-fetch with identical arguments and reject a changed snapshot.
// Keep JSON valid, preserve aggregates and never split rows unless a single row is oversized.
export function pageResult(value,cursor){
  const raw=JSON.stringify(value);
  if(!cursor && JSON.stringify(value,null,2).length<=48000)return value;
  const hash=createHash('sha256').update(raw).digest('hex');
  const [digest,start]=cursor?.split(':')??[hash,'0'];
  if(digest!==hash)throw Error('Data changed. Restart from the first page.');
  const offset=Number(start);
  const key=Array.isArray(value)?null:Object.keys(value??{}).filter(k=>Array.isArray(value[k]))
    .sort((a,b)=>value[b].length-value[a].length)[0];
  const rows=key===null?value:value?.[key];
  const wrap=(chunk,end,total,unit)=>({page:{offset,total,unit,nextCursor:end<total?hash+':'+end:null},data:chunk});
  if(!cursor?.endsWith(':text')&&Array.isArray(rows)&&offset<rows.length){
    const slice=n=>key===null?rows.slice(offset,offset+n):{...value,[key]:rows.slice(offset,offset+n)};
    const overhead=JSON.stringify({data:slice(0)},null,2).length;
    const wide=rows.some(row=>{
      const text=JSON.stringify([row],null,2);
      return text.length+overhead+text.split('\n').length*4>43000;
    });
    let low=0,high=wide?0:Math.min(500,rows.length-offset);
    while(low<high){
      const mid=Math.ceil((low+high)/2);
      if(JSON.stringify(wrap(slice(mid),offset+mid,rows.length,key??"rows"),null,2).length<=44000)low=mid;
      else high=mid-1;
    }
    if(low)return wrap(slice(low),offset+low,rows.length,key??'rows');
  }
  if(offset>=raw.length)throw Error('Invalid continuation offset.');
  const end=offset+20000;
  const part=wrap(raw.slice(offset,end),end,raw.length,'JSON text; join fragments before parsing');
  if(part.page.nextCursor)part.page.nextCursor+=':text';
  return part;
}
