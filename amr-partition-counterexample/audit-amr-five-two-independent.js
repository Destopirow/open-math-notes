/* Independent AMR certificate. Integer-only full Born transform and
   unconditional local PSD/certificate arithmetic. Run: node <this-file>. */
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)};
const S=25000n,G=800000000n, p=187610224n,q=303400875n;
const U=[[S,0n,0n,0n],[-25000n,8000n,3200n,384n],[15625n,-20000n,-6000n,-640n],
   [0n,S,0n,0n],[0n,0n,S,0n],[0n,0n,0n,S]];
ok(p>0n&&q>0n&&G-p-q==308988901n,"strict diagonal dominance");
function dot(a,b){return G*a.reduce((s,x,i)=>s+x*b[i],0n)
 +p*(a[0]*b[1]+a[1]*b[0])+q*(a[1]*b[2]+a[2]*b[1]);}
for(const v of U)ok(dot(v,v)==G*S*S,"unit Gram column");
const empty=()=>[0n,0n,0n,0n],onlyZero=v=>v.every(x=>x==0n);
const wt=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const addScaled=(v,w,m)=>w.forEach((c,a)=>{v[a]+=m*c});
function poly(r,s){
 let v=[1n]; for(let i=0;i<r+s;i++){
  const [a,b]=i<r?[2n,-5n]:[5n,2n], w=Array(v.length+1).fill(0n);
  v.forEach((z,j)=>{w[j]+=a*z;w[j+1]+=b*z}); v=w;
 }
 return v;
}
const polySum=(r,s,offset=0)=>{
 const a=empty();poly(r,s).forEach((w,j)=>addScaled(a,U[j+offset],w));return a;
};
const Z=G*S*S*58n**5n, mass=Array(6).fill(0n); 
let pairs=0,zeros=0;
for(let good=0;good<32;good++){
 let z=empty();for(let x=0;x<32;x++){
  let a=1n;for(let i=0;i<5;i++){
   const j=(x>>i)&1;
   a*=good>>i&1?(j?-5n:2n):(j?2n:5n);
  }
  addScaled(z,U[wt(x)],a);
 }
 const k=wt(good), alt=polySum(k,5-k);
 ok(z.every((a,i)=>a==alt[i]),"independent polynomial/Born consistency");
 const m=dot(z,z);ok(k<2?m==0n:m>0n,"exact support");
 if(!m)zeros++;
 mass[k]+=m;
}
for(let i=0;i<5;i++)for(let bit=0;bit<2;bit++){
 let z=empty();
 for(let x=0;x<32;x++)if((x>>i&1)==bit){
    const j=wt(x)-bit;
    addScaled(z,U[wt(x)],5n**BigInt(4-j)*2n**BigInt(j));
 }
 const alt=polySum(0,4,bit);
 ok(z.every((a,i)=>a==alt[i])&&onlyZero(z),"four losses, remaining bit conditioned");
 pairs++;
}
ok(mass.reduce((a,b)=>a+b,0n)==Z,"Born normalization");
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function show(m){const d=gcd(m,Z);return (m/d)+"/"+(Z/d);}
let ratioRegressions=0;
for(let A=0n;A<=35n;A++)for(let B=0n;B<=A;B++){
 const d=2n*A**4n-4n*A**3n*B-4n*A*B**3n-2n*B**4n;
 ok(d==2n*(A*A-2n*A*B-B*B)*(A*A+B*B),"4-round obstruction factorization");ratioRegressions++;
}
console.log(JSON.stringify({pairs,fullBornPatterns:32,zeroPatterns:zeros,scoreDistribution:mass.map(show),
 proofGaps:[5**2-(2*5*2+2**2),2*5**4-(4*5**3*2+4*5*2**3+2*2**4)],ratioRegressions}));