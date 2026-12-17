'use strict';
// Node >=18. Six pinned public mathematical sources, in the order listed in AUDIT.md.
// No archives, entrant tree or contestant programs. A finite certificate, not a benchmark.
const fs=require('node:fs'),crypto=require('node:crypto'),vm=require('node:vm'),assert=require('node:assert/strict');
const tags=['BASE','TAIL','OLDR','OLDL','PRIOR','K9'];
const lock=[
 'a116ad3681604c4b0077ad7cbc5e6accfdb08a10',
 '2f6d1769446b8fd1ce410a3be97ae808e9a68bc9',
 '9b8e22784dd1bacecb2410c7458d8cd1a925ab4a',
 'cec645325d2f094ba51a1fccdc884afd9eb9ab61',
 '6b7e218fe0d12284f5dd8428c4bea44ef2465f58',
 '2ea65bde4adc07c543ef50ca0082f1a80e8c2ed0'
];
const names=process.argv.slice(2);assert.equal(names.length,lock.length);
const files=new Map(names.map((f,i)=>{
 const b=fs.readFileSync(f);
 const sha=crypto.createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
 assert.equal(sha,lock[i],'wrong Git blob for '+f);
 return [tags[i],b];
}));
const lockedFS={readFileSync(tag){const b=files.get(tag);if(!b)throw Error('not a locked input');return b;}};
const mods={'node:fs':lockedFS,'node:crypto':crypto,'node:vm':vm,'node:assert/strict':assert};
const k9code=files.get('K9').toString('utf8');
let legacy;
vm.runInNewContext(k9code,{
 require(x){if(!Object.hasOwn(mods,x))throw Error('module not allowed');return mods[x];},
 process:{argv:['node','prior full-support audit',...tags.slice(0,-1)]},
 console:{log(x){if(legacy)throw Error('extra baseline log');legacy=JSON.parse(x);}}
});
assert.equal(legacy.top,21939401);assert.equal(legacy.denominator,3628800);
assert.deepEqual(legacy.final.map(p=>p[0].raw),[21826600,21903094,21939401,21932571,21855142]);
const base=files.get('BASE').toString('utf8'), rt=JSON.parse(files.get('TAIL').toString('utf8'));
assert.equal(base.split('const bounds=[]').length,2);
const prefix=base.split('const bounds=[]')[0].replace('const tails=[[Array.from',
 'R=R.map((x,j)=>Math.min(x,('+JSON.stringify(rt)+')[k][a-1][j]));\nconst tails=[[Array.from');
