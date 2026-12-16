'use strict';
// Independent literal certificate. Node.js, no dependencies or entrant code.
// Run: node audit-b6-417735-all-first.js [--rows]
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

function layeredIndependent(authorRows){
  const A=menus(),W=weight;
  const Wmax=B=>(B&heavy)?2:1;
  const all=A.map(x=>(1n<<BigInt(x.length))-1n);
  const sep=A.map((P,m)=>{
    const matrix=Array.from({length:N},()=>Array(N).fill(0n));
    for(let i=0;i<P.length;i++){
      const bit=1n<<BigInt(i);
      for(const B of P[i])for(let x=B;x;x&=x-1)for(let y=F^B;y;y&=y-1)
        matrix[idx(x&-x)][idx(y&-y)]|=bit;
    }
    return matrix;
  });
  let μmemo=new Map(), memo4=new Map(),memo5=new Map();
  function mu(D,m){
    const key=8*D+m;if(μmemo.has(key))return μmemo.get(key);
    const plane=Array(6).fill(0n);
    for(let x=D;x;x&=x-1){
      const bit=x&-x,i=idx(bit), row=sep[m][i]; let mask=all[m];
      for(let y=D^bit;y && mask;y&=y-1)mask&=row[idx(y&-y)];
      let j=w[i]-1;
      while(mask){const carry=mask&plane[j];plane[j]^=mask;mask=carry;j++;}
    }
    let best=0,mask=all[m];
    for(let i=5;i>=0;i--){
      const z=mask&plane[i];if(z){best|=1<<i;mask=z;}
    }
    μmemo.set(key,best);return best;
  }
  function short5simple(B,r){
    const n=W(B);
    if(!(B&(B-1)))return 5*n;
    let u=3*n;
    for(let m=1;m<=5;m++)if(m!==r)u=Math.max(u,3*n+mu(B,m));
    return u;
  }
  function cap4(D,used){
    const s=W(D);
    if(!(D&(D-1)))return 4*s;
    const key=64*D+used;if(memo4.has(key))return memo4.get(key);
    let result=Math.max(2*s,5*Wmax(D)-s);
    for(let m=1;m<=5 && result<3*s;m++)if(!(used&(1<<m)))result=Math.max(result,2*s+mu(D,m));
    memo4.set(key,result);return result;
  }
  function cap5(B,r){
    const s=W(B);
    if(!(B&(B-1)))return 5*s;
    const key=8*B+r;if(memo5.has(key))return memo5.get(key);
    let result=3*s,goal=short5simple(B,r);
    for(let m=1;m<=5 && result<goal;m++)if(m!==r){
      if(3*s+mu(B,m)<=result)continue;
      const used=(1<<r)|(1<<m),seen=new Set();
      for(const P of A[m]){
        const Q=P.map(Z=>Z&B).filter(Boolean).sort((a,b)=>a-b), k=Q.join(',');
        if(seen.has(k))continue;seen.add(k);
        let u=0;
        for(const D of Q)u+=(!(D&(D-1))?4:3)*W(D);
        if(u<=result)continue;
        let raw=0;for(const D of Q)raw+=cap4(D,used);
        if(raw>result)result=raw;
        if(result===goal)break;
      }
    }
    memo5.set(key,result);return result;
  }
  const active=new Map(),hard=[];
  const H={},baseHist={};
  for(let r=1;r<=5;r++)for(const Q of A[r]){
    const caps=Q.map(B=>short5simple(B,r));
    const value=caps.reduce((s,u)=>s+u,0);
    baseHist[value]=(baseHist[value]??0)+1;
    const id=r+':'+Q.join(',');
    if(value>103)active.set(id,[value,caps]);
    if(value>106)hard.push([r,Q,value]);
  }
  if(authorRows){ // Cross-check membership, caps and every witness word of the submitted typed menu.
    const s=new Set();
    for(const [r,[mode,q,cut,Q],u,cs] of authorRows){
      assert.deepEqual([...split(F,mode,q,cut).values()].sort((a,b)=>a-b),Q);
      const id=r+':'+Q.join(','); assert(!s.has(id));s.add(id);
      assert.deepEqual(active.get(id),[u,cs]);
    }
    assert.equal(s.size,active.size);
  }
  const out=[];
  for(const [r,Q,before] of hard){
    const caps=Q.map(B=>cap5(B,r)),after=caps.reduce((s,u)=>s+u,0);
    H[after]=(H[after]??0)+1;out.push([r,Q,before,after,caps]);
  }
  return {hard:hard.length,baseHist,actualThirdHistogram:H,above106:out.filter(v=>v[3]>106),memo:[μmemo.size,memo4.size,memo5.size],out};
}

