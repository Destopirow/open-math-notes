// Exact replay: Matrix-Tree ratios via contraction, no pseudoinverse, floats, or dependencies.
'use strict';
const check = (b,t)=>{if(!b) throw new Error(t)};
const pairs = n=>Array.from({length:n}, (_,i)=>Array.from({length:n-1-i},(_,j)=>[i,i+j+1])).flat();
const abs=x=>x<0n?-x:x;
function det(A) {
 A=A.map(r=>r.slice()); let p=1n;
 for(let k=0;k<A.length-1;k++){
  if(A[k][k]===0n)return 0n; // positive semidefinite grounded Laplacian only
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
   let q=A[i][j]*A[k][k]-A[i][k]*A[k][j];
   check(q%p===0n,'Bareiss exact');
   A[i][j]=q/p;
  }
  p=A[k][k];
 }
 return A.length?A.at(-1).at(-1):1n;
}
function tree(n,E,merger=null) {
 let rep = Array.from({length:n},(_,i)=>i);
 if(merger)rep[merger[1]]=merger[0];
 const vertices=[...new Set(rep)], ids=rep.map(i=>vertices.indexOf(i)), d=vertices.length-1;
 let L=Array.from({length:d},()=>Array(d).fill(0n));
 for(const [u,v] of E){
  let i=ids[u],j=ids[v]; if(i===j)continue;
  if(i<d)L[i][i]++; if(j<d)L[j][j]++;
  if(i<d&&j<d){L[i][j]--; L[j][i]--;}
 }
 return det(L);
}
function measure(n,P,E,mask=0) {
 const d=tree(n,E); if(d===0n)return null;
 const R=P.map(p=>tree(n,E,p));
 return {d,R,mask};
}
function compare(a,b,P,limit) {
 const den=a.d*b.d; let max=0n,signed=0n;
 for(let k=0;k<P.length;k++) {
  const sign=((a.mask>>k)&1)-((b.mask>>k)&1); if(!sign)continue;
  const delta=a.R[k]*b.d-b.R[k]*a.d;
  if(abs(delta)>max)max=abs(delta);
  signed-=BigInt(sign)*delta;
 }
 check(signed*limit>=2n*den*BigInt(pop(a.mask^b.mask)),'trace coordinate lower bound');
 return [max,den];
}
function pop(n){let k=0;while(n){n&=n-1;k++}return k}
for(const n of [2,3,4,5]) {
 const P=pairs(n),G=[];
 for(let m=0;m<(1<<P.length);m++){
  let a=measure(n,P,P.filter((p,k)=>(m>>k)&1),m);if(a)G.push(a);
 }
 let min=[10n,1n], total=0,ties=0;
 for(let i=0;i<G.length;i++)for(let j=0;j<i;j++){
  const D=compare(G[i],G[j],P,n===3?2n:BigInt(n*(n-2)));
  const cmp=D[0]*min[1]-min[0]*D[1];
  if(cmp<0){min=D;ties=1;}else if(cmp===0n)ties++;
  total++;
 }
 check(G.length===[1,4,38,728][n-2],'connected counts');
 if(n>2){const scale=n===3?2n:BigInt(n*(n-2));check(min[0]*scale===2n*min[1],'sharp min');}
 console.log({n,connected:G.length,total,ties,min:n===2?'none':n===3?'1':('2/'+n*(n-2))});
}
let witness=0;
const names=new Set(['0,1','2,3','0,2','1,3']);
for(let n=4;n<=13;n++){
 const P=pairs(n), A=measure(n,P,P.filter(p=>p.join()!= '0,1'&&p.join()!='2,3')),
 B=measure(n,P,P.filter(p=>p.join()!='0,2'&&p.join()!='1,3'));
 check(A&&B,'witness connected');
 for(let k=0;k<P.length;k++){
  const d=abs(A.R[k]*B.d-B.R[k]*A.d), D=A.d*B.d;
  check(d*BigInt(n*(n-2))===(names.has(P[k].join())?2n*D:0n),'all-pair midpoint witness');
  witness++;
 }
}
let seed=81329; function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
function mat(n,fn){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>fn(i,j)))}
const mul=(A,B)=>mat(A.length,(i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
let clean=0,dirty=0;
for(let z=0;z<1100;z++){
 const n=2+z%11,S=mat(n,()=>0),A=mat(n,()=>0);
 for(const [i,j] of pairs(n)){let d=rand()%7;
  const a=d<2?-1:d<4?1:0; A[i][j]=A[j][i]=a; S[i][j]=S[j][i]=-Math.abs(a);}
 const sd=A.map(r=>r.reduce((s,a)=>s+a,0)), ud=S.map(r=>-r.reduce((s,a)=>s+a,0));
 for(let i=0;i<n;i++)S[i][i]=ud[i];
 const H=mat(n,(i,j)=>i===j?sd[i]:-A[i][j]), H2=mul(H,H),N=trace(H2);
 if(N===0)continue;
 const E=trace(mul(S,H2))-2*N;
 const bad=ud.some((a,i)=>a>=3||(a===2&&sd[i]!==0));
 const f=ud.reduce((s,a,i)=>s+(2*a-1)*sd[i]**2+a*(a-2),0);
 check(2*E>=f&&f>=0,'signed triangle estimate');
 if(bad){dirty++;check((n+1)*E>=2*N,'dirty-cluster gain');}
 else {clean++;check(E===0,'matching trace identity');}
}
console.log({witnessAllPairs:witness,clean,dirty});
const P=pairs(4), base=P.filter(p=>p.join()==='0,1'||p.join()==='2,3');
for(const [a,b,f,g,den] of [[0,1,3,1,1],[1,0,1,3,1],[1,1,3,3,4]]) {
 let E=base.concat(a?[[1,2]]:[],b?[[0,3]]:[]), M=measure(4,P,E);
 for(const [link,v] of [[[1,2],f],[[0,3],g]]) {
  let k=P.findIndex(p=>p.join()===link.join());
  check(M.R[k]*BigInt(den)===BigInt(v)*M.d,'disconnected-known-base regression');
 }
}
console.log('PASS');