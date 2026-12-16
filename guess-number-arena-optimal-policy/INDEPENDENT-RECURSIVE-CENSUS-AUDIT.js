
const text=console.log;
const fac=Array.from({length:11},(_,n)=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r});
const choose=(n,i)=>i<0||i>n?0:fac[n]/fac[n-i]/fac[i];
const count=k=>fac[9]/fac[9-k], weight=k=>fac[9-k], scale=1000000n, bi=BigInt;
function multisets(m,n,lo=0){if(!n)return m?[]:[[]];let ans=[];for(let j=lo;j*n<=m;j++)for(let q of multisets(m-j,n-1,j))ans.push([j,...q]);return ans}
const pc=Array.from({length:1024},(_,i)=>i.toString(2).split('1').length-1);
function subset(p){const a=Array.from({length:10},()=>Array(10).fill(0));
let z=Array(512).fill(0);for(let t=0;t<512;t++){if(t){let j=t&-t;z[t]=z[t-j]+p[31-Math.clz32(j)];}a[pc[t]][z[t]]++;} return a;}
const rLab=Array.from({length:10},()=>Array(10)),fan=Array.from({length:11},()=>Array(10).fill(0));
for(let m=1;m<=9;m++){
 const y=Array(10).fill(0);
 for(let f=0;f<=m;f++)for(let p of multisets(f,9)){
 const z=subset(p);for(let k=0;k<=9;k++)y[k]=Math.max(y[k],z[k].filter(Boolean).length);}
 for(let k=0;k<=9;k++){
  const sig=new Map;
  for(let bits=0;bits<2**(m-1);bits++){
   let c=Array(m).fill(0),j=0;for(let i=0;i<m;i++){if((bits>>i)&1)j++;else if(j){c[j]++;j=0;}}
   let top=c.findLastIndex(Boolean);if(top<k||top===-1)sig.set(c.join(':'),Math.max(0,top));
  }
  rLab[k][m]=[...sig.values()];
  let g=m===1?1+Math.min(k,m):0;
  for(let a=1;a<m;a++)g=Math.max(g,(1+Math.min(k,a))*(1+Math.max(0,Math.min(m,k)-a)));
  fan[k][m]=Math.max(g,y[k],1+Math.min(k,m),sig.size);
 }
 fan[10][m]=Math.max(m+1,fan[9][m]);
}
function ledger(k,m){
 let tab=Array.from({length:9},()=>new Map()),out=[];tab[0].set(1<<m,1);let hi=1;
 for(let j=0;j<=8;j++){
  for(let [state,v] of tab[j]){
    hi=Math.max(hi,v);
    for(let n=1;n<=9;n++){let s=1<<n,b=j+1+Number(!!(state&s));if(b<=8){const k2=state|s;tab[b].set(k2,Math.max(tab[b].get(k2)??0,v*fan[k][n]));}}
  }
  out.push(hi);
 }
 return out;
}
const budgets=Array.from({length:11},(_,k)=>Array.from({length:10},(_,m)=>ledger(k,m)));
const cache=new Map;
function envelope(k,m,p){
 const key=[k,m,p].join(' ');if(cache.has(key))return cache.get(key);
 const z=[{x:0,y:0n}];
 for(let d=0;d<=8;d++){
 let x=budgets[k][m][d],g=budgets[10][m][d],y=bi(x)*(bi(weight(k)*(9-d))*scale-bi(p)*scale/bi(g));z.push({x,y});
 }
 // Independent supporting lines: at each vertex choose highest slope to any vertex on right.
 let e=[],a=z[0];
 while(1){let b=null;for(let t of z){if(t.x<=a.x||t.y<=a.y)continue;
   if(!b||(t.y-a.y)*bi(b.x-a.x)>(b.y-a.y)*bi(t.x-a.x)||((t.y-a.y)*bi(b.x-a.x)===(b.y-a.y)*bi(t.x-a.x)&&t.x>b.x))b=t;
 }if(!b)break;e.push({len:b.x-a.x,rise:b.y-a.y});a=b;}
 cache.set(key,e);return e;
}
const ceil=(p,q)=>(p+q-1n)/q;
function val(k,m,p,n){let o=0n;for(let {len,rise} of envelope(k,m,p)){if(n===0)break;let grab=Math.min(n,len);o+=ceil(bi(grab)*rise,bi(len));n-=grab}return o}
const sum=a=>a.reduce((z,x)=>x+z,0);const mx=(a,b)=>a>b?a:b;
function Y(m,pr){
 let high=0n;
 for(let p of multisets(m,10)){
 const score=p.map((_,j)=>{let q=subset(p.filter((_,t)=>t!==j));return q.map((v,k)=>v.slice(0,m+1).reduce((a,n,r)=>a+recursiveValue(k,m,pr[r],n*fac[k]),0n));});
 let f=Array(1024).fill(0n);
 for(let s=1;s<1024;s++){let k=pc[s]-1;let best=-1n;for(let i=0;i<10;i++)if(s&(1<<i))best=mx(best,f[s-(1<<i)]+score[i][k]);f[s]=best;}
 high=mx(high,f[1023]);
 }
 return bi(sum(pr))+high/scale;
}

