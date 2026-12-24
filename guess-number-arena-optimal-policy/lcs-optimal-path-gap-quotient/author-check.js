// Author checker; no contestant/evaluator material. Independent implementation recommended.
// Enumerate physical common-support prefix/suffix increment patterns and exact maximum-mask counts.
const f=[1,1,2,6,24,120,720,5040,40320,362880], choose=(r)=>f[8]/f[r]/f[8-r];
let by=[],rows=[];
for(let n=0;n<=8;n++){
 let bins=Array.from({length:n+1},()=>new Set()),patterns=0;
 function rec(a){
  if(a.length<n){for(let x of [-1,0,1])rec(a.concat(x));return;}
  let u=a.indexOf(1),d=a.lastIndexOf(-1);
  if(a.some((x,i)=>x===0&&!(u>=0&&i>u)&&!(d>=0&&i<d)))return;
  patterns++;
  let s=a.filter(x=>x===-1).length,L=s,row=1;
  for(let j=0;j<n;j++){s+=a[j];if(s>L){L=s;row=0;}if(s===L)row|=1<<(j+1);}
  bins[L].add(row);
 }
 rec([]);
 let perms=Array(n+1).fill(0),direct=Array.from({length:n+1},()=>new Set());
 function dp(w){let d=Array(w.length).fill(1),v=0;for(let i=0;i<w.length;i++){for(let j=0;j<i;j++)if(w[j]<w[i])d[i]=Math.max(d[i],d[j]+1);v=Math.max(v,d[i]);}return v;}
 function gen(w,m){
  if(w.length<n){for(let x=0;x<n;x++)if(!(m>>x&1))gen(w.concat(x),m|1<<x);return;}
  let l=dp(w);perms[l]++;
  for(let p=0;p<=n;p++){
   let z=0;for(let j=0;j<=n;j++)if(dp(w.slice(0,p).filter(x=>x<j))+dp(w.slice(p).filter(x=>x>=j))===l)z|=1<<j;
   direct[l].add(z);
  }
 }
 gen([],0);
 let counts=bins.map(s=>s.size);
 for(let l=0;l<=n;l++){if(bins[l].size!==direct[l].size||[...bins[l]].some(x=>!direct[l].has(x)))throw Error('mask mismatch');if(!perms[l])continue;
 let m0=choose(n)*f[9-n],m1=choose(n)*f[8-n];
 if(!by[l])by[l]={ell:l,raw:0,gift:0,positiveBank:0};
 by[l].raw+=m0*perms[l]+m1*perms[l]*(n+1);
 by[l].gift+=9*(m0+m1*counts[l]);by[l].positiveBank+=m0+m1*counts[l];
 }
 rows.push({n,patterns,counts,perms});
}
let total=by.reduce((s,x)=>s+x.gift,0);
console.log(JSON.stringify({rows,by,total,gap:15442046-total}));
