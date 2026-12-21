"use strict";
const F=[1,1,2,6,24,120,720,5040,40320,362880];
const N=1024, full=N-1, K=Array(N).fill(0);
for(let m=1;m<N;m++)K[m]=1+K[m&(m-1)];
const mid=[];for(let m=1;m<N;m++){let k=K[m];if(k>=2&&k<=5&&!(m>>k&1))mid.push(m);}
const all=[];let A=Array(10).fill(0);
function gen(i,n){if(i===10){if(n===9||n===1)return;
 let seen=0;for(let d=0;d<10;d++)if(d!==1)seen|=1<<A[d];if(K[seen]<3)return;
 let Y=new Uint8Array(N);for(let m=1;m<N;m++){let b=m&-m;Y[m]=Y[m^b]+A[31-Math.clz32(b)];}
 all.push({A:[...A],Y});return;}
 for(let a=0;a<=n;a++){A[i]=a;gen(i+1,n-a);}
}gen(0,9);
const co=[];
for(let n=5;n<=8;n++){
 const target=Math.min(n,8-n);
 for(let c=0;c<243;c++){
  let h=c,I=0,B=0;for(let j=1;j<=5;j++){let x=h%3;h=(h-x)/3;if(x)I|=1<<j;if(x===2)B|=1<<j;}
  let ni=n-K[I],nb=target-K[B];if(nb<0||ni<nb||ni>5)continue;
  const g=[0,6,7,8,9];for(let j=0;j<ni;j++){I|=1<<g[j];if(j<nb)B|=1<<g[j];}
  co.push({n,I,B});
 }
}
const memo=new Map;
function qmax(I,B,r){
 const key=I+' '+B+' '+r;if(memo.has(key))return memo.get(key);
 const elig=(r?I:full^I)&~2;
 const U=[];
 for(const m of mid){let k=K[m],j=K[m&I];if(r?(!j||(j>1&&(m&B))):j)continue;U.push([m,4*F[k]*F[9-k]/F[j]]);}
 // Direct S or relaxed G/L/R: at most two short labels including empty if eligible; R at most one.
 let best=r?887040:4435200, via=null, trials=0;
 for(const {A,Y} of all){
  let ls=0;for(let b=elig;b;b&=b-1)ls|=1<<A[31-Math.clz32(b&-b)];
  const up=(K[ls]-(r?0:ls&1))*443520+(r?0:3991680);if(up<=best)continue;
  trials++;
  const credit=new Int32Array(10);for(let b=ls;b;b&=b-1)credit[31-Math.clz32(b&-b)]=443520;
  if(!r)credit[0]=3991680;
  let v=up;for(const [m,w] of U){const j=Y[m],debit=Math.min(credit[j],w);credit[j]-=debit;v-=debit;if(v<=best)break;}
  if(v>best){best=v;via=A;}
 }
 let z={best,via,trials};memo.set(key,z);return z;
}
const out=[];
for(const {n,I,B} of co){const L0=qmax(I,0,0),L1=qmax(I,B,1);out.push({n,I,B,L0,L1,gamma:L0.best+L1.best});}
let Max={};for(const o of out)if(!Max[o.n]||o.gamma>Max[o.n].gamma)Max[o.n]=o;
console.log(JSON.stringify({scanned:all.length,co:co.length,Max,top:out.sort((a,b)=>b.gamma-a.gamma).slice(0,8)}));