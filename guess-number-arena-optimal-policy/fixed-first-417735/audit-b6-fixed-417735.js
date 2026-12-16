'use strict';
// Independent literal certificate. Node.js, no dependencies or entrant code.
// Run: node audit-b6-fixed-417735.js
const assert=require('node:assert/strict');
const C='1803654 2803654 4803651 4803652 4803659 9803654 180365247 180365427 180365724 180365742 280365147 280365417 280365714 280365741 480365127 480365217 480365712 480365721 780365124 780365142 780365214 780365241 780365412 780365421'.split(' ');
const w=C.map(s=>s.length===7?2:1),N=C.length,F=(1<<N)-1;
const idx=b=>31-Math.clz32(b);
const heavy=(1<<6)-1;
const seenWeight=new Map();
function weight(B) {
  if(seenWeight.has(B))return seenWeight.get(B);
  let wB=0;
  for(let b=B;b;b&=b-1)wB+=w[idx(b&-b)];
  seenWeight.set(B,wB);return wB;
}
function truth(mode,q,cut,s) {
  if(mode==='Y')return [...q].filter(d=>s.includes(d)).length;
  if(mode==='G'){
    let a=0,b=0;
    for(let i=0;i<q.length;i++)if(q[i]===s[i]) i<cut?a++:b++;
    return 10*a+b;
  }
  if(mode==='R'){
    // Count every literal window occurrence; do not infer from Boolean arc masks.
    let code=0;
    for(let d=q.length;d>=2;d--){
      code*=10;
      for(let i=0;i+d<=q.length;i++)if(s.includes(q.slice(i,i+d)))code++;
    }
    return code;
  }
  // LCS monotone matching via distinct target digits and increasing query positions.
  // Bit-vector form of the textbook LCS DP; bit k marks a unit increment in the current row.
  let b=0;
  for(const d of q){
    let j=s.indexOf(d), x=(j<0?0:1<<j)|b;
    b=x&~(x-((b<<1)|1));
  }
  let n=0;
  for(;b;b&=b-1)n++;
  return n;
}
function split(B,m,q,g,fn=truth){
  const b=new Map();
  for(let t=B;t;t&=t-1){
    const one=t&-t,i=idx(one),r=fn(m,q,g,C[i]);
    b.set(r,(b.get(r)||0)|one);
  }
  return b;
}
// A second scoring implementation for actual play, separate from the catalog formulas.
function witnessTruth(m,q,g,s) {
  if(m==='Y'){
    let a=0; for(const d of '0123456789') if(s.includes(d))a+=q.split(d).length-1; return a;
  }
  if(m==='G'){
    const hit=[...q].map((x,i)=>Number(s[i]===x));
    return 10*hit.slice(0,g).reduce((a,b)=>a+b,0)+hit.slice(g).reduce((a,b)=>a+b,0);
  }
  if(m==='L'){
    const dp=Array.from({length:q.length+1},()=>Array(s.length+1).fill(0));
    for(let i=1;i<=q.length;i++)for(let j=1;j<=s.length;j++)
      dp[i][j]=q[i-1]===s[j-1]?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
    return dp[q.length][s.length];
  }
  const arcs=new Set([...s].slice(1).map((x,i)=>s[i]+x));
  const runEnds=[];
  let run=0;
  for(let i=1;i<q.length;i++){
    if(arcs.has(q[i-1]+q[i]))run++;
    else if(run){runEnds.push(run);run=0;}
  }
  if(run)runEnds.push(run);
  let code=0;
  for(let d=q.length;d>=2;d--)
    code=10*code+runEnds.reduce((a,x)=>a+Math.max(x-d+2,0),0);
  return code;
}
const policy=new Map([
  [F,'R65418'],[129,'L2'],[8388642,'Y21'],[2085916,'L712'],[33804,'L8147'],
  [851968,'R9124'],[1200128,'L8214'],[135168,'G2'],[2106176,'R4724'],
  [8704,'G1'],[4196352,'G2'],
]);
function actual(){
  const visited=new Set(),leaves=new Set();
  function play(B,b,H){
    if(!(B&(B-1))){
      const i=idx(B);assert(!leaves.has(i));leaves.add(i);
      return b*w[i]; // explicit correct S C[i]
    }
    const a=policy.get(B);assert(a && !visited.has(B));visited.add(B);
    const mode=a[0],q=a.slice(1),m=q.length;
    assert(/^[GLRY][0-9]{1,9}$/.test(a));
    assert(mode!=='G'||m===1); // all actual G actions have the one-count form
    const fee=1+Number(Boolean(H&(1<<m)));
    assert(b>=fee);
    const branches=split(B,mode,q,mode==='G'?1:0,witnessTruth);
    assert(branches.size>=2);
    const total=[...branches.entries()].map(([r,A])=>[A,play(A,b-fee,H|(1<<m)),r]);
    if(B===F)return total;
    return total.reduce((z,x)=>z+x[1],0);
  }
  const result=play(F,6,960).sort((a,b)=>a[0]-b[0]);
  assert.equal(visited.size,policy.size);
  assert.equal(leaves.size,24);
  assert.deepEqual(result.map(x=>x.slice(0,2)),[[129,12],[2085916,45],[2106176,18],[4196352,8],[8388642,20]]);
  return result;
}
function menus(){
  const cache=[];
  for(let m=1;m<=5;m++){
    const all=new Map();
    const add=(x,q,g)=>{
      const a=[...split(F,x,q,g).values()].sort((a,b)=>a-b);
      all.set(a.join(','),a);
    };
    for(let i=0;i<10**m;i++){
      const q=String(i).padStart(m,'0');
      for(const x of 'YLR')add(x,q,0);
      for(let g=1;g<Math.max(2,m);g++)add('G',q,g);
    }
    cache[m]=[...all.values()];
  }
  return cache;
}
function exact(){
  // Synthetic old action always buys the answer after paying 2.
  // All genuinely fresh inquiries keep their literal partitions.
  const A=menus(), memo=new Map(), restrictions=new Map();
  // A full-roster catalog is evaluated just once per pair (bucket,width).
  function restrict(B,m){
    const key=32*B+m;
    if(restrictions.has(key))return restrictions.get(key);
    const unique=new Map();
    for(const full of A[m]){
      const p=full.map(s=>s&B).filter(Boolean).sort((a,b)=>a-b);
      unique.set(p.join(','),p);
    }
    const result=[...unique.values()];
    restrictions.set(key,result);return result;
  }
  function upper(B,c){
    const W=weight(B),M=(B&heavy)?2:1;
    if(!(B&(B-1)))return c*W;
    return Math.max(0,(c-1)*W,(c+1)*M-W);
  }
  function val(B,c,mask){
    const W=weight(B),M=(B&heavy)?2:1;
    if(!c)return 0;
    if(!(B&(B-1)))return c*W;
    const key=B*512+c*64+mask;
    if(memo.has(key))return memo.get(key);
    let best=Math.max(0,(c+1)*M-W,(c-2)*W);
    if(c===1){memo.set(key,best);return best;}
    const goal=upper(B,c);
    for(let m=1;m<=5 && best<goal;m++)if(!(mask&(1<<m))){
      for(const p of restrict(B,m)){
        // Keep constant partitions as well. Budget decreases every transition.
        if(p.reduce((t,S)=>t+upper(S,c-1),0)<=best)continue;
        const now=p.reduce((t,S)=>t+val(S,c-1,mask|(1<<m)),0);
        best=Math.max(best,now);
        if(best===goal)break;
      }
    }
    memo.set(key,best); return best;
  }
  const title=[...split(F,'R','65418',0).values()].sort((a,b)=>a-b);
  const raw=title.map(B=>[B,val(B,5,1<<5)]);
  assert.deepEqual(raw,[[129,12],[2085916,45],[2106176,18],[4196352,8],[8388642,20]]);
  const sizes=A.slice(1).map(x=>x.length);
  assert.deepEqual(sizes,[10,48,203,898,3676]);
  return {catalog_sizes:sizes, fixed_buckets:raw, fixed_first_upper:raw.reduce((z,x)=>z+x[1],0), memo_states:memo.size};
}
function main(){
  assert.equal(weight(F),30);
  console.log(JSON.stringify({played:actual(),...exact()}));
}


