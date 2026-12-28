'use strict';const {obs,weight,signed}=require('./native.cjs'),{physicalStock}=require('./stock.cjs');
function shortBank(C){
let result=[];for(let w=1;w<=4;w++){let seen=new Map(),tags=[137,138,139,...(w===1?[128]:Array.from({length:w-1},(_,j)=>129+j))];for(let j=0;j<10**w;j++){let q=String(j).padStart(w,'0');for(let k of tags){let idx=new Map(),l=Uint8Array.from(C,t=>{let y=obs(k,q,t);if(!idx.has(y))idx.set(y,idx.size);return idx.get(y)}),s=String.fromCharCode(...l);if(idx.size>1&&!seen.has(s))seen.set(s,{w,k,q,l})}}result.push([...seen.values()])}return result}
function paidMenu(C){let words=new Set(),mode=new Set(),out=[];function put(k,q){if(!q||q.length>9||q.length<1)return;let key=k+'/'+q;if(mode.has(key))return;mode.add(key);let ids=new Map(),l=Uint8Array.from(C,t=>{let y=obs(k,q,t);if(!ids.has(y))ids.set(y,ids.size);return ids.get(y)});let sig=q.length+'/'+String.fromCharCode(...l);if(ids.size>1&&!words.has(sig)){words.add(sig);out.push({w:q.length,k,q,l})}}
for(let t of C)for(let w=1;w<=9;w++)for(let j=0;j+w<=t.length;j++){let q=t.slice(j,j+w);put(139,q);put(138,q);if(j===0)for(let c=1;c<w;c++)put(128+c,q)}
for(let w=5;w<=9;w++){let mid=w>>1,grams=v=>[...new Set(C.flatMap(t=>Array.from({length:t.length-v+1},(_,i)=>t.slice(i,i+v))))].slice(0,70);for(let x of grams(mid))for(let y of grams(w-mid))put(139,x+y)}
return out}
module.exports={shortBank,paidMenu};
