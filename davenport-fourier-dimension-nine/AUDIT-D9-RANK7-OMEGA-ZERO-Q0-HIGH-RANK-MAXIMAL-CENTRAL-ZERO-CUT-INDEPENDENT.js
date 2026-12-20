'use strict';
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const indices=n=>Array.from({length:n},(_,i)=>i);
const cost=L=>L.reduce((s,n)=>s+Math.floor(n/3),0);
function pairs(X,fn){for(let i=1;i<X.length;i++)for(let j=0;j<i;j++)fn(X[i]^X[j]);}
function choose(pool,k,fn,partial=()=>true,prefix=[]){
 function run(start){
  if(!partial(prefix))return;
  if(prefix.length===k){fn(prefix);return;}
  for(let i=start;i<=pool.length-k+prefix.length;i++){prefix.push(pool[i]);run(i+1);prefix.pop();}
 }run(0);
}
function weight(q,p){const w=(253-p*p-4*p*q-q*q)/12;return Number.isInteger(w)&&w>=0&&w<=36?w:null;}
const inlet=[];
for(let q=-31;q<=31;q+=2){const w=weight(q,10);if(w!==null&&((31-q)/2)%2===0)inlet.push([q,w]);}
if(JSON.stringify(inlet)!=='[[-9,36],[-1,16],[3,2]]')throw Error('wrong physical zero-XOR row');
let w2=[];
for(let p=-10;p<=10;p+=2)for(let q=-31;q<=31;q+=2)if(weight(q,p)===2)w2.push([p,q]);
if(JSON.stringify(w2)!=='[[-10,-3],[10,3]]')throw Error('wrong ambient W2 table');
for(const [inside,outside] of [[0,31],[11,20]])for(let z=-inside;z<=inside;z+=2)for(let v=-outside;v<=outside;v+=2)
 if(100+40*z+z*z+v*v===37&&weight(z+v,10)!==null&&weight(z-v,10)!==null)throw Error('ambient w36 admissible true P-annihilator role');
function make(Q,A,N){
 const L=new Uint8Array(N);
 pairs(Q,d=>L[d]++);
 pairs(A,d=>L[d]++);
 for(let q of Q)for(let a of A)L[q^a]+=2;
 return L;
}
function forbidden(Q,A,N){
 const D=new Uint8Array(N);
 pairs(Q,d=>D[d]=1);
 for(let q of Q)for(let a of A)D[q^a]=1;
 return D;
}
const rank5=[];
for(const Q of [[0,1,2,3,4,8,16],[0,1,2,4,8,15,16]]){
 let scanned=0,min=Infinity,feasible=0,exterior=0,hist={};
 choose(indices(32).filter(x=>!Q.includes(x)),4,A=>{
  scanned++;let v=cost(make(Q,A,32));hist[v]=(hist[v]??0)+1;min=Math.min(v,min);
  if(v>12)return;
  feasible++;
  const D=forbidden(Q,A,32);
  if(D.slice(1).some(x=>!x))exterior++;
 });
 rank5.push({scanned,min,feasible,exterior,hist});
}
const rank6=[];
const Q=indices(7).map(i=>1<<i);
for(const anchor of [7,31]){
 let feasible=0,visited=0,pruned=0,supported=0,anchored=0,min=Infinity, ranks=[0,0],hist={};
 const pool=indices(128).filter(x=>x!==anchor&&pop(x)%2&&pop(x)>=pop(anchor));
 function partial(P){
  visited++;
  if(cost(make(Q,P,128))<=12)return true;
  pruned++;return false;
 }
 choose(pool,6,A=>{
  feasible++;let V=make(Q,A,128);
  const F=forbidden(Q,A,128), directions=indices(128).filter(x=>x&&!F[x]&&!(pop(x)%2));
  let ok=false;
  choose(directions,4,B=>{
   anchored++; const W=V.slice();let distinct=new Set;
   pairs(B,d=>{W[d]++;distinct.add(d);});
   if(distinct.size!==3&&distinct.size!==6)throw Error('four genuine points have unexpected shape');
   ranks[distinct.size===3?0:1]++;
   let z=cost(W);min=Math.min(min,z);hist[z]=(hist[z]??0)+1;
   if(z<=12)ok=true;
  },B=>{let valid=true;pairs(B,d=>{if(F[d])valid=false});return valid;},[0]);
  if(ok)supported++;
 },partial,[anchor]);
 rank6.push({anchor,eligible:feasible,visited,pruned,anchored,min,supported,ranks,hist});
}
const tally=x=>JSON.stringify(x), summary=[rank5.map(r=>[r.scanned,r.min,r.feasible,r.exterior]),rank6.map(r=>[r.eligible,r.anchored,r.min,r.supported])];
if(tally(summary)!=='[[[12650,11,12,0],[12650,14,0,0]],[[252,3456,13,0],[480,120,13,0]]]')throw Error(tally({summary,rank5,rank6}));
console.log(tally({inlet,w2,rank5,rank6}));
