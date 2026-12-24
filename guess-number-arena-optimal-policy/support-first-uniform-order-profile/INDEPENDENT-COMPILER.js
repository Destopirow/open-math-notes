function compile(){
 const F=[1,1,2,6,24,120,720,5040,40320,362880],A=Array.from({length:10},()=>Array.from({length:10},()=>[]));
 let stats={L:0,G:0,R:0,RbyWidth:[],Rk:0};
 function major(x,y){let d=0;for(let j=0;j<Math.max(x.length,y.length);j++){d+=(y[j]||0)-(x[j]||0);if(d<0)return false}return true}
 function ins(k,w,v){let h=v.filter(x=>x>0).sort((a,b)=>b-a);if(h.reduce((s,x)=>s+x,0)!==F[k]||v.some(x=>x<0))throw 'mass';let L=A[k][w];for(let x of L)if(major(x,h))return;A[k][w]=L.filter(x=>!major(h,x));A[k][w].push(h)}
 // Independent partitions of positions into ordered blocks by least vertex.
 function partitions(n,dummy,cb){let q=Array(n).fill(-2);function rec(mask,next){if(!mask){cb(q,next);return}let bit=mask&-mask,i=31-Math.clz32(bit);if(dummy){q[i]=-1;rec(mask^bit,next);q[i]=-2}let rem=mask^bit;for(let sub=rem;;sub=(sub-1)&rem){let chosen=sub|bit;for(let j=0;j<n;j++)if(chosen>>j&1)q[j]=next;rec(mask^chosen,next+1);for(let j=0;j<n;j++)if(chosen>>j&1)q[j]=-2;if(sub===0)break}}rec((1<<n)-1,0)}
 // Partition recursion's dummy option only assigns one first remaining slot; this uniquely permits all other dummy slots.
 let perms=[];for(let t=0;t<=9;t++){let rows=[],v=Array.from({length:t},(_,i)=>i);function rec(i){if(i===t){rows.push(v.slice());return}for(let j=i;j<t;j++){[v[i],v[j]]=[v[j],v[i]];rec(i+1);[v[i],v[j]]=[v[j],v[i]]}}rec(0);perms.push(rows)}
 for(let w=1;w<=9;w++)partitions(w,false,(q,t)=>{stats.L++;let h=new Int32Array(t+1),D=new Int8Array(w);for(let p of perms[t]){let longest=0;for(let i=0;i<w;i++){let v=1;for(let j=0;j<i;j++)if(p[q[j]]<p[q[i]])v=Math.max(v,D[j]+1);D[i]=v;longest=Math.max(longest,v)}h[longest]++}for(let k=t;k<=9;k++)for(let u=w;u<=9;u++)ins(k,u,Array.from(h,x=>x*F[k]/F[t]))});
 const C=Array.from({length:10},()=>Array(10).fill(0));C[0][0]=1;for(let n=1;n<10;n++)for(let j=0;j<=n;j++)C[n][j]=(C[n-1][j]||0)+(j?C[n-1][j-1]:0);
 // Generate ordered pair types via lane partitions by totals, compute marked-subset polynomial from fresh factors,
 // then expand factorial-weighted moments into ordinary generating polynomial in (x-1,y-1).
 for(let k=1;k<=9;k++)for(let w=1;w<=9;w++)for(let cut=1;cut<=Math.max(1,w-1);cut++){let l=Math.min(cut,k),r=Math.max(0,Math.min(w,k)-cut),types=[];for(let a=0;a<=l;a++)for(let b=0;b<=r;b++)if(a+b>0)types.push([a,b]);let list=[];
 function test(){stats.G++;let M=Array.from({length:l+1},()=>Array(r+1).fill(0));M[0][0]=1;for(let [a,b] of list){let old=M;M=old.map(v=>v.slice());for(let i=0;i<=l;i++)for(let j=0;j<=r;j++)if(old[i][j]){if(i<l)M[i+1][j]+=a*old[i][j];if(j<r)M[i][j+1]+=b*old[i][j]}}
 let h=Array.from({length:l+1},()=>Array(r+1).fill(0));for(let i=0;i<=l;i++)for(let j=0;j<=r;j++)if(M[i][j]&&i+j<=k){let v=M[i][j]*F[k-i-j];for(let x=0;x<=i;x++)for(let y=0;y<=j;y++)h[x][y]+=((i+j-x-y)%2?-1:1)*C[i][x]*C[j][y]*v}ins(k,w,h.flat())}
 function rec(t,L,R,num){if(t===types.length){test();return}let [a,b]=types[t],max=Math.min(k-num,a?Math.floor(L/a):k,b?Math.floor(R/b):k);for(let z=0;z<=max;z++){for(let i=0;i<z;i++)list.push(types[t]);rec(t+1,L-z*a,R-z*b,num+z);for(let i=0;i<z;i++)list.pop()}}
 rec(0,l,r,0)}
 // R from actual canonical partitions with absent slots; enumerate each subset by literal out/in graph and
 // topological path-block counting, then exact-mask descending subtraction via supersets.
 for(let w=1;w<=9;w++){let nPat=0;partitions(w,true,(q,t)=>{nPat++;stats.R++;let edges=[],map=new Map,slots=[];for(let j=0;j<w-1;j++){let a=q[j],b=q[j+1];if(a<0||b<0||a===b){slots.push(-1);continue}let key=a*16+b;if(!map.has(key)){map.set(key,edges.length);edges.push([a,b])}slots.push(map.get(key))}
 let m=edges.length,lim=1<<m,pop=new Uint8Array(lim),ok=new Uint8Array(lim),labels=Array(lim);for(let s=0;s<lim;s++){let incoming=new Int8Array(t),next=new Int8Array(t).fill(-1),valid=true;for(let e=0;e<m;e++)if(s>>e&1){pop[s]++;let [a,b]=edges[e];if(next[a]>=0||incoming[b]){valid=false;break}incoming[b]=1;next[a]=b}
 if(!valid)continue;let walked=0;for(let a=0;a<t;a++)if(!incoming[a])for(let v=a;v>=0&&next[v]>=0;v=next[v])walked++;if(walked!==pop[s])continue;ok[s]=1;let runs=[],c=0;for(let e of slots){if(e>=0&&(s>>e&1))c++;else if(c){runs.push(c);c=0}}if(c)runs.push(c);labels[s]=runs.sort((a,b)=>a-b).join(',')}
 for(let k=t;k<=9;k++){stats.Rk++;let v=new Int32Array(lim);for(let s=0;s<lim;s++)if(ok[s])v[s]=F[k-pop[s]];for(let e=0;e<m;e++)for(let s=lim-1;s>=0;s--)if(!(s>>e&1))v[s]-=v[s|1<<e];let h=new Map;for(let s=0;s<lim;s++){if(v[s]<0)throw 'Rneg';if(v[s]){if(!ok[s])throw 'Rfail';h.set(labels[s],(h.get(labels[s])||0)+v[s])}}ins(k,w,[...h.values()])}
 });stats.RbyWidth.push(nPat)}
 return {A,stats}}

const fs=require('fs'),p=__dirname;const rd=n=>JSON.parse(fs.readFileSync(p+'/'+n,'utf8'));const expected=Array.from({length:10},(_,k)=>rd('ALL-'+k+'-0.json').A.concat(rd('ALL-'+k+'-7.json').A));
let result=compile();for(let k=0;k<10;k++)for(let w=1;w<10;w++){let a=result.A[k][w].map(h=>h.join(',')).sort(),b=expected[k][w].map(p=>p.h.join(',')).sort();if(JSON.stringify(a)!==JSON.stringify(b))throw 'profile mismatch '+k+','+w;}console.log(JSON.stringify(result));