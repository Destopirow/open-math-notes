const MHI=9,MAXN=3;

function shortSolve(n,e,b,M){
 const key=[n,e,b,M].join(':');if(memo.has(key))return memo.get(key);
 if(b<=0||n+e<=1)return b>0?(e?9:n)*b:0;
 const mass=n+9*e;
 let high=Math.max(0,(b+1)*(e?9:1)-mass);
 for(let z=0;z<=n;z++){
  function go(a,left,last,minWidth){if(!left){
   if(a.length+Number(z+e>0)<2)return;
   for(let m=Math.max(1,minWidth);m<=9;m++){
    const c=1+(M>>m&1),B=b-c,MM=M|1<<m;
    if(B<0)continue;
    let v=shortSolve(z,e,B,MM);for(const j of a)v+=shortSolve(j,0,B,MM);high=Math.max(high,v);
   }return;}
   for(let j=1;j<=Math.min(last,left);j++)if(minWidth+j*(a.length+1)<=9)go([...a,j],left-j,j,minWidth+j*(a.length+1));}
  go([],n-z,n-z,0);
 }
 memo.set(key,high);return high;
}
const memo=new Map();

const fact=k=>k<2?1:k*fact(k-1);
const choose=(n,k)=>k<0||k>n?0:fact(n)/fact(k)/fact(n-k);
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
const D=[0,0,2,3,7,7,7,7,7,7];
function F(k,N,S,B=8,A=1){
 const d=D[k],p=Math.min(N+S,Math.max(A*d**(B-1),Math.min(S,A*d**B)));
 if(!p)return 0;
 let h=0,u=A;while(u<p){u*=d;h++;}
 return (B-h)*p+(h?Math.floor((u-p)/(d-1)):0)+Math.min(p,S);
}
function profile(q,n,cs,k){
const dict=qdict(q,n);
 const H=Array.from({length:cs.length},()=>Array.from({length:1<<n},()=>new Map()));
 const len=q.length;
 function go(w,M,z){
 if(w.length===k){
 let x=0,y=0;
 for(let l=2;l<dict.length;l++)if(dict[l].size)for(let i=0;i+l<=k;i++){
  const t=w.slice(i,i+l);x+=(dict[l].get(t)??0)*16**(l-2);y+=(dict[l].get([...t].reverse().join(''))??0)*16**(l-2);}
 for(let j=0;j<cs.length;j++){
  const m=H[j][M],v=m.get(x);
  if(v){v[0]++;if(x===y)v[1]++;}else m.set(x,[1,Number(x===y)]);
 }return;}
 if(z<10-n)go(w+'-',M,z+1);
 for(let i=0;i<n;i++)if(!(M>>i&1))go(w+i,M|1<<i,z);
 }
 go('',0,0);
 return H.map(hist=>Array.from({length:4},(_,mode)=>Array.from({length:n+1},(_,excluded)=>{
 let upper=0;for(let M=0;M<hist.length;M++)if(excluded===n||!(M>>excluded&1)){
 const j=k-pop(M),multiplicity=choose(10-n-Number(excluded===n),j);
 if(multiplicity)for(const [label,[size,same]] of hist[M]){
 const t=same*fact(j),S=(size-same)*fact(j);if(t%2)throw Error('reversal');
 if(label===0&&mode===3)continue;
 const f=label||mode===2?F(k,t/2,S):F(k,t/2,S,7,mode===0?1:k===2?1:k<=4?2:3);
 upper+=multiplicity*f*fact(9-k);
 }}return upper;})));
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
function qdict(q,n){const a=Array.from({length:Math.min(q.length,n)+1},()=>new Map());for(let l=2;l<a.length;l++)for(let j=0;j+l<=q.length;j++){const t=q.slice(j,j+l);if(new Set(t).size===l)a[l].set(t,(a[l].get(t)||0)+1);}return a;}
for(let m=1;m<=MHI;m++){
 const cs=[0],seen=new Set();
 function go(w,n){if(w.length===m){
 const d=qdict(w,n).map(x=>JSON.stringify([...x].sort())).join('|');if(seen.has(d))return;seen.add(d);
 const V=Array.from({length:10},(_,k)=>k<2?null:profile(w,n,cs,k));
 for(let mode=0;mode<4;mode++){
  const M=1<<m, v=V.map(z=>z?.[0][mode]),{s,ls}=assign(v,n);
  let u=mode===0?shortSolve(9,1,9,M):mode===2?shortSolve(9,1,8,M):mode===3?72:0;
  if(mode===1)for(let h=0;h<=5;h++)u=Math.max(u,shortSolve(9-h,1,8,M)+shortSolve(h,0,8,M));
  const raw=u*40320+s;
  best[m]??={};
  if(raw>(best[m][mode]?.raw??0))best[m][mode]={raw,q:w,literal:[...w].map(x=>ls.indexOf(+x)).join(''),short:u*40320,parts:v.map((part,k)=>part?.[ls[k]])};
 }return;
 }for(let i=0;i<=Math.min(n,MAXN-1);i++)go(w+i,Math.max(n,i+1));}
 go('',0);
}
console.log(JSON.stringify(best));