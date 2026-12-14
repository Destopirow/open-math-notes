'use strict';
// node check-unit-tiling-rank11.js
const N=133,Q=19,P=7,n=12;
const mod=(a,q)=>(a%q+q)%q;
const inv=(x,q)=>{for(let a=1;a<q;a++)if(a*x%q===1)return a;throw Error("inverse");};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const assert=(x,msg)=>{if(!x)throw Error(msg);};
function partitions(n,max=12){
 if(!n)return [[]];
 const out=[];
 for(let a=Math.min(n,max);a>=1;a--)for(const b of partitions(n-a,a))out.push([a,...b]);
 return out;
}
const sq=a=>a.reduce((s,x)=>s+x*x,0);
const weights=partitions(12).filter(A=>(sq(A)-11)%19===0).map(A=>[A,sq(A)-11]);
assert(same(weights,[[[12],133],[[8,1,1,1,1],57],[[4,3,1,1,1,1,1],19],
 [[4,2,2,2,1,1],19],[[3,3,3,1,1,1],19],[[3,3,2,2,2],19]]),"polygon census");
function canon(A,q){
 let out=null;
 for(let u=1;u<q;u++)for(let v=0;v<q;v++){
  const a=Array(q).fill(0);A.forEach((s,i)=>a[(i*u+v)%q]=s);
  const k=a.map(x=>x.toString(16)).join("");if(out===null||k<out)out=k;
 }
 return out;
}
function census(q,p,goal){
 const PS=partitions(12).filter(A=>goal?sq(A)-11===goal:(sq(A)-11)%p===0);
 const M=new Map();let tested=0,passed=0;
 for(const a of PS){
  if(a.length<2)continue;
  const B=Array(q).fill(0),idx=Array(a.length).fill(0);
  B[0]=a[0];B[1]=a[1];idx[1]=1;
  function go(i){
   if(i===a.length){
    tested++;
    for(let d=1;d<=(q-1)/2;d++){
     let c=0;for(let j=0;j<a.length;j++)c+=B[idx[j]]*B[(idx[j]+d)%q];
     if(goal?c!==goal:c%p)return;
    }
    const key=canon(B,q);if(!M.has(key))M.set(key,a);
    passed++;return;
   }
   for(let j=a[i]===a[i-1]?idx[i-1]+1:2;j<q;j++)if(!B[j]){
    idx[i]=j;B[j]=a[i];go(i+1);B[j]=0;
   }
  }
  go(2);
 }
 return {M:[...M],tested,passed};
}
const rules=census(19,7,0),pure=census(7,19,19);
assert(same(rules.M,[["0000000000000000057",[7,5]],
 ["0000101011110013011",[3,1,1,1,1,1,1,1,1,1]],
 ["0000011100120020211",[2,2,2,1,1,1,1,1,1]]]),"mod-seven zero census");
assert(same(pure.M,[["0113133",[3,3,3,1,1,1]]]),"pure seven census");
const shapes=rules.M.slice(1).map(([s])=>[...s].flatMap((f,i)=>Array(+f).fill(i)));
const rows=[
[[1,0,0,0,0,1,0,0,1,0,0],[0,0,0,0,0,0,0,-1,1,0,0],[0,0,-1,0,0,-1,0,0,0,1,0],
 [1,0,0,1,0,0,0,0,0,1,0],[0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,-1,0,0,1,0],
 [0,-1,1,1,-1,0,0,0,0,0,0],[1,-1,0,0,0,1,0,0,0,1,0],[0,-1,0,0,0,-1,0,0,0,0,1],
 [1,0,1,0,0,0,1,0,0,0,-1],[0,0,0,1,1,0,0,0,0,-1,0]],
[[0,1,-1,-1,0,0,1,0,0,0,0],[0,0,-1,0,1,0,0,0,0,0,0],[0,0,0,0,0,1,-1,0,0,0,0],
 [0,-1,0,0,0,-1,0,0,1,0,0],[0,1,0,0,0,0,1,-1,0,0,0],[1,-1,0,0,0,1,0,0,0,1,0],
 [0,0,0,0,0,0,0,0,-1,1,0],[0,-1,0,0,0,0,0,0,-1,0,1],[0,0,1,-1,0,0,0,0,0,0,0],
 [1,0,0,1,0,0,0,0,0,0,1],[0,0,-2,0,0,1,0,0,0,0,0]]];
