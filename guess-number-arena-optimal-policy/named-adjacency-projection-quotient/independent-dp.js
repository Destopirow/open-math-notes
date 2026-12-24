// Separate dense ternary-state implementation. 0 unknown, 1 revealed absent, 2 present.
const n=10,P3=Array.from({length:n},(_,i)=>3**i),N=3**n,W=11;
const fac=[1];for(let i=1;i<=n+1;i++)fac.push(i*fac[i-1]);
const pas=Array.from({length:12},()=>new Float64Array(12));pas[0][0]=1;for(let i=1;i<12;i++)for(let j=0;j<=i;j++)pas[i][j]=(pas[i-1][j]||0)+(j?pas[i-1][j-1]:0);
const choose=(a,b)=>a>=0&&b>=0&&b<=a?pas[a][b]:0;
const qn=new Uint8Array(N),pn=new Uint8Array(N),qm=new Uint16Array(N),pm=new Uint16Array(N),bucket=Array.from({length:11},()=>[]);
for(let s=0;s<N;s++){let a=s;for(let i=0;i<n;i++,a=Math.trunc(a/3)){const x=a%3;if(x){qn[s]++;qm[s]|=1<<i;}if(x===2){pn[s]++;pm[s]|=1<<i;}}bucket[qn[s]].push(s)}
const results=[];
for(const ordered of [false,true]){
const mass=new Float64Array(N*W),maxw=new Float64Array(N*W);
for(let s=0;s<N;s++){const p=pn[s];for(let k=0;k<=9;k++){if(pm[s]>>k&1)continue;const u=k-p,a=10-qn[s]-(!(qm[s]>>k&1)?1:0);if(u<0||u>a)continue;let arrangements=1;for(let j=0;j<u;j++)arrangements*=a-j;
for(let z=p?1:0;z<=p;z++){const cnt=arrangements*(p?choose(u+1,z)*(ordered?1:fac[z]):1);if(cnt){mass[s*W+z]+=cnt*fac[9-k];maxw[s*W+z]=Math.max(maxw[s*W+z],fac[9-k]);}}}}
for(let M=6;M<=9;M++){
const val=new Float64Array(N*W);let by=Array(M+1).fill(0),masks=Array(M+1).fill(0);
for(let q=M;q>=0;q--)for(const s of bucket[q]){const p=pn[s];
for(let z=p?1:0;z<=p;z++){const idx=s*W+z,m=mass[idx],w=maxw[idx];if(!m)continue;let best=Math.max(0,9*w-m);
if(q<M){for(let i=0;i<n;i++)if(!(qm[s]>>i&1)){const step=P3[i],a=(s+step)*W,b=(s+2*step)*W;let v=val[a+z];
if(!p)v+=val[b+1];else v+=(ordered?z+1:1)*val[b+z+1]+2*z*val[b+z]+(ordered?z-1:z*(z-1))*val[b+z-1];
if(v>best)best=v;}}
val[idx]=best;
}
}
// Aggregate first observations at fixed Q across all presence masks, not maximize over P.
by.fill(0);masks.fill(0);const sums=new Float64Array(1024);
for(let q=1;q<=M;q++)for(const s of bucket[q]){const p=pn[s];for(let z=p?1:0;z<=p;z++){const idx=s*W+z,m=mass[idx],w=maxw[idx];if(!m)continue;const mult=p?fac[p]*choose(p-1,z-1)/(ordered?1:fac[z]):1;sums[qm[s]]+=mult*Math.max(0,10*w-m,val[idx]);}}
for(let Q=1;Q<1024;Q++){let q=0;for(let u=Q;u;u&=u-1)q++;if(q<=M&&sums[Q]>by[q]){by[q]=sums[Q];masks[q]=Q;}}
results.push({ordered,M,best:Math.max(...by),by:by.slice(1),masks:masks.slice(1)});
}}
console.log(JSON.stringify(results));