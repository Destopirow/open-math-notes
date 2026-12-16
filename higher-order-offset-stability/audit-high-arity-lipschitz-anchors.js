// Exact finite diagnostic for the two Hausdorff estimates.
"use strict";
const A=(o,t)=>{if(!o)throw Error(t);};
function deck(P,m){const D=new Map();for(const x of P){const O=P.map(y=>x.map((v,j)=>v-y[j]));const rec=(k,z)=>{if(!k){D.set(z.join(","),z);return;}for(const q of O)rec(k-1,[...z,...q]);};rec(m,[]);}return [...D.values()];}
function dist(x,y){let s=0;for(let i=0;i<x.length;i++)s+=(x[i]-y[i])**2;return s;}
function haus(P,Q){let s=0;for(const [X,Y] of [[P,Q],[Q,P]])for(const x of X)s=Math.max(s,Math.min(...Y.map(y=>dist(x,y))));return s;}
function deckHaus(X,Y,DX,DY){
 let hi=0,d=X[0].length;
 for(const [P,Q] of [[DX,Y],[DY,X]])for(const p of P){
  let near=Infinity;
  for(const z of Q){let tot=0;
   for(let j=0;j<p.length;j+=d){
    let best=Infinity;
    for(const a of Q){let ss=0;for(let i=0;i<d;i++)ss+=(p[j+i]-z[i]+a[i])**2;best=Math.min(best,ss);}
    tot+=best;
   }
   near=Math.min(near,tot);
  }
  hi=Math.max(hi,near);
 }
 return hi;
}
const add=([a,b],[c,d])=>[a+c,b+d], neg=([a,b])=>[-a,-b], sub=(x,y)=>add(x,neg(y));
const mul=([a,b],[c,d])=>[a*c+3n*b*d,a*d+b*c], sc=([a,b],n)=>[a*n,b*n];
const s=x=>x<0n?-1:x>0n?1:0;
function sign([a,b],rad=3n){if(!a||!b||s(a)===s(b))return s(a||b);return s(a)*s(a*a-rad*b*b);}
const mx=(a,b)=>a===null||sign(sub(a,b))<0?b:a;
const mn=(a,b)=>a===null||sign(sub(a,b))>0?b:a;
const U=[[[2n,0n],[0n,0n]],[[-1n,0n],[0n,1n]],[[-1n,0n],[0n,-1n]]];
const sup=(X,N)=>X.map(p=>add(sc(N[0],BigInt(p[0])),sc(N[1],BigInt(p[1])))).reduce(mx,null);
function planarOut36(X,Y){
 const C=[[0n,0n],[0n,0n]];
 for(const N of U){const a=sub(sup(Y,N),sup(X,N));for(let j=0;j<2;j++)C[j]=add(C[j],mul(a,N[j]));}
 let high=[0n,0n];
 for(const [P,Q,T] of [[X,Y,C],[Y,X,C.map(neg)]])for(const x of P){
  let best=null;for(const y of Q){let v=[0n,0n];for(let j=0;j<2;j++){const h=add(T[j],[BigInt(6*(x[j]-y[j])),0n]);v=add(v,mul(h,h));}best=mn(best,v);}
  high=mx(high,best);
 }
 return high;
}
function boxCheck(X,Y,r){
 const pr=(P,j)=>P.map(x=>x[j]);
 const mids=(P,j)=>Math.max(...pr(P,j))+Math.min(...pr(P,j));
 const w=P=>P[0].map((_,j)=>Math.max(...pr(P,j))-Math.min(...pr(P,j)));
 const Z=X.map(x=>x.map((v,j)=>2*v+mids(Y,j)-mids(X,j))),Y2=Y.map(y=>y.map(v=>2*v));
 const z=BigInt(haus(Z,Y2)),e=BigInt(r);
 A(sign([z-6n*e,-4n*e],2n)<=0,"box cost");
 const u=w(X),v=w(Y);
 for(const a of [-1,1])A(u.reduce((z,x,j)=>z+Math.max(0,a*(x-v[j]))**2,0)<=2*r,"one-sided widths");
}
const cloud=[[0,0],[1,0],[0,2],[3,1]];
const subsets=Array.from({length:15},(_,j)=>cloud.filter((_,k)=>(j+1)&(1<<k)));
const planar=[...subsets,[[5,-2],[6,-2],[5,0],[8,-1]],[[0,-4],[0,-1],[0,2]]];
const D3=planar.map(X=>deck(X,3)),D4=planar.map(X=>deck(X,4));
let planarPairs=0,exactDeckPairs=0,directChecks=0;
for(let i=0;i<planar.length;i++)for(let j=i;j<planar.length;j++){
 const X=planar[i],Y=planar[j],e=BigInt(deckHaus(X,Y,D3[i],D3[j]));
 if(i<5&&j<5){A(e===BigInt(haus(D3[i],D3[j])),"direct versus conditioned distance");directChecks++;}
 const [a,b]=planarOut36(X,Y);
 // Compare 36 times the aligned squared distance with 120 e+48 e sqrt(6).
 const l=[a-120n*e,b], r=48n*e;
 if(sign(l)>0)A(sign(sub(mul(l,l),[6n*r*r,0n]))<=0,"planar simplex cost");
 if(!e){A(!a&&!b,"exact deck translation");exactDeckPairs++;}
 boxCheck(X,Y,deckHaus(X,Y,D4[i],D4[j]));
 planarPairs++;
}
const space=[[[0,0,0]],[[-3,1,7],[1,1,-1]],[[0,0,0],[0,1,3],[2,-1,0]],[[-2,-1,1],[0,1,0],[1,2,-1]],[[10,10,10],[10,11,13],[12,9,10]]];
const D6=space.map(X=>deck(X,6));
let spatialPairs=0;
for(let i=0;i<space.length;i++)for(let j=i;j<space.length;j++){
 boxCheck(space[i],space[j],deckHaus(space[i],space[j],D6[i],D6[j]));spatialPairs++;
}
console.log({planarPairs,exactDeckPairs,directChecks,spatialPairs});
