// Exact guarded L3 order compiler. Query records below are literal physical widths.
const queries=["012","3345","00663","111447","2225588"],F=[1,1,2,6,24,120,720,5040,40320,362880];
const pc=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
function compile(S,qs){
 let names=Array.from({length:10},(_,i)=>i).filter(i=>S>>i&1),n=names.length,ix=new Map(names.map((x,i)=>[x,i])),nn=n*n,CONST=nn;
 let par=Array.from({length:nn+1},(_,i)=>i),val=new Uint8Array(nn+1),bad=false;
 function find(x){if(par[x]===x)return [x,0];let [r,b]=find(par[x]);val[x]^=b;par[x]=r;return [r,val[x]];}
 function union(a,b,d){let [x,u]=find(a),[y,v]=find(b);if(x===y){if((u^v)!==d)bad=true;return;}par[x]=y;val[x]=u^v^d;}
 const id=(i,j)=>Math.min(i,j)*n+Math.max(i,j);
 for(let q0 of qs){let q=[...new Set([...q0].map(Number))],a=q.filter(x=>ix.has(x)).map(x=>ix.get(x));if(a.length<2)return null;if(a.length===2){union(id(...a),CONST,a[0]<a[1]?1:0);}else{
  let [x,y,z]=a;union(id(y,x),id(y,z),(y>x?1:0)^(y>z?1:0));
 }}
 if(bad)return null;
 let [r0,v0]=find(CONST),R=new Map(),pair=Array.from({length:n},()=>Array(n)),free=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let [r,b]=find(id(i,j));let d;if(r===r0)d={pin:b^v0};else{if(!R.has(r))R.set(r,free++);d={k:R.get(r),bit:1n<<BigInt(R.get(r)),b};}pair[i][j]=pair[j][i]=d;}
 let all=(1<<n)-1,total=Array(free).fill(0),internal=Array(1<<n),live=Array(1<<n);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let d=pair[i][j];if(d.pin===undefined)total[d.k]++;}
 for(let M=0;M<=all;M++){let a=0n,b=0n,sub=Array(free).fill(0);for(let i=0;i<n;i++)if(M>>i&1)for(let j=i+1;j<n;j++)if(M>>j&1){let d=pair[i][j];if(d.pin===undefined)sub[d.k]++;}
 for(let k=0;k<free;k++){if(sub[k])a|=1n<<BigInt(k);if(sub[k]&&sub[k]<total[k])b|=1n<<BigInt(k);}internal[M]=a;live[M]=b;}
 function step(M,B,v){let known=live[M],bits=B,C=M^(1<<v);for(let u=0;u<n;u++)if(C>>u&1){let p=pair[v][u],x=v<u?1:0;if(p.pin!==undefined){if(p.pin!==x)return null;continue;}let req=x^p.b;if(known&p.bit){if(Number(!!(bits&p.bit))!==req)return null;}else{known|=p.bit;if(req)bits|=p.bit;}}
 return {M:C,B:bits&live[C]};
 }
 let memo=new Map(),calls=0,edges=0;function count(M,B){let key=M+':'+B;if(memo.has(key))return memo.get(key);calls++;let v=0;if(!M)v=1;else for(let j=0;j<n;j++)if(M>>j&1){let z=step(M,B,j);if(z){edges++;v+=count(z.M,z.B);}}memo.set(key,v);return v;}
 let count0=count(all,0n);
 function G(q,cut){let memo=new Map();function go(M,B){let key=M+':'+B;if(memo.has(key))return memo.get(key);let h=new Map(),pos=n-pc(M);if(!M)h.set(0,1);else for(let j=0;j<n;j++)if(M>>j&1){let z=step(M,B,j);if(!z)continue;let a=pos<q.length&&String(names[j])===q[pos]?(pos<cut?16:1):0;for(let [l,s] of go(z.M,z.B))h.set(l+a,(h.get(l+a)||0)+s);}memo.set(key,h);return h;}return go(all,0n);}
 function RR(q){let memo=new Map();function go(M,B,last){let key=M+':'+B+':'+last;if(memo.has(key))return memo.get(key);let h=new Map();if(!M)h.set(0,1);else for(let j=0;j<n;j++)if(M>>j&1){let z=step(M,B,j);if(!z)continue;let a=0;if(last>=0)for(let i=0;i+1<q.length;i++)if(q[i]===String(names[last])&&q[i+1]===String(names[j]))a|=1<<i;for(let [l,s] of go(z.M,z.B,j))h.set(l|a,(h.get(l|a)||0)+s);}memo.set(key,h);return h;}let ret=new Map();for(let [m,c] of go(all,0n,-1)){let runs=[],r=0;for(let i=0;i+1<q.length;i++)if(m>>i&1)r++;else if(r){runs.push(r);r=0;}if(r)runs.push(r);let k=runs.sort((a,b)=>a-b).join(',');ret.set(k,(ret.get(k)||0)+c);}return ret;}
 return {n,count0,calls,edges,free,G,RR};
}
let probes=[{m:'G',q:'00123456',c:4},{m:'R',q:'01234567'}],stages=[],data=new Map();
for(let j=1;j<=queries.length;j++){let count=0,raw=0,support=0,calls=0,edges=0,maxFree=0,h={};for(let S=0;S<1024;S++){let n=pc(S);if(n>9||(S>>n&1))continue;let z=compile(S,queries.slice(0,j));if(!z||!z.count0)continue;count+=z.count0;raw+=z.count0*F[9-n];support++;calls+=z.calls;edges+=z.edges;maxFree=Math.max(maxFree,z.free);h[S]=z.count0;if(j===queries.length){for(let p of probes){let A=p.m==='G'?z.G(p.q,p.c):z.RR(p.q);p.hist??={};for(let [l,c] of A){p.hist[l]??=[0,0,0];p.hist[l][0]+=c;p.hist[l][1]+=c*F[9-n];p.hist[l][2]=Math.max(p.hist[l][2],F[9-n]);}}}}
stages.push({j,count,raw,support,calls,edges,maxFree});data.set(j,h);}
function L(w,q){let d=Array(q.length+1).fill(0);for(let x of w){let p=0;for(let j=1;j<=q.length;j++){let v=d[j];d[j]=x===q[j-1]?p+1:Math.max(d[j-1],v);p=v;}}return d.at(-1);}
function response(w,p){if(p.m==='G'){let a=0;for(let i=0;i<p.q.length;i++)if(w[i]===p.q[i])a+=i<p.c?16:1;return a;}let r=0,ls=[];for(let i=0;i+1<p.q.length;i++)if(w.includes(p.q[i]+p.q[i+1]))r++;else if(r){ls.push(r);r=0;}if(r)ls.push(r);return ls.sort((a,b)=>a-b).join(',');}
let check=queries.map(()=>({count:0,raw:0,h:{}})),N=0;for(let k=0;k<=9;k++){function rec(w,S){if(w.length===k){N++;for(let j=0;j<queries.length;j++){if(L(w,queries[j])!==2)return;let d=check[j];d.count++;d.raw+=F[9-k];d.h[S]=(d.h[S]||0)+1;}for(let p of probes){let l=response(w,p);p.literal??={};p.literal[l]??=[0,0,0];p.literal[l][0]++;p.literal[l][1]+=F[9-k];p.witness??={};if(F[9-k]>p.literal[l][2]){p.literal[l][2]=F[9-k];p.witness[l]=w;}}return;}for(let x=0;x<10;x++)if(x!==k&&!(S>>x&1))rec(w+x,S|1<<x);}rec('',0);}
function equal(a,b){return JSON.stringify(Object.entries(a).sort())===JSON.stringify(Object.entries(b).sort());}
for(let j=0;j<queries.length;j++)if(!equal(data.get(j+1),check[j].h)||stages[j].count!==check[j].count||stages[j].raw!==check[j].raw)throw Error('guarded compiler');
for(let p of probes)if(!equal(p.hist,p.literal))throw Error('mixed product');
for(let p of probes){p.stop=p.stop??[];p.score=0;for(let [l,[n,m,W]] of Object.entries(p.hist)){let v=5*W-m;if(v>0){p.score+=v;p.stop.push({l,n,m,W,guess:p.witness[l],score:v});}}}console.log(JSON.stringify({N,queries,stages,probes,supportRows:[...data]}));