const data=new Map();
function secondShapes(k,a){
 const key=k*10+a;if(data.has(key))return data.get(key);
 const mem=new Map(),add=(p)=>{p=p.filter(x=>x>0).sort((a,b)=>a-b); if(sum(p)!==count(k))throw Error("profile total");mem.set(p.join(":"),p);};
 for(let f=0;f<=a;f++)for(let p of multisets(f,9))add(subset(p)[k].map(x=>x*fac[k]));
 for(let cut=1;cut<=Math.max(1,a-1);cut++){
 const l=Math.min(k,cut),r=Math.max(0,Math.min(k,a)-cut),P=[];
 for(let i=0;i<=l;i++)for(let j=0;j<=r;j++)if(i+j)P.push([i,j]);
 const walk=(l0,r0,slot,start,C)=>{
  const H=Array.from({length:l+1},()=>Array(r+1).fill(0));
  for(let i=l;i>=0;i--)for(let j=r;j>=0;j--){
   let x=C[i][j]*fac[9-i-j]/fac[9-k];
   for(let p=i;p<=l;p++)for(let q=j;q<=r;q++)if(p+q>i+j)x-=H[p][q]*choose(p,i)*choose(q,j);
   if(x<0||x%1)throw Error("invalid exact G count");H[i][j]=x;
  }
  add(H.flat());
  if(slot===0)return;
  for(let t=start;t<P.length;t++){let [p,q]=P[t];if(p<=l0&&q<=r0)walk(l0-p,r0-q,slot-1,t,C.map((row,i)=>row.map((v,j)=>v+(i?p*C[i-1][j]:0)+(j?q*C[i][j-1]:0))));}
 };
 walk(l,r,9,0,Array.from({length:l+1},(_,i)=>Array.from({length:r+1},(_,j)=>i+j===0?1:0)));
 }
 const L=Array.from({length:Math.min(k,a)+1},(_,i)=>i);
 const R=rLab[k][a].slice().sort((x,y)=>x-y);
 const lc=L.map(j=>Math.min(count(k),Number(bi(count(k)*choose(a,j)*choose(k,j))/bi(count(j)))));
 const rc=Array.from({length:a},(_,j)=>j===0?count(k):Math.min(count(k),Number(bi(count(k)*(a-j)*Math.max(0,k-j))/bi(count(j+1)))));
 const ret=[[...mem.values()],[[L,lc],[R,rc]]];data.set(key,ret);return ret;
}
// Select successive greatest supporting slopes by scanning every point, not a monotone stack.
function slopes(points,positive){
 let out=[],[u,v]=points[0];
 while(true){let best=null;
 for(const [x,y] of points){if(x<=u||(positive&&y<=v))continue;
  if(!best||(y-v)*bi(best[0]-u)>(best[1]-v)*bi(x-u)||(x>best[0]&&(y-v)*bi(best[0]-u)===(best[1]-v)*bi(x-u)))best=[x,y];}
 if(!best)break;
 out.push([best[0]-u,best[1]-v]);[u,v]=best;
 }return out;
}

