'use strict';
const start=Date.now();
function ck(x,m='assertion'){if(!x)throw Error(m)}
const range=n=>Array.from({length:n},(_,i)=>i), mod=(x,n)=>(x%n+n)%n;
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
const rot=(a,h)=>a.map((_,x)=>a[mod(x-h,a.length)]);
const orbit=(a,b)=>range(a.length).some(h=>eq(rot(a,h),b));
const sum=(a,b)=>a.map((x,i)=>x+b[i]);
const corr=(a,b)=>a.map((_,t)=>a.reduce((s,x,i)=>s+x*b[(i+t)%a.length],0));
const period=a=>range(a.length).map(x=>x+1).find(d=>eq(rot(a,d),a));
let seed=0x251ca81f;
function rng(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed^(seed>>>16))>>>0)%n}
let pairFamilies=0,pairShiftTests=0,pairCompatible=0;
for(let trial=0;trial<220;++trial){
  const n=2+rng(11),ds=range(n).map(i=>i+1).filter(d=>n%d===0),d1=ds[rng(ds.length)],d2=ds[rng(ds.length)];
  const p=range(d1).map(()=>rng(5)-2),q=range(d2).map(()=>rng(5)-2),a=range(n).map(t=>p[t%d1]),b=range(n).map(t=>q[t%d2]),
    d=gcd(period(a),period(b)),ref=corr(a,b),r=sum(a,b);
  for(let i=0;i<n;++i)for(let j=0;j<n;++j){
    pairShiftTests++;const x=rot(a,i),y=rot(b,j);
    if(eq(corr(x,y),ref)&&orbit(sum(x,y),r)){ck((i-j)%d===0,'phase gluing failed');pairCompatible++;}
  }
  pairFamilies++;
}
const N=210,P=211,rs=range(N);
function pow(b,e){let x=1;for(;e;e>>=1,b=b*b%P)if(e&1)x=x*b%P;return x;}
const g=range(P).find(x=>x&&pow(x,N)===1&&[2,3,5,7].every(p=>pow(x,N/p)!==1));
ck(g!==undefined&&P>N);
const W=rs.map(i=>pow(g,i));
function dft(a){return rs.map(s=>a.reduce((c,v,t)=>c+v*W[mod(-s*t,N)],0)%P);}
function lab(t,flip){
  const b=t%2,x=t%3,y=t%5,z=t%7;
  if(z===0&&x<=1)return (b^x)^Number(flip);
  if(z===1&&y<=1)return 2+(b^y);
  return 4;
}
const a=rs.map(t=>lab(t,false)),b=rs.map(t=>lab(t,true));
const masks=c=>range(5).map(j=>c.map(x=>Number(x===j))),A=masks(a),B=masks(b);
ck(!orbit(a,b));
A.forEach((v,i)=>ck(orbit(v,B[i]),'monochromatic orbit mismatch'));
const af=A.map(dft),bf=B.map(dft);
function nu(s){return [s%2,s%3,s%5,s%7];}
for(let i=0;i<5;++i)for(let s=0;s<N;++s){
  const [bit,x,y]=nu(s),u=af[i][s],v=bf[i][s];
  ck(v===mod(bit&&i<2?-u:u,P));
  if(!u)continue;
  if(!bit) ck(!x||!y);
  else if(i<2)ck(x&&!y);
  else if(i<4)ck(!x&&y);
  else ck(false);
}
let moments=[0,0,0,0];
for(let i=0;i<5;++i){
  ck(af[i][0]===bf[i][0]);moments[1]++;
  for(let j=0;j<5;++j)for(let s=0;s<N;++s){
    const t=mod(-s,N);
    ck(af[i][s]*af[j][t]%P===bf[i][s]*bf[j][t]%P);moments[2]++;
    for(let k=0;k<5;++k)for(let u=0;u<N;++u){
      const v=mod(-s-u,N);
      ck(af[i][s]*af[j][u]*af[k][v]%P===bf[i][s]*bf[j][u]*bf[k][v]%P);
      moments[3]++;
    }
  }
}
function pat(a,offs,labels){return a.reduce((c,_,t)=>c+Number(offs.every((s,i)=>a[(t+s)%a.length]===labels[i])),0)}
const offs=[0,175,120,141],labs=[0,0,2,2];
const fourth=[pat(a,offs,labs),pat(b,offs,labs)];ck(eq(fourth,[1,0]));
const union=x=>x.map(i=>Number(i===0||i===2));
const fourthUnion=[pat(union(a),offs,[1,1,1,1]),pat(union(b),offs,[1,1,1,1])];
ck(eq(fourthUnion,[1,0]));
const gluingEdge=[period(A[0]),period(A[2]),gcd(period(A[0]),period(A[2]))];
ck(eq(gluingEdge,[42,70,14]));ck(eq(corr(A[0],A[2]),corr(B[0],B[2])));ck(!orbit(union(a),union(b)));
const shSupport=rs.filter(s=>af[0][s]&&af[2][s]);
ck(shSupport.some(s=>N/gcd(s,N)%7===0)&&shSupport.every(s=>N/gcd(s,N)%2!==0));
function prod(v){return v.reduce((a,b)=>a*b,1)}
function parity(x){let c=0;for(;x;x&=x-1)c^=1;return c}
function layers(k){
  const m=1<<k,w=range((k+1)*m).map(t=>{const x=t%m,i=Math.floor(t/m);return 2*i+parity(x&(i<k?1<<i:m-1));}),
     w1=w.map(i=>i<2?i^1:i);
  function tr(w,a,b){return w.map((_,t)=>w[(t%m^a)+m*mod(Math.floor(t/m)-b,k+1)]);}
  function orbitPr(L){
    let n=0;for(let a=0;a<m;++a)for(let b=0;b<=k;++b){
      const u=tr(w,a,b);
      if(u.every((l,j)=>L.every(c=>(l===c)===(w1[j]===c))))n++;
    } return n;
  }
  let checks=0;
  for(let bits=1;bits<1<<(2*k+2);++bits){
    const L=range(2*k+2).filter(i=>bits&(1<<i));if(L.length>k)continue;
    ck(orbitPr(L)>0);checks++;
  }
  ck(orbitPr(range(2*k+2))===0);
  const highs=range(k+1).map(i=>2*i);
  function moment(w){return w.reduce((z,_,t)=>z+Number(highs.every((lab,i)=>w[(t+m*i)%w.length]===lab)),0)}
  ck(moment(w)===1&&moment(w1)===0);
  return [k,w.length,checks];
}
const noncyclic=[2,3,4].map(layers);
console.log(JSON.stringify({pairFamilies,pairShiftTests,pairCompatible,primitive:g,moments,fourth,fourthUnion,gluingEdge,noncyclic,ms:Date.now()-start}));