function oldRIndependent(){
  const arcs=Array.from({length:10},()=>Array(10).fill(0));
  C.forEach((s,i)=>{
    for(let j=1;j<s.length;j++)arcs[Number(s[j-1])][Number(s[j])]|=1<<i;
  });
  // Determinize by the entire per-target membership vector, not by a
  // representative digit pair. A label edge may union many successors.
  const step=Array.from({length:1024},(_,S)=>{
    const next=new Map();
    for(let a=0;a<10;a++)if(S&(1<<a))for(let b=0;b<10;b++){
      const lab=arcs[a][b];next.set(lab,(next.get(lab)||0)|(1<<b));
    }
    return [...next];
  });
  const end=Array.from({length:10},()=>new Uint8Array(N)), code=Array.from({length:10},()=>new Int32Array(N));
  const cnt=new Uint32Array(10), fans=new Uint8Array(10), wins=new Uint8Array(10);
  const rep=Array.from({length:10},(_,m)=>m?(10**m-1)/9:0);
  const value=new Int32Array(64), tag=new Int32Array(64), first=new Uint8Array(64);
  let stamp=0;
  function walk(depth,S){
    cnt[depth]++;
    const p=code[depth],r=end[depth];
    if(depth>=6){
      stamp++;
      let fan=0, win=0;
      for(let i=0;i<N;i++){
        const x=p[i];
        let j=(Math.imul(x^(x>>>16),0x9e3779b1)>>>26)&63;
        while(tag[j]===stamp&&value[j]!==x)j=(j+1)&63;
        if(tag[j]!==stamp){tag[j]=stamp; value[j]=x; first[j]=w[i];fan++;win+=w[i];}
        else if(first[j]){win-=first[j];first[j]=0;}
      }
      if(fan>fans[depth])fans[depth]=fan;
      if(win>wins[depth])wins[depth]=win;
    }
    if(depth===9)return;
    const q=code[depth+1],s=end[depth+1];
    for(const [lab,T] of step[S]){
      for(let i=0;i<N;i++){
        const k=lab&(1<<i)?r[i]+1:0;s[i]=k;q[i]=p[i]+rep[k];
      }
      walk(depth+1,T);
    }
  }
  walk(1,1023);
  return {distinctVectorLabels:new Set(arcs.flat()).size, counts:[...cnt].slice(6),fanout:[...fans].slice(6),singletonWeights:[...wins].slice(6)};
}

function otherOld(){
  const bySupport=new Map();
  C.forEach(s=>{
    const key=[...s].sort().join('');
    bySupport.set(key,(bySupport.get(key)||0)+1);
  });
  assert.deepEqual([...bySupport.values()].sort((a,b)=>a-b),[2,2,2,18]);
  assert(C.every(s=>{let i=0;for(const ch of s)if(ch==='80365'[i])i++;return i===5;}));
  const g=[];
  for(let m=6;m<=9;m++){
    const digits=Array.from({length:m},(_,i)=>{
      const u=new Set(C.map(s=>s[i]));
      if(u.size===1)return ['0'];
      u.delete(undefined);
      const absent=[...'0123456789'].find(x=>!u.has(x));
      return absent===undefined?[...u]:[...u,absent];
    });
    let n=0, best=0, fan=0;
    function loop(q,i){
      if(i<m){for(const a of digits[i])loop(q+a,i+1);return;}
      for(let cut=1;cut<m;cut++){
        const P=split(F,'G',q,cut);n++;fan=Math.max(fan,P.size);
        let x=0;for(const B of P.values())if(!(B&(B-1)))x+=weight(B);
        best=Math.max(best,x);
      }
    }
    loop('',0);g.push([n,fan,best]);
  }
  assert.deepEqual(g,[[30,2,2],[216,4,4],[1008,6,4],[5760,8,6]]);
  return {G:96,Y:90,L:98,detailsG:g};
}
function main(){
  const witness=actual();
  assert.equal(witness.reduce((s,x)=>s+x[1],0),103);
  const old=oldRIndependent(), other=otherOld();
  assert.deepEqual(old.fanout,[7,8,9,10]);
  assert.deepEqual(old.singletonWeights,[5,6,7,9]);
  assert.deepEqual(old.counts,[31216,195677,1227139,7695981]);
  const ans=layeredIndependent();
  assert.equal(ans.hard,171);
  assert.deepEqual(ans.baseHist,{94:5,96:76,97:269,98:402,99:532,100:676,101:638,102:632,103:424,104:491,105:289,106:230,107:95,108:68,109:8});
  assert.deepEqual(ans.actualThirdHistogram,{99:2,100:24,101:58,102:48,103:29,104:4,105:2,106:4});
  assert.equal(ans.above106.length,0);
  if(!process.argv.includes('--rows'))delete ans.out;
  console.log(JSON.stringify({witness,oldOther:other,oldR:old,allOldUpper:99,lower:103,upper:106,...ans}));
}
if(require.main===module)main();
