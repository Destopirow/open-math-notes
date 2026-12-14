"use strict";
const fail=(ok,msg)=>{if(!ok) throw new Error(msg)};
const bits=n=>{let c=0;while(n){++c;n&=n-1}return c};
const V=[0,1,2,3,4,5], ALL=63;
const mask=q=>q.reduce((s,i)=>s|(1<<i),0);
function choose(L,k,i=0,w=[]){
  if(!k)return [w];
  let out=[];
  for(let j=i;j<=L.length-k;j++)out.push(...choose(L,k-1,j+1,[...w,L[j]]));
  return out;
}
const E=choose(V,2).map(mask), T=choose(V,3).map(mask);
function labels(B,k){
  const out=[],x=[0];
  function step(j){
    if(j===0){out.push([...x].reverse());return}
    for(let v=0;v<=k;v++){
      let ok=true;
      for(let l=j;l<B.length;l++)if(bits(B[j-1]&B[l])===k-1){
        const y=x[B.length-1-l];if(v<y||v>y+1){ok=false;break}
      }
      if(ok){x.push(v);step(j-1);x.pop()}
    }
  }
  step(B.length-1);return out;
}
const EP=labels(E,2), TP=labels(T,3);
fail(EP.length===48&&TP.length===130,"label patterns");
const flip=S=>mask(V.filter(i=>S&(1<<i)).map(i=>5-i));
function rounding(eta,D,S){
  // midpoint expressed as a doubled integer. Prefer the value closer to D/2.
  const m2=D+eta, lo=Math.floor(m2/2), hi=Math.ceil(m2/2);
  const d1=Math.abs(2*lo-D),d2=Math.abs(2*hi-D);
  return d1<d2?lo:d1>d2?hi:(S&1)?hi:lo;
}
let roundChecks=0;
const triples=[new Map(),new Map()];
for(const p of TP){
  for(let D=0;D<=9;D++){
    const e=D%2,r=D>>1;
    const q=T.map((S,i)=>rounding(p[i]-p[T.indexOf(ALL^S)],D,S));
    for(let b=0;b<=D;b++)if(T.every((S,i)=>2*b+p[i]+p[T.indexOf(ALL^S)]<=D)){
      for(let i=0;i<T.length;i++){
        fail(b+p[i]<=q[i]&&q[i]<=D-b-p[T.indexOf(ALL^T[i])],"rounding");
        fail(q[i]+q[T.indexOf(ALL^T[i])]===D,"complement");
        ++roundChecks;
      }
    }
    const u=q.map(v=>v-r),v=T.map(S=>e-u[T.indexOf(flip(S))]);
    triples[e].set(u.join(","),u);triples[e].set(v.join(","),v);
  }
}
fail(triples.every(q=>q.size===7),"rounded profiles");
function gamma(e,k,p,q,a,b){
  const h=Array(64).fill(Infinity);
  for(const i of V){h[1<<i]=a+Number(i<k);h[ALL^(1<<i)]=e-h[1<<i]}
  for(let j=0;j<E.length;j++){h[E[j]]=b+p[j];h[ALL^E[j]]=e-h[E[j]]}
  for(let j=0;j<T.length;j++)h[T[j]]=q[j];
  return h;
}
function chooseN(n,k){
  if(n<k)return 0;
  let p=1;for(let i=1;i<=k;i++)p=p*(n-i+1)/i;return p;
}
function target(r,e){
  let z=0;
  for(let p=0;p<=5;p++)for(let n=0;n<=5-p;n++)
    z+=chooseN(5,p)*chooseN(5-p,n)*chooseN(r,p)*chooseN(r+e,n);
  return z;
}
function literal(r,h){
  const max=r+Math.max(...h.slice(1,63)), core=r+Math.min(...h.slice(1,63));
  const x=Array(6).fill(0), totals=new Int16Array(64);
  let real=0,relax=0;
  function enumerate(i,p,n,P,N){
    if(i===5){
      const t=Math.max(p,n),y=n-p;jth(y);
      function jth(y){
        x[5]=y;if(y>0)P|=32;else if(y<0)N|=32;
        let f=true,g=true;
        for(let S=1;S<64;S++){
          let z=S&-S;totals[S]=totals[S-z]+x[31-Math.clz32(z)];
          if(S!==63&&totals[S]>r+h[S]){f=false;if(bits((S^P)&(P|N))<=1)g=false;}
        }
        if(t<=core)fail(f,"core ball");
        real+=Number(f);relax+=Number(g);
      }
      return;
    }
    for(let y=n-max;y<=max-p;y++){
      x[i]=y;
      if(y>0)enumerate(i+1,p+y,n,P|(1<<i),N);
      else if(y<0)enumerate(i+1,p,n-y,P,N|(1<<i));
      else enumerate(i+1,p,n,P,N);
    }
  }
  enumerate(0,0,0,0,0);return [real,relax];
}
function shell(r,h){
  const m=Math.min(...h.slice(1,63));let out=target(r+m,0);
  for(let k=0;k<729;k++){
    let P=0,N=0;
    for(let j=0,t=k;j<6;j++,t=t/3|0){
      if(t%3===1)P|=1<<j;else if(t%3===2)N|=1<<j;
    }
    if(!P||!N)continue;
    let Z=ALL^(P|N), p=bits(P), n=bits(N);
    const H=S=>{
      let v=Infinity;
      for(let z=Z;;z=(z-1)&Z){v=Math.min(v,h[S|z]);if(!z)break}
      return v;
    };
    for(let l=m+1;l<=H(P);l++){
      let a=0,b=0;
      for(let j=0;j<6;j++)if((1<<j)&P)a+=p===1?1:Math.max(1,l-H(P^(1<<j)));
                    else if((1<<j)&N)b+=n===1?1:Math.max(1,l-H(P^(1<<j)));
      out+=chooseN(r+l-a+p-1,p-1)*chooseN(r+l-b+n-1,n-1);
    }
  }
  return out;
}
let samples=0, strictRelax=0, canonical=0;
for(let e=0;e<=1;e++){
 const centers=e?[S=>+(!!(S&1)),S=>+(!(S&32))]:[S=>0];
 for(const fn of centers)for(let r=0;r<=3;r++){
  const h=Array.from({length:64},(_,S)=>S===0||S===63?Infinity:fn(S));
  const [a,b]=literal(r,h);
  fail(a===target(r,e)&&b===shell(r,h),"canonical literal");
  canonical++;
 }
 for(const [j,q] of [...triples[e].values()].entries())
 for(let k=0;k<=5;k++){
   const r=2, p=EP[(7*j+5*k)%EP.length],h=gamma(e,k,p,q,j%3-1,k%3-1);
   if(h.slice(1,63).some(v=>r+v<0||r+v>2*r+e))continue;
   const [a,b]=literal(r,h);
   fail(a<=target(r,e)&&a<=b&&b===shell(r,h),"independent shell");
   samples++;strictRelax+=Number(a<b);
 }
}
console.log({roundChecks,canonical,samples,strictRelax});

