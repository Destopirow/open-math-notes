// Independent finite checks over Z[sqrt(3)], no floating-point arithmetic on coordinates.
"use strict";
const ck=(b,s)=>{if(!b)throw Error(s);};
const I=x=>[BigInt(x),0n],add=([a,b],[c,d])=>[a+c,b+d],sub=([a,b],[c,d])=>[a-c,b-d];
const times=([a,b],[c,d])=>[a*c+3n*b*d,a*d+b*c],mul=([a,b],k)=>[a*k,b*k];
const sgn=x=>x>0n?1:x<0n?-1:0;
function sign([a,b]){
 if(!a)return sgn(b);if(!b||sgn(a)===sgn(b))return sgn(a);
 return sgn(a)*sgn(a*a-3n*b*b);
}
const p=(x,y)=>[I(x),I(y)];
const pp=([a,b],[c,d])=>[add(a,c),add(b,d)],pm=([a,b],[c,d])=>[sub(a,c),sub(b,d)];
const kpt=([a,b],k)=>[mul(a,k),mul(b,k)];
const cr=([a,b],[c,d])=>sub(times(a,d),times(b,c));
const dot=([a,b],[c,d])=>add(times(a,c),times(b,d));
const abs=x=>x<0n?-x:x;
const gcd=(x,y)=>y?gcd(y,x%y):abs(x);
const v0=[[I(0),[0n,2n]],[I(-3),[0n,-1n]],[I(3),[0n,-1n]]]; // centered CCW face, scaled by six
function rot(P,Q,[x,y]){P=BigInt(P);Q=BigInt(Q);
 const a=Q*Q-P*P,b=2n*P*Q;
 return [sub(mul(x,a),mul(y,b)),add(mul(x,b),mul(y,a))];
}
const den=(P,Q)=>BigInt(P)*BigInt(P)+BigInt(Q)*BigInt(Q);
function hull(A,B){
 const C=A.flatMap(a=>B.map(b=>pm(a,b)));
 const parts=[A,B.map(b=>kpt(b,-1n))];
 const H=parts.flatMap(T=>T.map((v,i)=>{
  const e=pm(T[(i+1)%3],v);
  let low=cr(e,C[0]);
  for(const c of C){const z=cr(e,c);if(sign(sub(z,low))<0)low=z;}
  return [e,low];
 }));
 return {C,H};
}
let testVectors=0,phases=0,antipodalZeros=0;
for(const [P,Q] of [[0,1],[1,50],[-1,50],[1,12],[-1,12],[1,11],[-1,11],[1,8],[-1,8],[1,4],[-1,4],[1,2],[-1,2],[1,1]]){
 const den0=den(P,Q);
 const A=v0.map(v=>kpt(v,256n*den0)),B=v0.map(v=>kpt(rot(P,Q,v),-256n));
 const {C,H}=hull(A,B);
 const sat=d=>C.some(c=>H.every(([e,b])=>sign(sub(cr(e,pp(c,d)),b))>0));
 ck(sat(p(0,0))===(P!==0),"zero-displacement near-antipodal dividing case");
 if(P===0)antipodalZeros++;
 for(let x=-15;x<=15;x++)for(let y=-15;y<=15;y++){
  if((!x&&!y)||x*x+y*y>=256)continue;
  ck(sat(kpt(p(x,y),6n*den0)),"strict translated overlap");testVectors++;
 }
 phases++;
}
function hashRat(N,D){
 const [a,b]=times(N,[D[0],-D[1]]);
 let q=D[0]*D[0]-3n*D[1]*D[1];ck(q!==0n,"rationalization");
 const g=gcd(gcd(a,b),q)*BigInt(sgn(q));
 return (a/g)+":"+(b/g)+":"+(q/g);
}
function intersect(A,v,t,d){return A.map((a,j)=>hashRat(add(times(a,d),times(v[j],t)),d)).join(";");}
function regression(rotations){
 const d=rotations.length,denProd=rotations.reduce((v,[a,b])=>v*den(a,b),1n),L=6n*denProd;
 const T=rotations.map(([a,b])=>v0.map(v=>kpt(rot(a,b,v),denProd/den(a,b))));
 const W=[],V=[],base=3**d;
 for(let a=0;a<base;a++){
  const word=T.map((_,i)=>Math.floor(a/3**i)%3);
  W.push(word);V.push(T.reduce((p,t,i)=>pp(p,t[word[i]]),p(0,0)));
 }
 const E=[];
 for(let i=0;i<base;i++)for(let j=i+1;j<base;j++){
  const diff=W[i].map((x,k)=>x!==W[j][k]?k:-1).filter(k=>k>=0);
  const v=pm(V[i],V[j]),r=dot(v,v);
  ck(sign(r)>0,"injectivity");ck((sign(sub(r,I(L*L)))===0)===(diff.length===1),"faithfulness");
  if(diff.length===1)E.push({i,j,k:diff[0],v:pm(V[j],V[i])});
 }
 let cv=0,cross=0,alt=0,far=0;
 const byClass={},byOutside=new Set(),points=new Set();
 const out=(word,a,b)=>word.filter((_,j)=>j!==a&&j!==b).join('');
 for(const {i,j,v} of E)for(let k=0;k<base;k++)if(k!==i&&k!==j){
  const r=pm(V[k],V[i]);
  ck(sign(cr(v,r))!==0||sign(dot(r,pm(V[k],V[j])))>0,"no nonincident vertex on edge");
  cv++;
 }
 const collinearDisjoint=(A,B)=>{
  const under=(P,E)=>sign(dot(pm(P,V[E.i]),pm(P,V[E.j])))<=0;
  return !under(V[B.i],A)&&!under(V[B.j],A)&&!under(V[A.i],B)&&!under(V[A.j],B);
 };
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
  const A=E[i],B=E[j];
  if(A.i===B.i||A.i===B.j||A.j===B.i||A.j===B.j)continue;
  const c=pm(V[B.i],V[A.i]);
  const D=cr(A.v,B.v);
  if(sign(D)===0){ck(sign(cr(c,A.v))!==0||collinearDisjoint(A,B),"no independent overlapping segments");continue;}
  const t=cr(c,B.v),u=cr(c,A.v),s=sign(D);
  if(sign(t)*s>0&&sign(sub(D,t))*s>0&&sign(u)*s>0&&sign(sub(D,u))*s>0){
   const H=intersect(V[A.i],A.v,t,D);
   ck(!points.has(H),"triple interior intersection");points.add(H);cross++;
   if(A.k===B.k)continue;
   alt++;
   const [R,S]=A.k<B.k?[A,B]:[B,A];
   const f=out(W[R.i],R.k,S.k),g=out(W[S.i],R.k,S.k),k=R.k+":"+S.k;
   if(f!==g)far++;
   byOutside.add(k+":"+f+":"+g);byClass[k]=(byClass[k]||0)+1;
  }
 }
 ck(Object.keys(byClass).length===d*(d-1)/2,"each class pair crosses");
 return {d,vertices:base,edges:E.length,vertexEdgeChecks:cv,cross,distinctIntersectionPoints:points.size,distinctClass:alt,differentOutside:far,orderedOutsideKeys:byOutside.size,byClass};
}
const R=regression([[0,1],[1,7],[2,5],[3,8]]);
console.log(JSON.stringify({phases,testVectors,antipodalZeros,full:R}));
