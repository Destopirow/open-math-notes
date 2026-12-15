"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)};
const plus=([a,b],[c,d])=>[a+c,b+d], sub=([a,b],[c,d])=>[a-c,b-d],
  mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], conj=([a,b])=>[a,-b],
  scale=([a,b],c)=>[a*c,b*c], sq=([a,b])=>a*a+b*b;
let state=81;
const uni=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)+0.5)/2**32;
function gauss(){const h=Math.sqrt(-Math.log(uni())),t=2*Math.PI*uni();return[h*Math.cos(t),h*Math.sin(t)];}
let rows=0,clamps=0,cases=0;
for(const n of [32,96,256,512])for(const k of [1,2,4,8])for(const drop of [1,0.123,1e-10]){
 const g=Array.from({length:k},()=>Array.from({length:n},gauss));
 // Rare first-row direction, including nearly vanishing weights.
 g[0][0]=[1e-34,-2e-35];
 const U=[],R=Array.from({length:k},()=>Array.from({length:k},()=>[0,0]));
 for(let j=0;j<k;j++){
  let v=g[j].slice();
  for(let i=0;i<j;i++){
   const a=U[i].reduce((z,b,q)=>plus(z,mul(conj(b),v[q])),[0,0]);
   R[i][j]=a;v=v.map((b,q)=>sub(b,mul(a,U[i][q])));
  }
  const r=Math.sqrt(v.reduce((z,b)=>z+sq(b),0));R[j][j]=[r,0];U.push(v.map(b=>scale(b,1/r)));
 }
 let f=0,b=0;
 for(let i=0;i<k;i++)for(let j=i;j<k;j++){
  const v=sub(scale(R[i][j],1/Math.sqrt(n)),[i===j?1:0,0]);
  f+=sq(v);b+=drop**(j-i)*sq(v);
 }
 ok(b<=f*(1+1e-14),"weighted upper triangle contraction");
 const eps=Math.sqrt(f);
 const norm=Array.from({length:k},(_,j)=>drop**j).reduce((x,y)=>x+y,0);
 for(let i=0;i<n;i++){
  let p=0,q=0;
  for(let j=0;j<k;j++){const w=drop**j/norm;p+=w*sq(U[j][i]);q+=w*sq(g[j][i]);}
  if(eps<1){
    ok(p*n/q>=(1+eps)**(-2)-1e-12&&p*n/q<=(1-eps)**(-2)+1e-12,"finite row square-norm clamp");
    clamps++;
  }
  rows++;
 }
 cases++;
}
const choose=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const lcm=(a,b)=>a/gcd(a,b)*b;
let exactTwo=0,anchor=null;
for(const [A,B] of [[3n,1n],[5n,2n],[1n,0n],[1n,1n]])for(let m=1;m<=21;m++){
 let H=1n;for(let j=0;j<=m;j++)H=lcm(H,BigInt(j+1));
 let S=0n;for(let j=0;j<=m;j++)S+=choose(m,j)*B**BigInt(m-j)*(A-B)**BigInt(j)*(H/BigInt(j+1));
 const b=A===B?B**BigInt(m):A**BigInt(m+1)-B**BigInt(m+1);
 const d=A===B?1n:BigInt(m+1)*(A-B);
 ok(S*d===b*H,"exact n=2 uniform integral vs closed moment");
 const den=H*(A+B)**BigInt(m),num=den-2n*S;
 if(A===3n&&B===1n&&m===2)anchor=[num/gcd(num,den),den/gcd(num,den)].join('/');
 exactTwo++;
}
// Independent direct conditional-beta integral (Z=|U1|²+|U2|²).
function simpson(f,M=1024){
 let s=f(0)+f(1);for(let j=1;j<M;j++)s+=(j%2?4:2)*f(j/M);
 return s/(3*M);
}
function cdf(n,a,b,t){
 const edge=c=>c<=t?1:-Math.expm1((n-1)*Math.log1p(-t/c));
 return (a*edge(a)-b*edge(b))/(a-b);
}
let oneRow=0;
for(const n of [3,4,7,14,64])for(const a of [0.58,0.7,0.91])for(const t of [0.001,0.02,0.05,0.12,0.22,0.37,0.52,0.91]){
 const b=1-a;
 const q=simpson(u=>{const y=t/(b+(a-b)*u);return y>=1?1:1-(1-y)**(n-2)*(1+(n-2)*y);});
 ok(Math.abs(q-cdf(n,a,b,t))<1e-6,"announced shadow formula vs independently conditioned beta law");oneRow++;
}
const shadow=[64,256,1024,4096,16384].map(n=>{
 const b=1/n,a=1-b;
 const iid=n*(-a*Math.expm1(-b/a)+b*Math.expm1(-1))/(a-b);
 const exactHaar=n*cdf(n,a,b,b*b);
 const lap=n/((1+n*a)*(1+n*b));
 ok(Math.abs(lap-0.5)<1e-12,"rank-two crossover exact IID intensity here");
 return [n,iid,exactHaar,lap];
});
let tuples=0,clustered=0;
for(let k=1;k<=6;k++)for(let r=1;r<=5;r++){
 function visit(w){
  if(w.length<r){for(let i=(w.at(-1)??-1)+1;i<=17-k;i++)visit([...w,i]);return;}
  const cells=new Set(w.flatMap(x=>Array.from({length:k},(_,j)=>x+j)));
  const c=1+w.slice(1).filter((x,i)=>x-w[i]>=k).length;
  ok(cells.size>=k*c+r-c,"geometric union lower bound with overlap");
  tuples++;if(c<r)clustered++;
 }
 visit([]);
}
console.log(JSON.stringify({cases,rows,clamps,exactTwo,anchor,oneRow,shadow,tuples,clustered}));
