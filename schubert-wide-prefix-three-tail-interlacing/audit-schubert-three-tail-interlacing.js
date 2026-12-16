'use strict';
// Exact independent audits for the unit-weight Schubert three-tail formulas.
// Node >=18. Exhaustion supports, but does not replace, the symbolic proof.
const assert=require('node:assert/strict');
const F=[1n];for(let i=1;i<=16;i++)F[i]=BigInt(i)*F[i-1];
const B=(n,k)=>k<0||k>n?0n:F[n]/F[k]/F[n-k];
const N=(n)=>Array.from({length:n},(_,i)=>B(n,i)*B(n,i+1)/BigInt(n));
const mul=(P,Q)=>{const R=Array(P.length+Q.length-1).fill(0n);
 for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)R[i+j]+=P[i]*Q[j];return R;};
const sum=(...ps)=>Array.from({length:Math.max(...ps.map(x=>x.length))},(_,j)=>ps.reduce((z,x)=>z+(x[j]??0n),0n));
const sm=(P,v)=>P.map(x=>x*BigInt(v));
const eq=(x,y)=>assert.equal(x.map(String).join(','),y.map(String).join(','));
function rooks(E,W){
 function rec(j,prev){
  if(j===W.length)return 1n;
  let out=rec(j+1,prev);
  if(E[j])for(let z=1;z<=Math.min(W[j],prev-1);z++)out+=rec(j+1,z);
  return out;
 }
 return rec(0,1+Math.max(0,...W));
}
const pathMemo=new Map;
function paths(n){
 if(pathMemo.has(n))return pathMemo.get(n);
 const out=[];
 function rec(i,h,k,d){
  if(i===n){if(!h)out.push([k,d]);return;}
  if(h+1<=n-i-1)rec(i+1,h+1,k+1,[...d,h+1]);
  if(h<=n-i-1)rec(i+1,h,k,[...d,h]);
  if(h)rec(i+1,h-1,k,[...d,h-1]);
 }
 rec(0,0,0,[]);pathMemo.set(n,out);return out;
}
function pcalc(n,h,W,s,ext){
 const ans=Array(n+1).fill(0n);
 for(const [up,H] of paths(n)){
  if(H.slice(0,h).some(x=>!x)||ext&&!H[n-2])continue;
  const K=H.slice(h,n-1);
  const weight=rooks(K.map(x=>x>0),W)*BigInt(s)**BigInt(K.filter(x=>!x).length);
  for(let j=up;j<=n-up;j++)ans[j]+=weight*B(n-2*up,j-up);
 }
 return ans;
}
function literalWords(n,W){
 const A=Array(n+1).fill(0n), C=Array(n-1).fill(0n);
 function rec(i,prev,exp,minCol){
  if(i===n){A[exp]++;if(prev>=2)C[exp-1]++;return;}
  for(let x=0;x<=prev+1;x++){
   const k=exp+(x&1);rec(i+1,x,k,minCol);
   if(i&&x>=2)for(let c=1;c<=Math.min(W[i-1],minCol-1);c++)rec(i+1,x,k,c);
  }
 }
 rec(0,0,0,1+Math.max(...W));return {A,C};
}
function W2(a,b){return BigInt(1+a+b+a*b-b*(b+1)/2);}
const i=1n,t=[0n,1n],h=[1n,1n];
let motzkinCases=0,wordCases=0,bernsteinCases=0;
for(let m=4;m<=9;m++)for(let a=0;a<=4;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
 const u=W2(a,b), v=rooks([true,true,true],[a,b,c]);
 for(let s=0;s<=3;s++){
  const S=BigInt(s);
  const left=sum(sm(N(m-1),u),sm(mul(h,N(m-2)),S*BigInt(1+a)),
    sm(mul(sum(sm(t,1+b),sm(mul(h,h),S)),N(m-3)),S));
  const right=sum(sm(N(m),v),sm(mul(t,N(m-2)),S*W2(a,c)),
    sm(mul(mul(t,h),N(m-3)),S*(W2(b,c)+S*BigInt(1+c))));
  eq(pcalc(m,m-3,[a,b],s,false).slice(1,-1),left);
  eq(pcalc(m+1,m-3,[a,b,c],s,true).slice(1,-1),right);
  motzkinCases++;
 }
}
for(let m=3;m<=5;m++)for(let a=0;a<=5;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
 const W=Array.from({length:m},(_,j)=>[a,a,b,c,0][j]);const x=literalWords(m+1,W);
 const y=literalWords(m,W.slice(0,-1));
 eq(x.A,pcalc(m+1,0,W,1,false));eq(x.C,pcalc(m+1,0,W,1,true).slice(1,-1));
 eq(x.A,sum(mul(h,y.A),mul(t,x.C)));wordCases++;
}
const R=(x,d=1n)=>[BigInt(x),BigInt(d)];
const plus=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const neg=a=>[-a[0],a[1]], sub=(a,b)=>plus(a,neg(b));
const times=(...P)=>P.reduce((a,b)=>[a[0]*b[0],a[1]*b[1]],R(1));
const add=(...P)=>P.reduce(plus,R(0)), div4=a=>times(a,R(1,4));
const eqR=(a,b)=>assert.equal(a[0]*b[1],b[0]*a[1]);
for(let m=4;m<=16;m++)for(let a=0;a<=5;a++)for(let b=0;b<=a;b++)for(let c=0;c<=b;c++){
 const u=R(W2(a,b)),v=R(rooks([true,true,true],[a,b,c]));
 const X=R(W2(a,c)),Y=R(W2(b,c)),A=R(1+a),B0=R(1+b),C0=R(1+c);
 const alpha=R(2*m-1,m+1), beta=R(m-2,m+1), p=R(2*m-3,m),q=R(m-3,m);
 const d=sub(times(alpha,p),beta);
 for(let j=0;j<=3;j++){
  const s=R(j,3),s2=times(s,s),s3=times(s2,s);
  const direct=(z)=>{const y=div4(sub(z,R(1)));
   const a0=add(times(u,p),times(s,A)),b0=add(neg(times(u,q)),times(s,B0,y),times(s2,z));
   const c0=add(times(v,sub(times(alpha,p,z),beta)),times(s,X,y));
   const d0=add(neg(times(v,alpha,q)),times(s,add(Y,times(s,C0)),y));
   return sub(times(z,a0,d0),times(b0,c0));
  };
  const D0=neg(times(R(2),u,v,q,beta));
  const D1=add(neg(times(v,A,alpha,q)),neg(div4(times(u,p,Y))),neg(div4(times(u,q,X))),div4(times(v,B0,d)));
  const D2=sub(times(v,beta),div4(add(times(A,Y),times(u,p,C0))));
  const D3=div4(sub(X,times(A,C0)));
  const end0=neg(times(add(times(u,q),div4(times(s,B0))),add(times(v,beta),div4(times(s,X)))));
  const end1=neg(add(times(u,v,q,beta),times(s,A,v,alpha,q),times(s2,v,d)));
  const mid=add(D0,times(s,D1),times(s2,D2),times(s3,D3));
  eqR(direct(R(0)),end0);eqR(direct(R(1)),end1);
  eqR(sub(times(R(4),direct(R(1,2))),add(end0,end1)),mid);
  assert.ok([end0,mid,end1].every(x=>x[0]<0n));bernsteinCases++;
 }
}
console.log(JSON.stringify({motzkinCases,wordCases,bernsteinCases,exampleCore:{
 A:pcalc(6,3,[3,1],1,false).slice(1,-1).map(String),
 C:pcalc(7,3,[3,1,1],1,true).slice(1,-1).map(String)}}));
