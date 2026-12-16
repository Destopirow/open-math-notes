'use strict';
// Independent finite replay. Uses tiny admissible moduli rather than q≈n².
const ck=(x,m)=>{if(!x)throw Error(m);};
const mod=(a,q)=>((a%q)+q)%q;
function* choose(n,r,i=0,p=[]){if(!r){yield p;return;}for(let j=i;j<=n-r;j++)yield* choose(n,r-1,j+1,[...p,j]);}
const eq=(A,B)=>JSON.stringify(A)===JSON.stringify(B);
const cls=(xs,i)=>xs.filter((_,j)=>i!==j);
const sum=(e,t,q)=>e.reduce((s,x)=>mod(s+t[x],q),0);
function cmp(a,b,t,q){const d=sum(a,t,q)-sum(b,t,q);if(d)return d;for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0;}
function direct(e,t,q){const k=(e.length+1)>>1,L=e.slice(0,k),R=e.slice(-k),out=[L.slice(0,-1),R.slice(1)];
return [R.every((_,i)=>cmp(out[0],cls(R,i),t,q)<0),L.every((_,i)=>cmp(out[1],cls(L,i),t,q)<0)];}
function cover(B,r,t,q){
 if(r<=2)return B.slice(0,r);
 const k=(r+1)>>1,L=B.slice(0,k),R=B.slice(-k),C=[...L.map((_,i)=>[cls(L,i),B[i]]),...R.map((_,i)=>[cls(R,i),B[B.length-k+i]])];
 C.sort((a,b)=>cmp(a[0],b[0],t,q));return B.filter(j=>j!==C[0][1]);
}
function recCount(n,r,q,tag,pre=[],weights=Array(n).fill([1n,1n])){
 const k=(r+1)>>1,ans=[0n,0n];
 for(let side=0;side<2;side++)for(let U=0;U<q;U++)for(let V=0;V<q;V++){
   const memo=new Map();
   function cnt(i,j,u,v){
     if(j>r||n-i<r-j)return 0n;
     if(i===n)return BigInt(j===r&&u===U&&v===V);
     const key=(((i*(r+1)+j)*q+u)*q+v);
     if(memo.has(key))return memo.get(key);
     let result=0n;const [A,B]=weights[i],free=tag[i]===null;
     if(pre[i]!==1)result+=B*BigInt(free?q:1)*cnt(i+1,j,u,v);
     if(pre[i]!==0&&j<r){
       const fixed=side===0?j<k-1:j>=r-k+1, opp=side===0?j>=r-k:j<k;
       const z0=free?0:tag[i],z1=free?q:z0+1;
       for(let z=z0;z<z1;z++){
         const d=mod(V-z,q);
         if(opp&&(side===0?d<U:d<=U))continue;
         result+=A*cnt(i+1,j+1,fixed?mod(u+z,q):u,opp?mod(v+z,q):v);
       }
     }
     memo.set(key,result);return result;
   }
   ans[side]+=cnt(0,0,0,0);
 }
 return ans;
}
function brute(n,r,q,tag,pre,weights){
 const count=[0n,0n],t=[...tag];
 function go(j){
   if(j===n){
     for(const e of choose(n,r)){
       if(pre.some((v,i)=>+e.includes(i)!==v))continue;
       const f=direct(e,t,q);ck(!f.every(Boolean),'conditions disjoint');
       let w=1n;for(let i=0;i<n;i++)w*=weights[i][e.includes(i)?0:1];
       for(let side=0;side<2;side++)if(f[side])count[side]+=w;
     }return;
   }
   if(tag[j]!==null){go(j+1);return;}
   for(let z=0;z<q;z++){t[j]=z;go(j+1);}
 }
 go(0);return count;
}
const sum2=a=>a[0]+a[1];
function optimize(n,r,q){
 const t=Array(n).fill(null);
 let P=sum2(recCount(n,r,q,t)),den=BigInt(q)**BigInt(n);
 for(let i=0;i<n;i++){
   let min=null,tag=null;
   for(let z=0;z<q;z++){t[i]=z;const x=sum2(recCount(n,r,q,t));if(min===null||x<min){min=x;tag=z;}}
   ck(BigInt(q)*min<=P,'conditional average');
   t[i]=tag;P=min;den/=BigInt(q);
 }
 ck(den===1n,'fixed labels');return {t,P};
}
function unrank(n,r,q,t,a){
 const pre=[];
 for(let i=0;i<n;i++){
   const m=sum2(recCount(n,r,q,t,[...pre,0]));
   if(a>=m){pre.push(1);a-=m;}else pre.push(0);
 }
 ck(a===0n,'address residual');return pre.flatMap((v,i)=>v?[i]:[]);
}
function rank(n,r,q,t,e){
 const pre=[];let a=0n;
 for(let i=0;i<n;i++){
   const b=e.includes(i)?1:0;
   if(b)a+=sum2(recCount(n,r,q,t,[...pre,0]));
   pre.push(b);
 }
 return a;
}
const cases=[[8,5,5],[9,6,5],[9,7,4],[9,8,4]],out=[];
for(const[n,r,q]of cases){
 const tag=Array.from({length:n},(_,i)=>i%3===1?null:mod(i*i+i+1,q));
 let comparisons=0;
 for(const weighted of [false,true]){
   const weights=Array.from({length:n},(_,i)=>weighted?[BigInt((i+3)%6),BigInt(i%3+1)]:[1n,1n]);
   for(const pre of [[],[0],[1],[1,0],[0,1,1]]){
     const ref=brute(n,r,q,tag,pre,weights),num=recCount(n,r,q,tag,pre,weights);
     ck(eq(ref.map(String),num.map(String)),'prefix, weighted and conditional count');comparisons++;
   }
 }
 const {t,P}=optimize(n,r,q);
 const G=[...choose(n,r)].filter(e=>direct(e,t,q).some(Boolean)).reverse();
 ck(BigInt(G.length)===P,'derandomized count');
 for(let i=0;i<G.length;i++){ck(eq(unrank(n,r,q,t,BigInt(i)),G[i]),'unrank');ck(rank(n,r,q,t,G[i])===BigInt(i),'rank');}
 let scopes=0;
 for(const B of choose(n,r+1)){
   const e=cover(B,r,t,q),target=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i)),center=Array.from({length:n},(_,i)=>i).filter(i=>!e.includes(i));
   ck(eq(e,unrank(n,r,q,t,rank(n,r,q,t,e))),'decoder returns valid address');
   ck(center.length===target.length+1&&target.every(i=>center.includes(i)),'one-direction central cover');
   scopes++;
 }
 out.push({n,r,q,size:G.length,comparisons,scopes});
}
console.log(JSON.stringify(out));
