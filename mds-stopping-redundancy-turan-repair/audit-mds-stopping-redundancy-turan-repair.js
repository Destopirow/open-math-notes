'use strict';
const ck=(x,m)=>{if(!x)throw Error(m);};
const range=n=>Array.from({length:n},(_,i)=>i);
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const choose=(n,r)=>{if(r<0||r>n)return 0n; let b=1n;for(let i=1;i<=r;i++)b=b*BigInt(n-i+1)/BigInt(i);return b;};
function* sets(xs,k,i=0,out=[]){if(k===0){yield out;return;}for(let j=i;j<=xs.length-k;j++)yield* sets(xs,k-1,j+1,[...out,xs[j]]);}
const subsets=(xs)=>range(xs.length+1).flatMap(k=>[...sets(xs,k)]);
const has=(X,Y)=>X.every(x=>Y.includes(x));
const diff=(X,Y)=>X.filter(x=>!Y.includes(x));
function exactLocal(X,r){
 const all=[...sets(X,r)],U=[...sets(X,r+1)];
 const cov=U.map(E=>all.map((D,j)=>has(D,E)?j:-1).filter(j=>j>=0)),deg=cov.map(row=>row.length);
 const available=all.map(()=>true);
 for(let j=all.length-1;j>=0;j--){
   const used=range(U.length).filter(i=>cov[i].includes(j));
   if(used.every(i=>deg[i]>1)){available[j]=false;for(const i of used)deg[i]--;}
 }
 return all.filter((_,i)=>available[i]);
}
const mod=x=>(x%11+11)%11;
function evaluations(B,n){return range(n).map(x=>B.reduce((v,b)=>mod(v*(x-b)),1));}
function checkPatch(){
 let checked=0,padded=0,single=0,weighted=0;
 for(let n=4;n<=12;n++){
   const S=range(n),pcs=range(4).map(j=>S.filter(i=>i%4===j));
   for(let t=1;t<=n-1;t++){
     if(pcs.some(A=>n-A.length<t+1))continue;
     for(const A of pcs){
       const C=diff(S,A),m=A.length,N=C.length,local=[];
       let sd=0n;
       for(let l=1;l<=Math.min(t,m);l++){
         const h=t-l,D=exactLocal(A,l-1),U=exactLocal(C,N-h-1).map(Z=>diff(C,Z));
         local[l]={D,U,h};
         const mn=choose(m,l-1),mx=choose(m+1,l);
         ck(mn*BigInt(m+1)===mx*BigInt(l),'exact factor');
         sd+=mx*choose(N,t-l+1);
       }
       ck(sd<=choose(n+1,t+1),'Vandermonde truncation');
       for(const E of subsets(S).filter(E=>E.length&&E.length<=t)){
         const EA=E.filter(x=>A.includes(x)),EC=diff(E,A),l=EA.length;
         if(!l)continue;
         const {D,U,h}=local[l],d=D.find(Z=>has(Z,EA)),Y=[...EC,...diff(C,EC).reverse().slice(0,h-EC.length)];
         ck(Y.length===h&&has(EC,Y)&&has(Y,C),'external padding');
         const u=U.find(Z=>has(Y,Z)), B=[...d,...u];
         ck(new Set(B).size===t&&diff(E,B).length===1,'one omitted erasure');
         if(n<=11){const v=evaluations(B,n);ck(eq(range(n).filter(i=>!v[i]),B.slice().sort((a,b)=>a-b)),'exact GF11 zeros');ck(E.filter(i=>v[i]).length===1,'GF11 one nonzero');weighted++;}
         checked++;if(E.length===1)single++;if(h>EC.length)padded++;
       }
     }
   }
 }
 return {checked,padded,single,GF11:weighted};
}
function checkRepairCounts(){
 let count=0;
 for(let n=4;n<=12;n++)for(let t=Math.floor(n/2)+1;t<=n-3;t++){
   const X=range(n),all=[...sets(X,t)];
   for(let s=1;s<=t;s++)for(const E of sets(X,s)){
     const byOmitted=range(n).map(()=>0);let total=0;
     for(const B of all){const miss=diff(E,B);if(miss.length===1){total++;byOmitted[miss[0]]++;}}
     const k=choose(n-s,t-s+1);
     ck(total===s*Number(k)&&E.every(x=>byOmitted[x]===Number(k)),'number admissible');
     count++;
   }
 }
 let numericRational=0;
 for(let a=3;a<=100;a++)for(let j=0;j<=80;j++){
   const Q=choose(a+j,j+1);
   ck(Q===BigInt(a)*choose(a+j,j)/BigInt(j+1),'a ratio');
   ck(6n*Q>=BigInt(a*(j+3)*(j+2))&&(j+3)*(j+2)>=6*(j+1),'two lower bounds');numericRational++;
 }
 return {count,numericRational};
}
console.log(JSON.stringify({patch:checkPatch(),count:checkRepairCounts()}));
