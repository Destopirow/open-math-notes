'use strict';
// Independently tally every true physical r4 path; tree JSON from the clean frozen seed-1 builder only.
const tree=JSON.parse(require('node:fs').readFileSync(process.argv[2],'utf8'));
const run=(tree)=>{
let tally=[0,0,0], by={}, modes={}, hist={}, terminals={}, n=0, deepest=0, visits=0, minBalance=9, totalMass=0;
const A='0123456789', facts=[1];for(let i=1;i<=9;i++)facts.push(facts[i-1]*i);
function observed(a,q,c,t){
  if (!['Y','G','L','R'].includes(a) || !/^[0-9]{1,9}$/.test(q)) throw Error('illegal physical query');
  if (a==='Y') return Array.from(q).filter(d=>t.indexOf(d)>=0).length;
  if (a==='G'){
    if(q.length===1){if(c!==1)throw Error('wrong unary packing');return t.startsWith(q)?10:0} // official unary (1)/(0), serialized without a cut
    if(!Number.isInteger(c)||c<=0||c>=q.length)throw Error('bad physical cut');
    let z=0;for(let i=0;i<q.length;i++) if(t[i]===q[i])z+=i<c?10:1;return z;
  }
  if(a==='L'){
    const p=Array.from(q).map(d=>t.indexOf(d)).filter(x=>x>=0), lens=Array(p.length).fill(1);
    let z=0;for(let i=0;i<p.length;i++){for(let j=0;j<i;j++)if(p[j]<p[i])lens[i]=Math.max(lens[i],1+lens[j]);z=Math.max(z,lens[i])}return z;
  }
  let z=0;
  for(let w=q.length;w>=2;--w){let count=0;for(let j=0;j+w<=q.length;j++){for(let k=0;k+w<=t.length;k++){if(t.slice(k,k+w)===q.slice(j,j+w)){count++;break}}}z=16*z+count;}return z;
}
function pay(b,used,q){const w=q.length, cost=used.has(w)?2:1; used.add(w);return Math.max(0,b-cost)}
function score(t){
  if(observed('Y','023456789',0,t)!==4)return;
  n++; const used=new Set, k=t.length, w=facts[9-k];
  totalMass+=w;let b=pay(10,used,'023456789'), p=tree, h=[], steps=0;
  const typeBit=t.includes('1')?1:0;
  while(p.a){
    const {a,q,c}=p;const r=observed(a,q,c,t);
    if(steps===0&&(a!=='Y'||q!=='1111223'||Math.floor(r/4)!==typeBit))throw Error('first physical code');
    if(steps===1&&(a!=='Y'||q!==('0000667'+(4+typeBit))||r>7))throw Error('second physical code');
    if(++steps>20)throw Error('nonterminating');
    h.push(r); b=pay(b,used,q);
    if(steps===2&&b!==7)throw Error('fee for prefix');
    modes[a]=(modes[a]??0)+1;visits++; minBalance=Math.min(minBalance,b);
    p=p.next?.[r];if(!p)throw Error('missing exact observed branch');
  }
  if(p.zero||typeof p.guess!=='string'||!/^[0-9]*$/.test(p.guess))throw Error('missing active S');
  if(steps<2)throw Error('prefix aborted');
  deepest=Math.max(deepest,steps);
  const c=t===p.guess,gain=w*(c?b:-1), knd=c?(b>0?0:1):2;
  const l=by[k]??=[0,0,0,0,0,0];l[0]++;l[1]+=w;l[2]+=gain;l[3+knd]++;
  tally[knd]++;terminals[b]??=[0,0];terminals[b][+c]++;hist[h.slice(0,2).join(',')]=(hist[h.slice(0,2).join(',')]??0)+gain;
}
for(let k=0;k<=9;k++){const pool=Array.from(A).filter(x=>x!==String(k));function emit(t,U){if(t.length===k){score(t);return;}for(let i=0;i<U.length;i++){emit(t+U[i],U.slice(0,i).concat(U.slice(i+1)));}}emit('',pool);}
let value=Object.values(by).reduce((s,l)=>s+l[2],0);
return {n,totalMass,value,tally,by,modes,hist,terminals,visits,minBalance,deepest,assertedTreeValue:tree.p};
};
const result=run(tree);
const expected={"n":10080,"totalMass":403200,"value":1521504,"tally":[9741,0,339],"by":{"4":[1680,201600,868560,1680,0,0],"5":[8400,201600,652944,8061,0,339]}};
for(const key of Object.keys(expected))if(JSON.stringify(result[key])!==JSON.stringify(expected[key]))throw Error('wrong r4 '+key);
if(result.assertedTreeValue!==result.value)throw Error('claimed tree score inconsistent');
console.log(JSON.stringify(result));