function exactDet(m0) {
 const m=m0.map(a=>a.map(BigInt));let last=1n,sgn=1n;
 for(let i=0;i<m.length-1;i++){
  const p=m.findIndex((a,k)=>k>=i&&a[i]);if(p<0)return 0n;
  if(p!==i){[m[i],m[p]]=[m[p],m[i]];sgn=-sgn;}
  const t=m[i][i];
  for(let j=i+1;j<m.length;j++)for(let k=i+1;k<m.length;k++)m[j][k]=(m[j][k]*t-m[j][i]*m[i][k])/last;
  for(let j=i+1;j<m.length;j++)m[j][i]=0n;
  last=t;
 }
 return sgn*m[m.length-1][m.length-1];
}
function kernel(a,R){
 const B=a.map(x=>mod((x-a[0])*inv(mod(a[1]-a[0],Q),Q),Q));
 const T=Array.from({length:Q},()=>[]);T[0].push(Array(n-1).fill(0));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
  const t=Array(n-1).fill(0);if(i)t[i-1]++;if(j)t[j-1]--;T[mod(B[i]-B[j],Q)].push(t);
 }
 assert(T.every(v=>v.length===P),"part count");
 const L=new Set();
 for(const V of T)for(const t of V)for(const u of V){
  const d=t.map((x,j)=>x-u[j]);const s=d.reduce((s,x,j)=>s+x*B[j+1],0);
  assert(s%Q===0,"kernel");d[0]=s/Q;L.add(d.join(","));
 }
 assert(R.every(r=>L.has(r.join(","))),"basis rows");
 const d=exactDet(R);assert(d===1n||d===-1n,"unimodular basis");
 return {labels:B,det:Number(d)};
}
function lifts(a){
 const b=Array(n).fill(0),d=Array(n).fill(0),left=[0,1,1,3,1,3,3],out=[],m=new Uint8Array(N);
 let tested=0,pairs=0;
 function go(i){
  if(i===n){tested++;out.push(b.slice());return;}
  for(let j=0;j<P;j++)if(left[j]){
   b[i]=j;d[i]=a[i]+Q*mod(3*(j-a[i]),P);
   const now=[];let fail=false;
   for(let k=0;k<i;k++){
    pairs++;const t=mod(d[i]-d[k],N);
    if(!t||m[t]){fail=true;break;}
    now.push(t,N-t);m[t]=m[N-t]=1;
   }
   if(!fail){left[j]--;go(i+1);left[j]++;}
   for(const t of now)m[t]=0;
  }
 }
 go(0);
 const zeros=[...new Set(out.map(w=>w.map(x=>mod((x-w[0])*inv(mod(w[1]-w[0],P),P),P)).join("")))].sort();
 return {tested,pairs,zeros};
}

function affineStabilizer(B,q){
 let m=0;
 for(let a=1;a<q;a++)for(let b=0;b<q;b++)if(B.every((v,i)=>v===B[(a*i+b)%q]))m++;
 return m;
}
const stabilizers=[affineStabilizer(shapes[1].reduce((z,x)=>(z[x]++,z),Array(19).fill(0)),19),
 affineStabilizer([0,1,1,3,1,3,3],7)];
assert(same(stabilizers,[3,3]),"two affine stabilizers");

const checked=shapes.map((a,i)=>({a,...kernel(a,rows[i]),...lifts(a)}));
assert(same(checked.map(t=>[t.tested,t.zeros.length]),[[0,0],[24,8]]),"lifts");
const swap=(L,i,j)=>{const a=L.slice();[a[i],a[j]]=[a[j],a[i]];return a;};
let S=[[...checked[1].zeros[0]]];for(const [i,j] of [[4,5],[6,7],[8,9]])S=S.flatMap(a=>[a,swap(a,i,j)]);
assert(same(S.map(a=>a.join("")).sort(),checked[1].zeros),"equal-label permutes");

const rep=[24,82,26,48,11,68,71,52,16,111,17,132];
const dif=new Set();for(const a of rep)for(const b of rep)if(a!==b)dif.add(mod(a-b,N));
assert(dif.size===N-1&&!dif.has(0),"representative differences");
const stab133=[];
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let u=1;u<N;u++)if(gcd(u,N)===1)for(let v=0;v<N;v++){
 if(rep.every(x=>rep.includes((u*x+v)%N)))stab133.push([u,v]);
}
assert(same(stab133,[[1,0],[11,28],[121,70]]),"full affine stabilizer");
assert(479001600/stab133.length===159667200 && 159667200*N===21235737600,"count");
const triple=[3,5,6].map(c=>rep.filter(x=>x%P===c).map(x=>x%Q));
const out=rep.filter(x=>![3,5,6].includes(x%P)).map(x=>x%Q);
assert(same(triple,[[5,14,17],[6,7,11],[10,16,18]])&&same(out,[11,14,16]),"compatibility model");

