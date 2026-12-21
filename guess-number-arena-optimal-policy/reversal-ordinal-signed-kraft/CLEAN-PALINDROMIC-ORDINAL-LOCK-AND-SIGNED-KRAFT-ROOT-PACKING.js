
const fact=k=>k<2?1:k*fact(k-1);
const choose=(n,k)=>k<0||k>n?0:fact(n)/fact(k)/fact(n-k);
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
const D=[0,0,2,3,7,7,7,7,7,7];
function F(k,N){
 const p=Math.min(N,D[k]**7);
 let h=0,u=1;while(u<p){u*=D[k];h++;}
 return (8-h)*p+Math.floor((u-p)/(D[k]-1));
}
function directCost(q,n,a,k){
 const hist=Array.from({length:1<<n},()=>new Map());
 const dictionary=Array.from({length:Math.min(q.length,n)+1},()=>new Map());
 for(let l=2;l<dictionary.length;l++)for(let j=0;j+l<=q.length;j++){
  const t=q.slice(j,j+l);if(new Set(t).size!==l)continue;
  dictionary[l].set(t,(dictionary[l].get(t)||0)+1);}
 function go(w,M,z){
 if(w.length===k){let R=0;
 if(a==='R'){
  for(let l=2;l<dictionary.length;l++)if(dictionary[l].size)for(let j=0;j+l<=k;j++)R+=(dictionary[l].get(w.slice(j,j+l))||0)*16**(l-2);
 } else {
  let bits=0;const mm=Array(n).fill(0);for(let i=0;i<k;i++)if(w[i]!=='-')mm[+w[i]]|=1<<i;
  for(const x of q){const u=bits|mm[+x];bits=u&~(u-((bits<<1)|1));} R=pop(bits);
 }
 hist[M].set(R,(hist[M].get(R)||0)+1);return;}
 if(z<10-n)go(w+'-',M,z+1);
 for(let i=0;i<n;i++)if(!(M>>i&1))go(w+i,M|1<<i,z);}
 go('',0,0);
 const vals=Array.from({length:n+1},(_,excluded)=>{
 let upper=0;for(let M=0;M<hist.length;M++)if(excluded===n||!(M>>excluded&1)){
 const j=k-pop(M),multiplicity=choose(10-n-Number(excluded===n),j);
 if(multiplicity)for(const size of hist[M].values()){
 const t=size*fact(j);if(t%2)throw Error('reversal');
 upper+=multiplicity*F(k,t/2)*fact(9-k);
 }}return upper;});
 return vals;
}
function assign(V,n){
 let T=new Map([[0,{s:0,ls:[]}]]);
 for(let k=0;k<=9;k++){
 const next=new Map();for(const [mask,o] of T){
  for(let j=0;j<=n;j++)if(j===n||!(mask>>j&1)){
  const nm=mask|(j===n?0:1<<j),s=o.s+(V[k]?.[j]??0);
  if(s>(next.get(nm)?.s??-1))next.set(nm,{s,ls:[...o.ls,j]});
 }}
 T=next;}
 return T.get((1<<n)-1);
}
const best={};
for(const a of ['R','L'])for(let m=1;m<=9;m++){
 const aHalf=Math.ceil(m/2);function go(w,n){if(w.length===aHalf){
  const q=w+[...w.slice(0,Math.floor(m/2))].reverse().join(''),V=Array.from({length:10},(_,k)=>k<2?null:directCost(q,n,a,k));
  const {s,ls}=assign(V,n),raw=6531840+s;
  if(raw>(best[a]?.raw??0))best[a]={raw,q,literal:[...q].map(x=>ls.indexOf(+x)).join(''),parts:V.map((v,k)=>v?.[ls[k]])};
  return;
 } for(let i=0;i<=n;i++)go(w+i,Math.max(n,i+1));}
 go('',0);
}
best.Y={raw:6531840+Array.from({length:8},(_,i)=>i+2).reduce((u,k)=>u+362880/fact(k)*F(k,fact(k)/2),0)};
console.log(JSON.stringify(best));