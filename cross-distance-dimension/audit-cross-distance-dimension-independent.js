"use strict";
// Exact, fixed integer fixture replay. Extra coordinates are stored by their
// squared lengths because each is present on only one side.
const ok=(p,m)=>{if(!p)throw Error(m)};
const sum=a=>a.reduce((a,b)=>a+b,0n);
const dot=(a,b)=>a.reduce((z,v,k)=>z+v*b[k],0n);
const ranges=(X,Y,rx,cy)=>X.map((x,i)=>Y.map((y,j)=>dot(x,x)+dot(y,y)-2n*dot(x,y)+rx[i]+cy[j]));
const spread=D=>D.flat().reduce((m,v)=>m>v?m:v)-D.flat().reduce((m,v)=>m<v?m:v);
const sub=(D,E)=>D.map((row,i)=>row.map((v,j)=>v-E[i][j]));
const basis=(d,i)=>Array.from({length:d},(_,j)=>i===j?1n:0n);
function rank(A){
 if(!A.length)return 0;
 A=A.map(r=>r.slice());
 let p=0;
 for(let j=0;j<A[0].length;j++){
  let i=p;while(i<A.length&&A[i][j]===0n)i++;
  if(i===A.length)continue;
  [A[p],A[i]]=[A[i],A[p]];
  for(let t=p+1;t<A.length;t++){
   const a=A[p][j],b=A[t][j];
   if(b)for(let s=j;s<A[0].length;s++)A[t][s]=a*A[t][s]-b*A[p][s];
  }
  p++;
 }
 return p;
}
function checkCenter(D,X,Y){
 const n=BigInt(X.length),m=BigInt(Y.length),row=D.map(sum);
 const col=Y.map((_,j)=>sum(D.map(x=>x[j]))), total=sum(row);
 return D.map((a,i)=>a.map((v,j)=>{
  const c=n*m*v-n*row[i]-m*col[j]+total;
  ok(c===-2n*n*m*dot(X[i],Y[j]),"two-center identity");
  return c;
 }));
}
let rankChecks=0,entries=0,strict=0,allDimensions=0,coordinateChecks=0;
for(let d=1;d<=8;d++){
 const E=Array.from({length:d},(_,i)=>basis(d,i)),Z=basis(d,-1);
 const V=[Z,...E,...E.map(x=>x.map(v=>-v))];
 const n=V.length;
 const simple=V.map(x=>V.map(y=>1n+2n*BigInt(d)-2n*dot(x,y)));
 const C=checkCenter(simple,V,V);ok(rank(C)===d,"rank of original +2 fixtures");
 const h=[1n,...V.slice(1).map(()=>0n)];
 ok(spread(sub(ranges(V,V,h,h),simple))===0n,"original +2 explicit lift");
 // Verify the ± first basis vector circuit is strictly positive on all
 // one-side quadratic candidates with positive metric by its coefficient matrix.
 const lambda=V.map((_,i)=>i===0?-2n:i===1||i===1+d?1n:0n);
 const S=E.map((_,a)=>E.map((_,b)=>sum(V.map((x,i)=>lambda[i]*x[a]*x[b]))));
 ok(S.every((x,i)=>x.every((v,j)=>v===(i===0&&j===0?2n:0n))),"rank-one PSD dual circuit");
 entries+=n*n;rankChecks++;
 const W=[...E,Array(d).fill(-1n),Z],m=W.length,L=4n*BigInt(d)+1n;
 const a=W.map((_,i)=>L*BigInt(i*m)),b=W.map((_,j)=>L*BigInt(j));
 const M=W.map((x,i)=>W.map((y,j)=>L-2n*dot(x,y)+a[i]+b[j]));
 ok(rank(checkCenter(M,W,W))===d&&new Set(M.flat()).size===m*m&&M.flat().every(x=>x>0),"strict minimal-size fixture");
 const lam=W.map((_,i)=>i<m-1?1n:-BigInt(m-1));
 ok(dot(lam,a)<0n&&dot(lam,b)<0n,"strict two-side dual witness");
 ok(E.every((_,i)=>E.every((_,j)=>sum(W.map((x,t)=>lam[t]*x[i]*x[j]))===(i===j?2n:1n))),"positive definite dual matrix I+11t");
 const ra=a.map((x,i)=>x+BigInt(d)-dot(W[i],W[i])),cb=b.map((x,i)=>x+BigInt(d)-dot(W[i],W[i]));
 ok([...ra,...cb].every(x=>x>=0n)&&spread(sub(ranges(W,W,ra,cb),M))===0n,"strict +2 explicit lift");
 rankChecks++;strict+=m*m;
 for(let t=0;t<6;t++){
  const P=[...E,Array(d).fill(-1n),Z],Q=[...W],I=BigInt(t+1);
  const alpha=P.map((x,i)=>dot(x,x)+2n*I*sum(x));
  const beta=Q.map((_,j)=>BigInt((j*j+5*j+t)%17)-3n);
  const D=P.map((x,i)=>Q.map((y,j)=>alpha[i]+beta[j]-2n*dot(x,y)));
  const xr=P.map(x=>x.map(v=>v+I)),ys=Q.map((y,j)=>beta[j]+2n*I*sum(y)-dot(y,y)+100n);
  ok(ys.every(x=>x>=0n)&&spread(sub(ranges(xr,Q,xr.map(()=>0n),ys),D))===0n,"one-side lift with free relative translation");
  coordinateChecks+=P.length*Q.length;
 }
}
// One specific +1 case: one-sided ranks need not share a metric.
const u=[-1n,0n,1n],X=u.map(v=>[v]),a=u.map(v=>2n*v*v);
const D=X.map((x,i)=>X.map((y,j)=>a[i]+a[j]-2n*dot(x,y)));
const l=[1n,-2n,1n];ok(dot(l,a)===4n&&dot(l,u.map(x=>x*x))===2n,"coupled rank-one forces G=G^−1=2");
const Y=u.map(v=>[v]),sq=u.map(v=>3n*v*v);
ok(spread(sub(ranges(X,Y,sq,u.map(()=>0n)),D))>0n,"wrong candidate lift rejected");
// With G=2 the mutual coordinates are √2 u and u/√2, so the squared core is explicit.
const actual=u.map(x=>u.map(y=>2n*x*x+2n*y*y-2n*x*y));
ok(spread(sub(actual,D))===0n,"rank-one +1 symbolic exact lift");
for(const [a0,b0,d] of [[0n,0n,0],[0n,2n,1],[3n,2n,2]]){
 const r=a0?[a0,0n]:[0n,0n],s=b0?[b0,0n]:[0n,0n],D=r.map(v=>s.map(w=>v+w));
 const X=[[],[]],Y=[[],[]];ok(rank(checkCenter(D,X,Y))===0,"rank zero interaction");ok((a0?1:0)+(b0?1:0)===d,"rank zero fixtures");allDimensions++;
}

// Strictly positive matrices approaching an unattained projected PSD limit.
// Matrix [[1,k],[k,k+k²]] / k has G11=1/k, G12=1, determinant=1/k.
let closure=0, square=0;
for(let k=1n;k<80n;k++){
 ok((k+k*k)-k*k===k,"scaled determinant of weakly infeasible closure sample");
 const G=[[k+1n,k],[k,k+1n]],A=[[1n,1n],[-1n,1n],[-1n,-1n],[1n,-1n]], l=[1n,-1n,1n,-1n];
 const q=A.map(v=>dot(v,G.map(row=>dot(v,row))));
 ok(dot(l,q)===8n*k&&(k+1n)**2n-k*k>0n,"square indefinite circuit all-target witness");
 closure++;square++;
}
console.log(JSON.stringify({rankChecks,entries,strict,allDimensions,coordinateChecks,closure,square}));