const dr=triple.map(U=>U.flatMap((x,i)=>U.filter((y,j)=>j!==i).map(y=>mod(x-y,Q))));
const slope=dr.map(U=>[...new Set(U.flatMap(a=>dr[0].map(b=>a*inv(b,Q)%Q)))].sort((a,b)=>a-b));
assert(slope.every(A=>A.length===10),"compatibility slope counts");

function perm(a){return !a.length?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));}
const R=triple.map(a=>perm(a).map(p=>p.slice(0,2)));
const D=R[0].flatMap(a=>R[1].flatMap(b=>R[2].map(c=>[...a,...b,...c,1])));
const code=w=>w.reduce((s,x,i)=>s+x*Q**i,0);
const E=new Set(D.flatMap(w=>Array.from({length:Q-1},(_,i)=>code(w.map(x=>x*(i+1)%Q)))));
assert(E.size===3888,"216 distinct directions");
const tab=R.map(A=>{
 const C=new Uint8Array(Q**4);
 for(let a=1;a<Q;a++)for(let b=1;b<Q;b++)for(const u of A)for(const v of A){
  const i=a+Q*b+Q**2*((a*u[0]+b*v[0])%Q)+Q**3*((a*u[1]+b*v[1])%Q);
  C[i]++;
 }
 return C;
});
const cosets=[];for(let t=1;t<Q;t++)if(!cosets.some(A=>A.includes(t)))cosets.push([t,7*t%Q,11*t%Q]);
const bad=[];let count=0;
for(let i=1;i<D.length;i++){
 const w=D[i],good=new Set();
 for(let t=1;t<Q;t++){
  count++;
  const h=D[0].map((a,j)=>(a+t*w[j])%Q);
  if(!code(h)||E.has(code(h)))continue;
  let pairs=0;
  for(let a=1;a<Q;a++){
   const b=mod(h[6]-a,Q);if(!b)continue;
   let m=1;
   for(let j=0;j<3;j++)m*=tab[j][a+Q*b+Q**2*h[2*j]+Q**3*h[2*j+1]];
   pairs+=m;
  }
  if(pairs===2)good.add(t);
 }
 for(const C of cosets)if(!C.some(t=>good.has(t)))bad.push([i,C]);
}
assert(same(bad,[8,74,78,80].map(i=>[i,[1,7,11]])),"pair exceptions");
function digits(i){return [Math.floor(i/36),Math.floor(i/6)%6,i%6];}
const perms=perm([0,1,2]);
function rel(i,j){
 const I=digits(i),J=digits(j);let out=0;
 for(let k=0;k<3;k++){
  const r=perms[J[k]].map(x=>perms[I[k]].indexOf(x));
  out=out*6+perms.findIndex(w=>same(w,r));
 }
 return out;
}
const exceptional=[0,8,74,78,80],relative=exceptional.map(i=>exceptional.map(j=>rel(i,j)));
assert(same(relative,[[0,8,74,78,80],[8,0,78,74,72],[74,78,0,8,6],[78,74,8,0,2],[80,72,6,2,0]]),"relative permutations");
function rank(A){
 const B=A.map(a=>a.slice()); let r=0;
 for(let i=0;i<B[0].length;i++){
  const j=B.findIndex((a,k)=>k>=r&&a[i]);if(j<0)continue;
  [B[j],B[r]]=[B[r],B[j]];
  for(let k=r+1;k<B.length;k++){
   const t=B[k][i]*inv(B[r][i],Q)%Q;
   B[k]=B[k].map((x,l)=>mod(x-t*B[r][l],Q));
  }
  r++;
 }
 return r;
}
assert(rank([0,8,74,78].map(i=>D[i]))===4&&rank([0,80].map(i=>D[i]))===2,"exceptional ranks");
console.log(JSON.stringify({weights,rules,pure,checked,triple,out,slope,stabilizers,stab133,frequencyTests:count,bad,relative}));
