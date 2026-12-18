'use strict';
function pc(n){let s=0; for(;n;n&=n-1)++s; return s;}
const parity=Array.from({length:64},(_,i)=>pc(i)&1);
const basis=[0,1,2,4,8,16,32];
const expected=[[18,0,0],[20,0,0],[6,70,240]];
const results=[];
for(let ell of [4,6,8]){
 const B=[...basis,(1<<(ell-2))-1];
 function allowed(z){
  const w=Math.abs(B.reduce((v,x)=>v+(parity[x&z]?-1:1),0));
  const table={0:null,2:[-3,9],4:[3],6:[1]};
  if(!(w in table))throw Error('unexpected magnitude in nontrivial character');
  return table[w];
 }
 const X=[[],[]];for(let x=0;x<64;x++)X[parity[x]].push(x);
 const rows=[];
 for(let z=1;z<32;z++){
  const a=allowed(z),b=allowed(z^63);if(!a||!b)continue;
  const e=new Set(),o=new Set();
  for(let u of a)for(let v of b){
   e.add((7-(u+v)/2)/2);o.add((4-(u-v)/2)/2);
  }
  rows.push([z,[...e],[...o]]);
 }
 const survivors=[],visits=[];
 for(let side=0;side<2;side++){
  const fixed=rows.map(([z,e,o])=>[X[side].reduce((r,x,i)=>parity[x&z]?r|(1<<i):r,0),side?o:e]).sort((a,b)=>a[1].length-b[1].length);
  let count=0;const good=[];
  function rec(S,at,j){
   if(j){for(let t=at;t<=32-j;t++)rec(S|(1<<t),t+1,j-1);return;}
   count++;
   for(let [mask,target] of fixed)if(!target.includes(pc(S&mask)))return;
   good.push(S>>>0);
  }
  rec(0,0,side?4:7);visits.push(count);survivors.push(good);
 }
 let joint=0;
 for(let E of survivors[0])for(let O of survivors[1]){
  const C=[];
  for(let i=0;i<32;i++){if(E>>>i&1)C.push(X[0][i]);if(O>>>i&1)C.push(X[1][i]);}
  let pass=true;
  for(let z=1;z<64;z++){
   const a=allowed(z);if(a&&!a.includes(C.reduce((s,x)=>s+(parity[x&z]?-1:1),0))){pass=false;break;}
  }
  if(pass)joint++;
 }
 const raw=[rows.length,survivors[0].length,survivors[1].length];
 if(visits[0]!==3365856||visits[1]!==35960||joint!==0||JSON.stringify(raw)!==JSON.stringify(expected[(ell-4)/2]))throw Error('replay mismatch');
 results.push({ell,B,visits,rows:raw[0],even:raw[1],odd:raw[2],joint});
}
console.log(JSON.stringify(results));