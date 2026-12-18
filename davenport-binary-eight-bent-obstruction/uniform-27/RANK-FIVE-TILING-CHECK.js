'use strict';
function pc(n) { let s=0; for(;n;n&=n-1) ++s; return s; }
function pair(X,t){return X.filter(x=>X.includes(x^t)).length/2;}
const expected=[[[0,2,4,6,10,20,30]],[]], results=[];
for(let type=0;type<2;type++){
 const B=[];
 for(let x=0;x<8;x++){
  const a=x&1,b=(x>>1)&1,c=x>>2;
  const y=type===1?a*b*c+2*a*b:a*b+2*a*c;
  B.push(x+8*y);
 }
 const rows=[];
 for(let z=1;z<32;z++){
  const w=B.reduce((s,x)=>s+((pc(x&z)&1)?-1:1),0);
  if(w===0) continue;
  const targets={2:5,4:2,6:3};
  if(targets[Math.abs(w)]===undefined) throw new Error('unexpected B spectrum');
  let mask=0;for(let x=0;x<32;x++)if(pc(x&z)&1)mask|=1<<x;
  rows.push([mask,targets[Math.abs(w)]]);
 }
 const passing=[];
 let coverage=0;
 function rec(S,start,j){
  if(j){for(let t=start;t<=32-j;t++)rec(S|(1<<t),t+1,j-1);return;}
  coverage++;
  for(let [mask,target] of rows)if(pc(S&mask)!==target)return;
  passing.push(Array.from({length:32},(_,i)=>i).filter(i=>(S>>>i)&1));
 }
 rec(0,0,7);
 if(coverage!==3365856||JSON.stringify(passing)!==JSON.stringify(expected[type]))throw new Error('count mismatch');
 const missing=[];
 if(type===0)for(let t=1;t<32;t++)if(pair(B,t)===0){
   if(pair(passing[0],t)!==1)throw new Error('missing direction check');
   missing.push(t);
 }
 results.push({type,B,coverage,rows:rows.length,passing,missing});
}
console.log(JSON.stringify(results));