'use strict';
const I=n=>Array.from({length:n},(_,i)=>i);
const pc=x=>{let n=0;for(;x;x&=x-1)n++;return n};
const sum=A=>A.reduce((s,v)=>s+v,0), defect=x=>Math.floor(x/3);
const diffs=(A,f)=>{for(let i=1;i<A.length;i++)for(let j=0;j<i;j++)f(A[i]^A[j]);};
function pick(pool,n,fn,pre=[],guard=()=>true,pos=0){
 if(!guard(pre))return;
 if(pre.length===n){fn(pre);return;}
 for(let i=pos;i<=pool.length-n+pre.length;i++){
  pre.push(pool[i]);pick(pool,n,fn,pre,guard,i+1);pre.pop();
 }
}
const Q=I(7).map(i=>1<<i),odd=I(128).filter(x=>pc(x)%2),even=I(128).filter(x=>!(pc(x)%2));
const QPairs=new Uint8Array(128);diffs(Q,d=>QPairs[d]++);
const baseA=A=>{let L=QPairs.slice();diffs(A,x=>L[x]++);for(let a of A)for(let q of Q)L[a^q]+=2;return L;};
const cost=L=>L.reduce((s,v)=>s+defect(v),0);
const sorted=A=>[...A].sort((a,b)=>a-b),key=A=>sorted(A).reduce((s,v)=>128*s+v,0);
function transforms(){
 const out=[];
 function gen(p,left){
  if(left.length){for(let i=0;i<left.length;i++)gen([...p,left[i]],left.filter((_,j)=>i!==j));return;}
  const a=new Uint8Array(128);
  for(let x=1;x<128;x++){let b=x&-x,j=31-Math.clz32(b);a[x]=a[x^b]|1<<p[j];}out.push(a);
 }gen([],I(7));return out;
}
function representatives(){
 let raw=new Map, stats={};
 for(let a of [7,31]){
  let count=0;
  pick(odd.filter(v=>v!==a&&pc(v)>=pc(a)),5,A=>{raw.set(key(A),[...A]);count++;},[a],A=>cost(baseA(A))<=11);
  stats[a]=count;
 }
 const orb=transforms(), reps=[];
 while(raw.size){
  const A=raw.values().next().value;
  reps.push({A,L:baseA(A)});
  for(const a of orb)raw.delete(key(A.map(x=>a[x])));
 }
 return {reps,stats};
}
function scan(A,L,k,h,fn){
 let budget0=cost(L),budget1=0, X=L.slice(),Y=new Uint8Array(128),B=[];
 let tests=0,leaves=0;
 const starts=even.map(b=>[...Q.map(q=>[q^b,2]),...A.map(a=>[a^b,1])]);
 function apply(x, v, s, log){const d=defect(x[v]+s)-defect(x[v]);x[v]+=s;return log+d;}
 function find(j){
  tests++;
  if(budget0>k||budget1>h)return false;
  if(B.length===5){leaves++;return fn(B,X,Y,budget0,budget1);}
  for(let i=j;i<=even.length-(5-B.length);i++){
   const x=even[i];
   for(let b of B)budget0=apply(X,x^b,1,budget0);
   for(let [v,s] of starts[i])budget1=apply(Y,v,s,budget1);
   B.push(x);const stop=find(i+1);B.pop();
   for(let b of B)budget0=apply(X,x^b,-1,budget0);
   for(let [v,s] of starts[i])budget1=apply(Y,v,-s,budget1);
   if(stop)return true;
  }return false;
 }
 // Zero is a designated actual translated B site, never a fake difference point.
 for(let [v,s]of starts[0])budget1=apply(Y,v,s,budget1);
 B.push(0);find(1);
 return {tests,leaves};
}
const xor=(A)=>A.reduce((s,v)=>s^v,0),defectXor=K=>K.reduce((x,k,i)=>k%2?x^i:x,0);
function capacities(A,B,X,Y,k){
 const K0=X.map(defect),K1=Y.map(defect);
 if(sum(K0)!==7||sum(K1)!==4)throw Error('wrong true minimal budgets');
 const marker=k===7?(xor(A)^xor(B)^defectXor(K1)):defectXor(K0);
 if(k===7){if(!odd.includes(marker))throw Error('nonphysical parity of exterior unit');K1[marker]++;}
 else {if(!marker||!even.includes(marker))throw Error('degenerate T defect at origin');K0[marker]++;}
 const C0=even.filter(x=>x).map(x=>2+3*K0[x]-X[x]),C1=odd.map(x=>2+3*K1[x]-Y[x]);
 if(C0.some(v=>v<0)||C1.some(v=>v<0))throw Error('negative residual');
 return {C0,C1,marker};
}
function Qpack({C0,C1},k){
 const E0=even.filter(x=>x), E1=odd;
 let dx=new Uint8Array(128),dy=new Uint8Array(128);
 E0.forEach((v,i)=>dx[v]=C0[i]);E1.forEach((v,i)=>dy[v]=C1[i]);
 const sx=k===7?4:3, sy=k===7?4:5, P=new Map;
 let leaf=0,combined=0;
 const useX=E0.filter(x=>dx[x]),useY=E1.filter(y=>dy[y]);
 const fits=(A,B)=>{
  let V0=new Uint8Array(128),V1=new Uint8Array(128);
  diffs(A,x=>V0[x]++);diffs(B,x=>V0[x]++);
  for(let a of A)for(let b of B)V1[a^b]++;
  if(E0.some(x=>V0[x]>dx[x])||E1.some(x=>V1[x]>dy[x]))return null;
  return E0.map(x=>V0[x]).concat(E1.map(x=>V1[x]));
 };
 pick(useX,sx,A=>{
  const U=useY.filter(y=>A.every(x=>dy[x^y]));
  pick(U,sy,B=>{const v=fits(A,B);if(!v)throw Error('bug');leaf++;P.set(v.join(),v);},[],B=>fits(A,B)!==null);
 },[0],A=>fits(A,[])!==null);
 const R=C0.concat(C1), vals=[...P.values()];
 for(let i=0;i<vals.length;i++)for(let j=i;j<vals.length;j++){
  const z=R.map((v,e)=>v-vals[i][e]-vals[j][e]);
  if(z.every(x=>x>=0)&&P.has(z.join()))combined++;
 }
 return {leaf,profiles:P.size,combined};
}
const {reps,stats}=representatives(),out=[];
for(let k of [7,8,9,11]){
 const row={k,A:0,passes:0,tested:0,leaves:0,examples:[]};
 for(let {A,L} of reps){
  if(cost(L)>k)continue;row.A++;
  let ok=false;
  const a=scan(A,L,k,12-k,(B,X,Y,c,e)=>{
   ok=true;
   if(k>8)return true;
   if(!B.some(x=>key(B.map(y=>y^x))<key(B))){
    const cap=capacities(A,B,X,Y,k);
    row.examples.push({A,B:[...B],cost:[c,e],anchor:cap.marker,profile:Qpack(cap,k)});
   }return false;
  });
  row.tested+=a.tests;row.leaves+=a.leaves;
  if(ok)row.passes++;
 }
 out.push(row);
}
if(reps.length!==113||out.map(x=>x.A).join()!=='3,7,15,113'||out.map(x=>x.passes).join()!=='1,1,0,0'||out.slice(0,2).some(r=>r.examples.length!==2||r.examples.some(x=>x.cost.join()!=='7,4'||x.profile.combined||x.profile.profiles!==(r.k===7?0:6))))throw Error(JSON.stringify({stats,out}));
console.log(JSON.stringify({stats,out}));