// Optional one-step upper census; not needed for 103.
function census(){
  const A=menus(), cache=new Map();
  const where=A.map(catalog=>catalog.map(groups=>{
    const map=new Int32Array(N);
    for(const B of groups)for(let t=B;t;t&=t-1)map[idx(t&-t)]=B;
    return map;
  }));
  function mu(B,m) {
    const key=32*B+m;
    if(cache.has(key))return cache.get(key);
    const ids=[], values=[];
    for(let b=B;b;b&=b-1){const one=b&-b;ids.push(idx(one));values.push(one);}
    let best=0,W=weight(B);
    for(const row of where[m]){
      let v=0;
      for(let j=0;j<ids.length;j++)if((row[ids[j]]&B)===values[j])v+=w[ids[j]];
      if(v===W){best=W;break;} if(v>best)best=v;
    }
    cache.set(key,best);return best;
  }
  function bound(B,k){
    const W=weight(B);
    if(!(B&(B-1)))return 5*W;
    let v=3*W;
    for(let m=1;m<=5;m++)if(m!==k){
      v=Math.max(v,3*W+mu(B,m));
      if(v===4*W)break;
    }
    return v;
  }
  const after103=[],after102=[],maxima=[];
  for(let m=1;m<=5;m++){
    const vals=A[m].map(p=>p.reduce((z,B)=>z+bound(B,m),0));
    after103.push(vals.filter(x=>x>103).length);
    after102.push(vals.filter(x=>x>102).length);
    maxima.push(Math.max(...vals));
  }
  assert.deepEqual(after103,[0,0,21,238,922]);
  assert.equal(after102.reduce((a,b)=>a+b,0),1605);
  return {after103,after102,maxima,screened103:A.slice(1).reduce((a,v)=>a+v.length,0)-after103.reduce((a,b)=>a+b,0),cached_width_masks:cache.size};
}

if (require.main===module) {
  main();
  if (process.argv.includes('--census')) console.log(JSON.stringify(census()));
}