// Extract only the already audited, price-parametric small-class helper.
const coreMatch=k9code.match(/^const core=(.*);$/m);assert.ok(coreMatch);
const low=JSON.parse(coreMatch[1]).split('function rootOrbit')[0];
const known={a8:619175122408n,k9:Object.fromEntries(legacy.local.filter(x=>x.p===100000).map(x=>[x.m,BigInt(x.bound)]))};
const independent=String.raw`
function auditMarked(m,known){
 const classes=[0,1,3,4,5,6,7], marks=[2,8,9];
 if(m!==7&&m!==8)throw Error('use the published Y6, not any new ordered-R cap');
 const grid=[10000,30000,60000,100000,150000,225000];
 const basePrice=Array(m+1).fill(100000);basePrice[0]=375000;
 const byProfile=[], all=[];
 function anyBound(k,p,s,r,profile){
  if(!s)return 0n;
  const n=s*F[k], mask=1<<m;
  let v=valueRec(k,m,p,n);
  const cut=t=>{if(t<v)v=t;};
  if(k<=2)cut(BigInt(lowNew(k,m,p,mask,0)[n]));
  if(k===8&&m===7&&p===100000){
   if(s===1)cut(168083261360n);
   if(profile==='1,1,2,3'&&r===7&&s===5)cut(788718943356n);
  }
  if(k===8&&m===8&&p===100000&&s===4)cut(known.a8);
  if(k===9&&p===100000)cut(known.k9[m]);
  return v;
 }
 makeMultiplicity(m,10,P=>{
  const profile=P.filter(Boolean), pk=profile.join(',');
  const qty=new Map;for(const v of P)qty.set(v,1+(qty.get(v)||0));
  const vals=Array.from(qty.keys()), each=new Map;
  for(const e of vals){
   const Q=P.slice();Q.splice(Q.indexOf(e),1);
   const hist=Array.from({length:10},()=>Array(m+1).fill(0));
   for(let S=0;S<512;S++){
    let k=0,r=0;for(let i=0;i<9;i++)if(S>>i&1){k++;r+=Q[i];}
    hist[k][r]++;
   }
   each.set(e,hist.map((H,k)=>H.map((s,r)=>new Map((r?grid:[375000]).map(p=>[p,anyBound(k,p,s,r,pk)])))));
  }
  function totals(price){
   const E=vals.map(e=>each.get(e).map(H=>H.reduce((a,v,r)=>a+v.get(price[r]),0n)));
   return {E,restore:price.reduce((a,b)=>a+BigInt(b)*D,0n)};
  }
  const groups=[];
  function evalg(A,state,price,reconstruct=false){
   const {E,restore}=totals(price);
   const base=restore+marks.reduce((s,k,i)=>s+E[A[i]][k],0n);
   const memo=new Map;
   function best(i){
    if(i===classes.length)return [0n,[]];
    const key=state.join();if(memo.has(key))return memo.get(key);
    let top=-1n,path;
    for(let j=0;j<vals.length;j++)if(state[j]){
     state[j]--;const [z,u]=best(i+1);state[j]++;
     const v=z+E[j][classes[i]];
     if(v>top){top=v;if(reconstruct)path=[vals[j],...u];}
    }
    const q=[top,path];memo.set(key,q);return q;
   }
   const [v,rem]=best(0);
   if(!reconstruct)return base+v;
   const assignment=Array(10);classes.forEach((k,i)=>assignment[k]=rem[i]);marks.forEach((k,i)=>assignment[k]=vals[A[i]]);
   return [base+v,assignment];
  }
  const state=Array.from(qty.values());
  function process(A){
   const price=basePrice.slice(), base=evalg(A,state,price);
   let cur=base;
   if(base>21850000n*D)for(let pass=0;pass<2;pass++)for(let r=1;r<=m;r++){
    let winner=price[r];for(const p of grid){
     price[r]=p;const z=evalg(A,state,price);
     if(z<cur){cur=z;winner=p;}
    }price[r]=winner;
   }
   const [repeat,assignment]=evalg(A,state,price,true);if(cur!==repeat)throw Error('price incumbent');
   const row={profile,A:A.map(i=>vals[i]),price,base:String(base),bound:String(cur),assignment,improved:base>cur};
   groups.push(row);all.push(row);
  }
  function assign(A){
   if(A.length===3){process(A);return;}
   for(let j=0;j<vals.length;j++)if(state[j]){state[j]--;assign([...A,j]);state[j]++;}
  }
  assign([]);
  const before=groups.reduce((a,b)=>BigInt(a.base)>BigInt(b.base)?a:b);
  const after=groups.reduce((a,b)=>BigInt(a.bound)>BigInt(b.bound)?a:b);
  byProfile.push({profile,n:groups.length,improved:groups.filter(x=>x.improved).length,before,after});
 });
 const top=all.reduce((a,b)=>BigInt(a.bound)>BigInt(b.bound)?a:b);
 const old=all.reduce((a,b)=>BigInt(a.base)>BigInt(b.base)?a:b);
 const watched=all.find(x=>m===7&&x.profile.join(',')==='1,1,1,1,3'&&x.A.join(',')==='1,0,1');
 return {m,n:all.length,improved:all.filter(x=>x.improved).length,top,old,byProfile,watched};
}
const letters=(v)=>v.split('').map(x=>+x);
const canon=a=>{
 const M=new Map;return a.map(x=>{if(!M.has(x))M.set(x,M.size);return M.get(x);}).join('');
};
function enumerateLiterals(m,visit){
 // Build set partitions by choosing the block of the least free position.
 const z=Array(m);function part(rem,j){
  if(!rem){visit(z.join(''),j);return;}
  const low=rem&-rem,tail=rem-low;
  for(let s=tail;;s=(s-1)&tail){
   for(let b=s|low;b;b&=b-1)z[31-Math.clz32(b&-b)]=j;
   part(tail^s,j+1);if(!s)break;
  }
 }
 part((1<<m)-1,0);
}
const LH=new Map, visibleLists=new Map;let examined=0;
function visits(r){
 if(visibleLists.has(r))return visibleLists.get(r);
 const hist=[],rank=Array(r).fill(-1);
 function gen(left,k){
  hist.push([k,rank.slice()]);
  for(let M=left;M;M&=M-1){const bit=M&-M,j=31-Math.clz32(bit);
   rank[j]=k;gen(left^bit,k+1);rank[j]=-1;
  }
 }
 gen((1<<r)-1,0);visibleLists.set(r,hist);return hist;
}
function histL(q){
 if(LH.has(q))return LH.get(q);
 const Q=letters(q),r=Q.length?1+Math.max(...Q):0;
 const level=Array.from({length:r+1},()=>Array(q.length+1).fill(0)),pile=[];
 for(const [s,P] of visits(r)){
  let k=0;for(const l of Q)if(P[l]>=0){let j=0;while(j<k&&pile[j]<P[l])j++;pile[j]=P[l];if(j===k)k++;}
  level[s][k]++;examined++;
 }
 const H=N.map((n,k)=>Array.from({length:q.length+1},(_,i)=>{
  let v=0;for(let s=0;s<=Math.min(k,r);s++)v+=level[s][i]*ch(9-r,k-s)*F[k]/F[s];
  if(!Number.isSafeInteger(v))throw Error('not exact mass');return v;
 }));
 if(H.some((row,k)=>row.reduce((a,b)=>a+b,0)!==N[k]))throw Error('bad L mass');
 LH.set(q,H);return H;
}
function allNewL(m){
 const pr=Lprice[m],rest=pr.reduce((a,b)=>a+BigInt(b)*D,0n),V=new Map;
 function score(s){if(V.has(s))return V.get(s);
  const v=histL(s).map((H,k)=>H.reduce((x,n,j)=>x+valueRec(k,m,pr[j],n),0n));V.set(s,v);return v;
 }
 let best=-1n,w,mc=0,profiles=0;
 const group=[];
 enumerateLiterals(m,(q,r)=>{
  profiles++;
  const FQ=letters(q), E=[q];for(let j=0;j<r;j++)E.push(canon(FQ.filter(x=>x!==j)));
  const X=E.map(score), end=(1<<r)-1,cache=new Map;
  function solve(k,available){
   if(k===10){if(available)throw Error('unfinished injection in feasible path');return [0n,[]];}
   const key=(k<<r)|available;if(cache.has(key))return cache.get(key);
   let z=-1n,place;
   function improve(a,b,tail){if(a>z){z=a;place=[b,...tail];}}
   let s=0;for(let b=available;b;b&=b-1)s++;
   if(10-k>s){const [a,path]=solve(k+1,available);improve(a+X[0][k],0,path);}
   for(let b=available;b;b&=b-1){
    const t0=b&-b,j=32-Math.clz32(t0),[a,path]=solve(k+1,available^t0);
    improve(a+X[j][k],j,path);
   }
   const ans=[z,place];cache.set(key,ans);return ans;
  }
  const [z,A]=solve(0,end), v=z+rest;if(v>best){
   const word=FQ.map(x=>A.indexOf(x+1)).join('');
   best=v;w={pattern:q,word,byDigit:A,hist:A.map((j,k)=>histL(E[j])[k]),subpoints:String(v)};
  }
  group.push([q,Number(v/D)]);
 });
 return {m,profiles,bound:Number(best/D),w};
}
`;