const rankData=new Map();
function makeDescriptors(k,a){
 const key=k*10+a;if(rankData.has(key))return rankData.get(key);
 const [shapes,tails]=secondShapes(k,a),A=Math.max(...shapes.map(x=>x.length));
 const rank=Array(A).fill(0);
 for(const rev of shapes.map(p=>p.slice().reverse())) {
   let mass=0; for(let r=A-1;r>=0;r--){mass+=rev[r]??0;rank[r]=Math.max(rank[r],mass);}
 }
 const sets=[[Array.from({length:A},(_,i)=>i),rank],...tails];
 const ds=sets.map(([labs,limit])=>[limit,limit.map((_,j)=>labs.filter(x=>x===j).length)]);
 for(const [lim,arr] of ds)if(lim[0]!==count(k)||lim.some((x,i)=>i>0&&x>lim[i-1])||!arr[0])throw Error("bad suffix ledger");
 rankData.set(key,ds);return ds;
}
// Merge nonincreasing lists of integer marginals, and truncate their total width.
function interleave(A,B,cap,multiplicity){
 let u=0,v=0,S=[];
 for(;cap>0&&(u<A.length||(multiplicity&&v<B.length));){
  let a=A[u],b=multiplicity?B[v]:null;
  let useA=!!a&&(!b||a[1]>=b[1]);
  if(useA)u++;else v++;
  const [width,slope]=useA?a:b;const c=Math.min(cap,useA?width:width*multiplicity);
  if(c){if(S.length&&S.at(-1)[1]===slope)S.at(-1)[0]+=c;else S.push([c,slope]);cap-=c;}
 }
 return S;
}
function suffixEnvelope(s,limit,copies){
 let x=[];
 for(let j=limit.length-1;j>=0;j--)x=interleave(x,s,limit[j],copies[j]);
 return x;
}
const rcMemo=new Map();
function hullRecursive(k,m,p,S,d){
 const key=[k,p,p===0?0:m,S,d].join(":");if(rcMemo.has(key))return rcMemo.get(key);
 const nk=count(k), favorable=mx(0n,bi(weight(k)*(9-d))*scale-bi(p)*scale/bi(budgets[10][m][d]));
 const y=new Map([[0,0n],[1,favorable],[nk,favorable]]);
 function set(x,v){if(v>(y.get(x)??-1n))y.set(x,v);}
 for(let a=1;a<=9;a++){
   const flag=1<<a,c=1+Number(!!(flag&S));if(d+c>8)continue;
   const ch=hullRecursive(k,m,p,S|flag,d+c);
   const child=ch.filter(([,gain])=>gain>0n).map(([c,gain])=>[c,ceil(gain,bi(c))]);
   for(const [lim,copies] of makeDescriptors(k,a)){
    let x=0,v=0n;for(const [w,p] of suffixEnvelope(child,lim,copies)){x+=w;v+=bi(w)*p;set(x,v);}
    set(nk,v);
   }
 }
 const h=slopes([...y.entries()].sort((a,b)=>a[0]-b[0]),true);rcMemo.set(key,h);return h;
}
function recursiveValue(k,m,p,n){
 if(n===0)return 0n;let z=0n;for(const [d,dy] of hullRecursive(k,m,p,1<<m,0)){
   const grab=Math.min(n,d);z+=ceil(dy*bi(grab),bi(d));n-=grab;if(!n)break;
 }return z;
}
const output=[];
for(let m=4;m<=9;m++){
 const prices=Array.from({length:m+1},(_,j)=>j===0?375000:m===4?(j===3?230000:220000):(m===6&&j===5?115000:100000));
 output.push(Number(Y(m,prices)));
}
const inherited=[21020472,21444199,21804703,22008612,21745702,21191303];
const best=Math.max(...inherited,...output);
text({output,inherited,best,den:fac[10],memo:rcMemo.size});
