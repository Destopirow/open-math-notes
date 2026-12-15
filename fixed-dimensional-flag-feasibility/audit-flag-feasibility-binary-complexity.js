'use strict';
// Exact audit of fixed-index Macaulay arithmetic and planar integer-hull decision.
const ok=(v,msg)=>{if(!v)throw Error(msg);}, eq=(a,b,msg)=>ok(a===b,msg+': '+a+' != '+b);
function choose(n,k) {
  n=BigInt(n);k=Number(k);if(k<0||n<BigInt(k))return 0n;
  let r=1n;for(let j=1;j<=k;j++)r=r*(n-BigInt(j)+1n)/BigInt(j);return r;
}
function M(i,s) {
  s=BigInt(s);let z=0n;
  for(let j=i;j>=1&&s;j--) {
    let lo=BigInt(j),hi=s+BigInt(j)+1n;
    while(lo+1n<hi) {
      const a=(hi+lo)/2n;
      if(choose(a,j)<=s)lo=a;else hi=a;
    }
    s-=choose(lo,j);z+=choose(lo+1n,j+1);
  }
  eq(s,0n,'greedy residual');return z;
}
function T(i,c) {
  c=BigInt(c);let lo=-1n,hi=c;
  while(lo+1n<hi){const v=(lo+hi)/2n;if(M(i,v)>=c)hi=v;else lo=v;}return hi;
}
function colexSuccessor(a) {
  let j=0;while(j<a.length-1&&a[j]+1n>=a[j+1])j++;
  a[j]++;for(let k=0;k<j;k++)a[k]=BigInt(k);
}
let colex=0,inverse=0,strictIncrease=0,bigChecks=0;
for(let i=1;i<=9;i++) {
  const a=Array.from({length:i},(_,k)=>BigInt(k));let prior=-1n;
  for(let s=0;s<=160;s++){
    const rank=a.reduce((z,b,j)=>z+choose(b,j+1),0n),up=a.reduce((z,b,j)=>z+choose(b+1n,j+2),0n);
    eq(rank,BigInt(s),'colex rank (constructed without greedy search)');
    eq(M(i,s),up,'colex Macaulay raise');
    ok(up>=BigInt(s)&&up>=prior,'raising monotonicity and growth');if(up>prior)strictIncrease++;
    prior=up;colex++;colexSuccessor(a);
  }
  for(let c=0;c<=160;c++) {
    const v=T(i,c);ok(M(i,v)>=BigInt(c)&&(v===0n||M(i,v-1n)<BigInt(c)),'inverse exact endpoints');
    inverse++;
  }
  for(const b of [64n,128n,257n]){
    const c=2n**b+187n,v=T(i,c);ok(M(i,v)>=c&&M(i,v-1n)<c,'large binary inverse');
    bigChecks++;
  }
}
function fFromG(D,g) {
  const h=Array.from({length:D+1},(_,i)=>1n+g.slice(0,Math.min(i,D-i)).reduce((p,q)=>p+q,0n));
  return Array.from({length:D+1},(_,k)=>h.slice(0,k+1).reduce((p,x,i)=>p+choose(D-i,D-k)*x,0n));
}
function hFromF(D,f) {
  // Expand sum_{k=0}^D f_{k-1} (t-1)^{D-k}, independently of forward inversion.
  return Array.from({length:D+1},(_,i)=>f.slice(0,i+1).reduce((z,x,k)=>z+((i-k)%2?-1n:1n)*x*choose(D-k,i-k),0n));
}
function recoverG(D,f) {
  const h=hFromF(D,f);return h.slice(1,1+Math.floor(D/2)).map((x,i)=>x-h[i]);
}
function flag(D,f,mask) {
  const r=[];for(let i=0;i<D;i++)if(mask>>i&1)r.push(i+1);
  if(!r.length)return 1n;let n=f[r.at(-1)];
  for(let i=1;i<r.length;i++)n*=choose(r[i],r[i-1]);return n;
}
const pop=x=>{let r=0;for(;x;x&=x-1)r++;return r;};
let flags=0,affine=0;
for(let D=0;D<=8;D++){
  const simplex=Array.from({length:D+1},(_,i)=>choose(D+1,i));
  const zero=Array(Math.floor(D/2)).fill(0n);
  eq(fFromG(D,zero).join(','),simplex.join(','),'simplex f counts');
  const cross=Array.from({length:D+1},(_,i)=>2n**BigInt(i)*choose(D,i));
  eq(fFromG(D,recoverG(D,cross)).join(','),cross.join(','),'crosspolytope independent f counts');
  for(const s of [1n,20n,2n**200n]){
    const g=Array.from({length:Math.floor(D/2)},(_,i)=>s*BigInt(i+1));
    eq(recoverG(D,fFromG(D,g)).join(','),g.join(','),'affine h/f/g invertible');
    affine++;
  }
  if(D>6)continue;
  const vertices=(1<<(D+1))-1;
  for(let mask=0;mask<(1<<D);mask++){
    let F=0n;
    const ranks=[];for(let i=0;i<D;i++)if(mask>>i&1)ranks.push(i+1);
    function walk(level,S) {
      if(level===ranks.length){F++;return;}
      for(let U=S;U;U=(U-1)&S)if(pop(U)===ranks[ranks.length-1-level])walk(level+1,U);
    }
    walk(0,vertices);eq(flag(D,simplex,mask),F,'direct nested face-chain count');flags++;
  }
}
const gCandidates=[5n,6n,7n].map(x=>[4n,x,2n*x-2n]);
eq(gCandidates.map((g)=>M(2,g[1])).join(','),'7,10,11','three-point shadow');
eq(gCandidates.map(g=>String(g[2]<=M(2,g[1]))).join(','),'false,true,false','three-point midpoint only');
for(const D of [6,7])for(const g of gCandidates){
  const f=fFromG(D,g), s=f[1]-BigInt(D+1),t=f[2]-BigInt(D)*f[1]+choose(D+1,2);
  const u=f[3]-BigInt(D-1)*f[2]+choose(D,2)*f[1]-choose(D+1,3);
  eq([s,t,u].join(','),g.join(','),'three-point constraints as integer flag forms');
}
for(const b of [1n,8n,64n,128n]) {
  const s=2n**b,x=2n*s,delta=t=>M(1,t)-s*t-1n;
  ok(delta(x)>=0n&&delta(x-1n)<0n&&delta(0n)<0n,'exact exponential value witness example');
}
// Independent finite simulation of incremental integer-hull enumeration:
// the linear oracle is brute force only for this bounded replay, not the complexity proof.
const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
const lex=(a,b)=>a[0]-b[0]||a[1]-b[1];
function hull(points) {
  if(points.length<=1)return points;
  const p=[...points].sort(lex);
  const chain=s=>{const r=[];for(const a of s){while(r.length>=2&&cross(r.at(-2),r.at(-1),a)<=0)r.pop();r.push(a);}return r;};
  return [...chain(p).slice(0,-1),...chain([...p].reverse()).slice(0,-1)];
}
let queries=0,degenerate=0,none=0,nontrivial=0,plans=0;
function incHull(S) {
  if(!S.length){none++;return [];}
  const opt=(u,v)=>{queries++;return [...S].reduce((p,x)=>{
    const d=u*(x[0]-p[0])+v*(x[1]-p[1]);return d>0||d===0&&lex(x,p)>0?x:p;
  });};
  const P=[opt(-1,0),opt(1,0)];
  if(P[0]===P[1]){P[0]=opt(0,-1);P[1]=opt(0,1);if(P[0]===P[1]){degenerate++;return [P[0]];}}
  const [a,b]=P, u=b[1]-a[1],v=a[0]-b[0];
  const c=opt(u,v),d=opt(-u,-v);
  if(cross(a,b,c)===0&&cross(a,b,d)===0){degenerate++;return P;}
  P.push(cross(a,b,c)!==0?c:d);
  let changed=true;
  while(changed){
    changed=false;const R=hull(P);
    for(let k=0;k<R.length;k++){
      const a=R[k],b=R[(k+1)%R.length],c=opt(b[1]-a[1],a[0]-b[0]);
      if(cross(a,b,c)<0){ok(!P.includes(c),'genuine new supporting vertex');P.push(c);changed=true;break;}
    }
  }
  nontrivial++;return hull(P);
}
const max=(S,g)=>S.length?Math.max(...S.map(g)):-Infinity;
const score=([x,y])=>x*(x+1)/2-y;
let seed=732941;
const rand=n=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%n);
for(let z=0;z<683;z++){
  const rows=Array.from({length:5},()=>[rand(13)-6,rand(13)-6,rand(127)-40]);
  const X=rand(11),Y=X*(X+1)/2;
  const S=[];
  for(let x=0;x<=X;x++)for(let y=0;y<=Y;y++)
    if(rows.every(([a,b,c])=>a*x+b*y<=c))S.push([x,y]);
  const V=incHull(S);
  eq(V.map(String).sort().join('|'),hull(S).map(String).sort().join('|'),'oracle hull vertices');
  eq(max(V,score),max(S,score),'convex integer objective');
  plans++;
}
// Simple positive-ray growth and floor subtraction in a pointed 3-cone.
{
  const v=[4n,5n,7n],R=[[100n,1n,0n],[0n,60n,4n],[3n,0n,21n]];
  const base=R[0].map((_,i)=>v[i]+R[0][i]/2n+R[1][i]/3n+2n*R[2][i]/3n);
  // Integer residual obtained with integer-compatible coefficients by using a scaled lattice basis.
  const Ray=R.map(r=>r.map(x=>6n*x));
  const z=v.map((x,i)=>x+Ray[0][i]/2n+Ray[1][i]/3n+2n*Ray[2][i]/3n);
  ok(base.every(x=>x>=0n)&&z.every(x=>x>=0n),'pointed cone residual');
  const w=z.map((_,i)=>Ray.reduce((s,Ri)=>s+Ri[i],0n)),t=2n**28n;
  const g=z.map((x,i)=>x+t*w[i]);ok(g[1]<=M(1,g[0])&&g[2]<=M(2,g[1]),'positive recession direction eventually satisfies Macaulay');
}
const result={colex,inverse,strictIncrease,bigChecks,flags,affine,plans,queries,none,degenerate,nontrivial};
if(typeof text==="function")text(result);else console.log(JSON.stringify(result));