const yr=[7,8].map(m=>vm.runInNewContext('(function(){'+prefix+'\n'+low+'\n'+independent+'\nreturn auditMarked(m,known)})()',{m,known}));
assert.deepEqual(yr.map(x=>[x.n,x.improved]),[[291,98],[477,105]]);
assert.deepEqual(yr.map(x=>x.top.bound),['21912095060502','21887792152843']);
assert.equal(yr[0].watched.bound,'21875411211728');
const loc=vm.runInNewContext('(function(){'+prefix+'\n'+independent+'\nconst rows=[4,5,6,7].map(allNewL);return {rows,examined};})()', {});
assert.deepEqual(Array.from(loc.rows,x=>x.bound),[21640659,21724386,21747620,21658459]);
assert.deepEqual(Array.from(loc.rows,x=>x.profiles),[15,52,203,877]);assert.equal(loc.examined,142683);
const y=[...legacy.unchanged.shortY,legacy.unchanged.Y4,...legacy.final.map(p=>p[0].raw)];
for(const r of yr)y[r.m-1]=Number(BigInt(r.top.bound)/1000000n);
const l=legacy.unchanged.L.slice();
for(const r of loc.rows)l[r.m-1]=Math.min(l[r.m-1],r.bound);
const {G,R,submit}=legacy.unchanged;
const top=Math.max(submit,...y,...l,...G,...R);
assert.equal(y[5],21903094);
assert.equal(Math.max(...l),21747620);
assert.equal(top,21912095);
const denom=legacy.denominator;
console.log(JSON.stringify({top,denom,previous:legacy.top,difference:legacy.top-top,withoutNewL:Math.max(submit,...y,...legacy.unchanged.L,...G,...R),submit,Y:y,G,L:l,R,yr,recomposedL:loc}));
