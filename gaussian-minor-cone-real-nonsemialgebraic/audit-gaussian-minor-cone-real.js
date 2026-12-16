"use strict";
const A=(b,m)=>{if(!b)throw Error(m)};
function gcd(a,b){a=a<0n?-a:a;while(b)[a,b]=[b,a%b];return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>q(a*d+b*c,b*d), sub=(a,[c,d])=>add(a,[-c,d]);
const mul=([a,b],[c,d])=>q(a*c,b*d), div=([a,b],[c,d])=>q(a*d,b*c);
const times=([a,b],[c,d])=>[a*c,b*d], sq=x=>mul(x,x), P=(...xs)=>xs.reduce(mul,q(1));
const pow=([a,b],k)=>k>=0?[a**BigInt(k),b**BigInt(k)]:[b**BigInt(-k),a**BigInt(-k)];
const cmp=([a,b],[c,d])=>a*d-b*c, pp=(...xs)=>xs.reduce(times,q(1));
function det(M){if(!M.length)return 1n;let d=0n;for(let j=0;j<M.length;j++)
 d+=(j%2?-1n:1n)*M[0][j]*det(M.slice(1).map(row=>row.filter((_,k)=>k!==j)));return d}
const masks=[3,5,9,6,10,12,13,14];
function minor(M,m){let I=[0,1,2,3].filter(i=>m>>i&1);return det(I.map(i=>I.map(j=>M[i][j])))}
function F(M,k,D,l){ // k/D and l/D; returns objective raised to D
 return pp(...[5,9,6,10].map(m=>pow(M[m],k+D)),pow(M[12],4*k+D-l),
  pow(M[3],l-D),pow(M[13],-2*k-D),pow(M[14],-2*k-D));
}
let raw=0,pd=0,mixed=0,zeroProduct=0,signChecks=0,reducedIdentities=0;
const G=[-2n,-1n,0n,1n,2n], T=[-2n,0n,2n];
const points=[[1,2,0],[7,10,0],[50,100,1],[70,100,1]];
for(const a of G)for(const b of T)for(const c of G)for(const d of T)for(const e of G)for(const f of [0n,1n,2n]){
 const M=[[4n,a,b,c],[a,4n,d,e],[b,d,4n,f],[c,e,f,4n]];++raw;
 if([1,3,7,15].some(m=>minor(M,m)<=0n))continue;++pd;
 if(b*c>0n&&d*e>0n)continue;
 ++mixed;if(b*c===0n||d*e===0n)++zeroProduct;
 const H=M.map(row=>row.map(x=>x*x));A([1,3,7,15].every(m=>minor(H,m)>0n),"Hadamard PD");
 const counts=(K,n)=>Object.fromEntries(masks.map(m=>[m,q(minor(K,m),n**BigInt(m===13||m===14?3:2))]));
 const V=counts(M,4n),W=counts(H,16n);
 for(const [k,D,l] of points){
  const slack=l===0?pow(q(16n+a*a,16n),D):q(1);
  A(cmp(F(V,k,D,l),times(F(W,k,D,l),slack))>=0n,"Hadamard bound");++signChecks;
 }
}
for(const s of [q(1,2),q(1,3),q(1,10),q(1,100)])
for(const X of [q(0),q(1,4),q(1,2),q(1),q(5,4),q(2),q(3),q(6)])
for(const Y of [q(0),q(1,4),q(1,2),q(1),q(5,4),q(2),q(3),q(6)]){
 const x=sq(X),y=sq(Y),rho=mul(X,Y);if(cmp(rho,q(1))<0n)continue;
 const u2=div(mul(sub(q(1),s),x),add(q(1),x)),v2=div(mul(sub(q(1),s),y),add(q(1),y));
 const f=sub(q(1),mul(q(2),s)),D=sub(q(1),sq(f));
 const triple=z=>sub(D,P(q(2),sub(q(1),f),z));
 const m=sub(q(1),div(sq(sub(rho,q(1))),P(add(q(1),x),add(q(1),y))));
 const t=P(s,sq(add(X,Y)),q(1,4)), r=mul(s,rho);
 const V={3:m,5:sub(q(1),u2),9:sub(q(1),u2),6:sub(q(1),v2),10:sub(q(1),v2),12:D,13:triple(u2),14:triple(v2)};
 const R=div(t,P(sub(q(1),s),add(P(q(4),s,t),sq(sub(r,s)))));
 A(cmp(R,div(m,D))===0n,"reduced ratio");
 for(const [k,n,l] of points){
  const expected=pp(pow(add(mul(q(4),t),sq(sub(q(1),r))),2*k+2*n),
    pow(P(q(16),sub(q(1),s),t),-n),pow(R,l));
  A(cmp(expected,F(V,k,n,l))===0n,"reduced objective");++reducedIdentities;
 }
}
const witness=[];
for(const k of [50,62,63,70]){
 const D=100,l=1,B=q(4*k+4*D,D),C=q(D+l,D),t=div(C,sub(B,C)),s=q(1,100);
 const x=div(t,s),f=sub(q(1),mul(q(2),s)),DD=sub(q(1),sq(f)),h=div(x,add(q(1),x));
 const u2=mul(sub(q(1),s),h), a=add(sub(mul(q(2),h),q(1)),sq(s));
 const d4=mul(DD,sub(sq(sub(q(1),h)),sq(sub(a,h))));
 A(cmp(d4,q(0))>0n&&cmp(sub(q(1),h),q(0))>0n,"finite PD");
 const z=sub(q(1),u2),d=sub(DD,P(q(2),sub(q(1),f),u2));
 const v=F({3:sub(q(1),sq(a)),5:z,9:z,6:z,10:z,12:DD,13:d,14:d},k,D,l);
 const sign=cmp(v,q(1)); A(sign!==0n,"strict finite witness sign");
 witness.push(sign>0n?1:-1);
}
A(witness[0]===-1&&witness[3]===1,"finite PD endpoint signs");
A(6n**6n<16n*5n**5n&&13n**13n>1024n*11n**11n,"limiting endpoint signs");
console.log({raw,pd,mixed,zeroProduct,signChecks,reducedIdentities,witness});
