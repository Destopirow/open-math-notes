/* Independent rank-gap replay. Exact integer tests plus analytic Basel bracket.
  node audit-rank-gap-independent.js */
"use strict";
const ok=(b,m)=>{if(!b)throw Error(m)};
const range=n=>Array.from({length:n},(_,i)=>i);
const mod=(a,m)=>(a%m+m)%m;
const sum=A=>A.reduce((s,x)=>s+x,0n);
const pow=(p,e)=>BigInt(p)**BigInt(e);
function combos(n,m){
  const ans=[];function go(x){if(x.length==n){ans.push(x);return}for(let a=0;a<m;a++)go([...x,a])}
  go([]);return ans;
}
function weight(a,k,b,q) {return a==k?1n:pow(q,b*(k-a))-pow(q,b*(k-a-1));}
function independentKernels() {
  const cases=[
    {tag:"tri",q:2,A:[[1,1,0],[0,1,1],[1,0,1]],bet:[1,2,1],maxK:4},
    {tag:"tri",q:3,A:[[1,1,0],[0,1,1],[1,0,1]],bet:[2,1,1],maxK:3},
    {tag:"one",q:2,A:[[4]],bet:[2],maxK:7},
    {tag:"two",q:2,A:[[1,0],[1,8]],bet:[1,2],maxK:5},
  ];
  const out=[];
  for(const {tag,q,A,bet,maxK} of cases) {
    const m=A.length,n=A[0].length;let vectors=0,valuations=0;
    for(let k=0;k<=maxK;k++){
      const Q=q**k,X=combos(n,Q),P=combos(m,k+1),H1=new Map(),H2=new Map();vectors+=X.length;
      for(const v of P){
        const div=v.map(s=>q**(k-s)),choices=[];
        for(const x of X)if(A.every((row,i)=>mod(row.reduce((w,c,j)=>w+c*x[j],0),div[i])==0))choices.push(x);
        const eps=tag=="tri"?(q==2&&Math.max(...v)<k?1:0):0;
        const want=tag=="tri"?v.reduce((a,b)=>a+b,eps):tag=="one"?Math.min(k,v[0]+2):
            Math.min(k+Math.min(...v),v[0]+v[1]+3);
        ok(choices.length==q**want,"full finite kernel differs");
        const w=v.reduce((s,a,i)=>s*weight(a,k,bet[i],q),1n),j=Math.round(Math.log(choices.length)/Math.log(q));
        H1.set(want,(H1.get(want)||0n)+w);H2.set(j,(H2.get(j)||0n)+w);valuations++;
      }
      ok([...H1].every(([j,x])=>x==H2.get(j))&&sum([...H1.values()])==pow(q,k*bet.reduce((a,b)=>a+b,0)),
         "heterogeneous rate normalization");
    }
    out.push({tag,q,vectors,valuations});
  }
  return out;
}
function tailTests(){
 let results=[];
 for(const k of [12,24,48,72]){
  const L=3*k/2,w=range(k+1).map(a=>weight(a,k,1,2));let C=0n,I=0n,V=0n;
  for(let a=0;a<=k;a++)for(let b=0;b<=k;b++){
   if(a+b>=k)V+=w[a]*weight(b,k,2,2);
   for(let c=0;c<=k;c++){
    const m=Math.min(a,b,c),middle=a+b+c-m-Math.max(a,b,c),p=w[a]*w[b]*w[c];
    if(2*m+middle>=L)C+=p;
    if(a+b+c>=L)I+=p;
   }
  }
  const exactDen=pow(2,3*k),normDen=pow(2,L),nC=Number(C)/Number(normDen),nI=Number(I)/Number(normDen)/(k*k);
  ok(C<=I&&I<exactDen&&C>0n,"shared/independent exact tails order");
  ok(2n*V==3n*pow(2,2*k)-pow(2,k),"interior hull vertex exact result");
  results.push([k,nC,nI,Number(V)/Number(pow(2,2*k))]);
 }
 for(let k=1;k<=15;k++){
  const a=range(k+1).find(v=>3*v>=2*k);
  ok(a==Math.ceil(2*k/3),"rational lower-tail rounding");
 }
 return results;
}
function basel(){
 const N=12000;let s=0; for(let j=1;j<=N;j++)s+=1/(j*j);
 const pi2lower=1.5*(s+1/(N+1)),pi2upper=1.5*(s+1/N);
 ok(pi2lower<Math.PI*Math.PI/4&&Math.PI*Math.PI/4<pi2upper,"Basel bracketing");
 return [pi2lower,pi2upper];
}
console.log(JSON.stringify({kernels:independentKernels(),tails:tailTests(),cycleCoefficientInterval:basel()}));