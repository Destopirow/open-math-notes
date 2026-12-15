"use strict";
const N=8, Z=()=>Array(N+1).fill(0n), mat=()=>Array.from({length:N+1},Z);
const P=Z(), A=Z(), F=Z(), M=Z(); F[0]=M[0]=1n;F[1]=A[1]=1n;
const up=mat(),down=mat(),end=mat();end[1][1]=1n;
for(let n=2;n<=N;n++){
 for(let i=1;i<n;i++)P[n]+=A[i]*F[n-i];
 F[n]=2n*P[n];A[n]=P[n];
 for(let l=1;l<n;l++){
  for(let r=1;r<=l;r++)up[n][r]+=end[l][r]*F[n-l];
  for(let r=1;r<=l;r++)for(let s=1;s<=n-l;s++){
   const a=up[l][r]+BigInt(l===1&&r===1), b=up[n-l][s]+down[n-l][s]+BigInt(n-l===1&&s===1);
   down[n][r+s]+=a*b;
  }
 }
 end[n]=down[n].slice();
}
for(let n=1;n<=N;n++)for(let i=1;i<=n;i++)M[n]+=A[i]*M[n-i];
const h3=mat(),h6=mat(), a3=mat();
for(let r=1;r<=N;r++){
 let v=Z();v[r]=1n;
 // v = x^r(1-P)^(-r-1)
 for(let q=0;q<=r;q++)for(let j=1;j<=N;j++)for(let k=1;k<=j;k++)v[j]+=P[k]*v[j-k];
 for(let n=r;n<=N;n++)a3[n][r]=v[n];
}
const B3=Array.from({length:N+1},()=>new Map()), B6=Array.from({length:N+1},()=>new Map());
const inc=(m,k,v)=>m.set(k,(m.get(k)??0n)+v);
for(let n=0;n<=N;n++){
 B3[n].set(0,F[n]);B6[n].set(0,F[n]);
 for(let i=1;i<n;i++)for(let j=1;i+j<=n;j++)for(let r=1;r<=i;r++)for(let s=1;s<=j;s++){
  if(i+j===n){const w=a3[i][r]*a3[j][s];if(w){inc(B3[n],r*s,w);inc(B3[n],0,-w);}}
  const w=end[i][r]*end[j][s]*M[n-i-j];if(w){inc(B6[n],r*s,w);inc(B6[n],0,-w);}
 }
}
function sep(p){for(let a=0;a<p.length;a++)for(let b=a+1;b<p.length;b++)for(let c=b+1;c<p.length;c++)for(let d=c+1;d<p.length;d++)
 if(p[c]<p[a]&&p[a]<p[d]&&p[d]<p[b]||p[b]<p[d]&&p[d]<p[a]&&p[a]<p[c])return false;
 return true;}
function occ(p){let six=0,three=0,four=0,seven=0;
 for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]<p[j]){
  let corner=false,mid=false,side=false;
  for(let k=0;k<p.length;k++){
   if((k<i||k>j)&&(p[k]<p[i]||p[k]>p[j]))corner=true;
   if(i<k&&k<j&&p[i]<p[k]&&p[k]<p[j])mid=true;
   if((k<i||k>j)&&(p[i]<p[k]&&p[k]<p[j])||(i<k&&k<j)&&(p[k]<p[i]||p[k]>p[j]))side=true;
  }
  if(!corner){six++;if(!mid)three++;}if(!side)four++;if(!mid)seven++;
 }
 return [three,six,four,seven];
}
function permutations(n,f,p=[],m=0){if(p.length===n){f(p);return;}for(let i=0;i<n;i++)if(!(m&(1<<i)))permutations(n,f,[...p,i],m|(1<<i));}
const eq=(a,b)=>[...new Set([...a.keys(),...b.keys()])].every(t=>(a.get(t)??0n)===(b.get(t)??0n));
const states=()=>Array.from({length:N+1},()=>new Map()), plus=states(), minus=states(), leaf=states(), p4=states(),m4=states(),l4=states();
leaf[1].set("1,1,0",1n);l4[1].set("1,0",1n);
for(let n=2;n<=N;n++)for(let i=1;i<n;i++)for(const direct of [true,false]){
 for(const L of [leaf,direct?minus:plus])for(const R of [leaf,plus,minus]){
  for(const [a,wa] of L[i])for(const [b,wb] of R[n-i]){
   const [l1,r1,c1]=a.split(",").map(Number),[l2,r2,c2]=b.split(",").map(Number);
   const k=direct?[l1,r2,c1+c2+r1*l2]:[l1+l2,r1+r2,c1+c2];
   inc((direct?plus:minus)[n],k.join(","),wa*wb);
  }
 }
 for(const L of [l4,direct?m4:p4])for(const R of [l4,p4,m4]){
  for(const [a,wa] of L[i])for(const [b,wb] of R[n-i]){
   const [la,ca]=a.split(",").map(Number),[lb,cb]=b.split(",").map(Number);
   const u=L===l4?1:0,v=R===p4?lb:R===l4?1:0;
   inc((direct?p4:m4)[n],(direct?[u+v,ca+cb+u*v]:[0,ca+cb]).join(","),wa*wb);
  }
 }
}
const B7=states(),B4=states();B7[0].set(0,1n);B4[0].set(0,1n);
for(let n=1;n<=N;n++){
 for(const X of [leaf,plus,minus])for(const [k,w] of X[n])inc(B7[n],Number(k.split(",")[2]),w);
 for(const X of [l4,p4,m4])for(const [k,w] of X[n])inc(B4[n],Number(k.split(",")[1]),w);
}
let tested=0;
for(let n=0;n<=N;n++){let b3=new Map(),b6=new Map(),b4=new Map(),b7=new Map();permutations(n,p=>{if(!sep(p))return;tested++;const [a,b,c,d]=occ(p);inc(b3,a,1n);inc(b6,b,1n);inc(b4,c,1n);inc(b7,d,1n);});if(!eq(B3[n],b3)||!eq(B6[n],b6)||!eq(B4[n],b4)||!eq(B7[n],b7))throw Error(JSON.stringify({n,s3:eq(B3[n],b3),s6:eq(B6[n],b6),s4:eq(B4[n],b4),s7:eq(B7[n],b7)}));}
const show=m=>[...m.entries()].sort((a,b)=>a[0]-b[0]).map(([a,b])=>[a,String(b)]);
console.log(JSON.stringify({tested,N,S3:show(B3[N]),S6:show(B6[N]),S4:show(B4[N]),S7:show(B7[N])}));
