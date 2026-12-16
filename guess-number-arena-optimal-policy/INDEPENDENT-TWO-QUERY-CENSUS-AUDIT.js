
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
 const score=p.map((_,j)=>{let q=subset(p.filter((_,t)=>t!==j));return q.map((v,k)=>v.slice(0,m+1).reduce((a,n,r)=>a+two(k,m,pr[r],n*fac[k]),0n));});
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
const sec=new Map(), sf=new Map();
function adjustments(k,m,p,a){
 const key=[k,m,p,a].join(":");if(sf.has(key))return sf.get(key);
 const c=1+(m===a?1:0),S=(1<<m)|(1<<a),x=[ [0,0n] ];
 // Independent second Kraft ledger directly started at the two-query used-mask.
 let frontier=Array.from({length:9-c},()=>new Map());frontier[0].set(S,1);let hi=1;
 for(let b=0;b+c<=8;b++){
  for(const [mask,v] of frontier[b]){hi=Math.max(hi,v);
   for(let d=1;d<=9;d++){let q=1<<d,j=b+1+Number(!!(mask&q));if(j+c>8)continue;
     frontier[j].set(mask|q,Math.max(frontier[j].get(mask|q)??0,v*fan[k][d]));}}
  const reward=bi(weight(k)*(9-c-b))*scale, price=bi(p)*scale/bi(budgets[10][m][c+b]);
  x.push([hi,bi(hi)*(reward-price)]);
 }
 const s=slopes(x,true),cache=new Map();
 function f(n,d){const kk=n+":"+d;if(cache.has(kk))return cache.get(kk);
   let z=0n;for(let [len,rise] of s){if(!n)break;const l=Math.min(n,len*d);z+=ceil(rise*bi(l),bi(len*d));n-=l;}cache.set(kk,z);return z;}
 sf.set(key,f);return f;
}
function two(k,m,p,n){
 if(n===0)return 0n;
 const key=[k,m,p,n].join(":");if(sec.has(key))return sec.get(key);
 let best=mx(0n,bi(9*weight(k)-p)*scale);
 for(let a=1;a<=9;a++){
  const f=adjustments(k,m,p,a),[profiles,tails]=secondShapes(k,a);
  for(let u of profiles){
   // Locate water level by testing candidate capped counts, not repeatedly modifying residual.
   let prefix=0;for(let i=0;i<u.length;i++){let d=u.length-i;if(prefix+d*u[i]>=n){
    const base=prefix===0?0n:u.slice(0,i).reduce((s,v)=>s+f(v,1),0n);
    best=mx(best,base+bi(d)*f(n-prefix,d));break;}prefix+=u[i];}
  }
  for(const [lab,cap] of tails){
   const b=lab.length,pts=Array.from({length:b+1},(_,j)=>[j,0n]);pts[b][1]=bi(n);
   let j=0;
   for(let s=1;s<cap.length;s++){
     while(j<b&&lab[j]<s)j++;
     if(j>0&&j<b)pts[j][1]=mx(pts[j][1],bi(n-cap[s]));
   }
   let total=0n;for(const [d,z] of slopes(pts,false))total+=bi(d)*f(Number(z),d);
   best=mx(best,total);
  }
 }
 sec.set(key,best);return best;
}
const output=[];
for(let m=4;m<=9;m++){
 const prices=Array.from({length:m+1},(_,j)=>j===0?375000:m===4?(j===3?230000:220000):(m===6&&j===5?115000:100000));
 output.push(Number(Y(m,prices)));
}
const inherited=[21020472,21444199,21804703,22008612,21745702,21191303];
const best=Math.max(...output,...inherited);
text({output,inherited,best,den:fac[10]});
