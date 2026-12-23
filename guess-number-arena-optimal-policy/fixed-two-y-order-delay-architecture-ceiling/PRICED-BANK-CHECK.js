const F=[1];for(let i=1;i<=9;i++)F[i]=i*F[i-1];
const R0=[[1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1],[1,1,2,2,2,2,2,2,2,2],[1,1,2,3,3,4,5,5,5,6],[1,1,2,3,5,5,7,8,9,11],[1,1,2,3,5,7,9,11,13,15],[1,1,2,3,5,7,11,13,16,19],[1,1,2,3,5,7,11,15,20,24],[1,1,2,3,5,7,11,15,22,28],[1,1,2,3,5,7,11,15,22,30]],den=40,mask=(1<<4)|(1<<6);
function AG(k,w){let G=0;for(let c=1;c<=Math.max(1,w-1);c++)G=Math.max(G,(Math.min(k,c)+1)*(Math.max(0,Math.min(k,w)-c)+1));return G;}
const Q=R0.map((A,k)=>A.map((r,w)=>Math.max(r,AG(k,w),Math.min(k,w))));
const T=Array.from({length:10},()=>Array.from({length:10},()=>[])),mem=Array.from({length:10},()=>Array.from({length:10},()=>new Map));
for(let k=2;k<=9;k++)for(let l=0;l<=6*den;l++){let C=new Map;function H(b,m){let K=(b<<10)|m;if(C.has(K))return C.get(K);let v=Math.max(0,(b+1)*den-l);for(let w=1;w<=9;w++){let c=1+(m>>w&1);if(c<=b)v=Math.max(v,Q[k][w]*H(b-c,m|1<<w));}C.set(K,v);return v;}
for(let w=1;w<=9;w++)T[k][w].push(H(5-(mask>>w&1),mask|1<<w));}
function cost(k,w,N){let M=mem[k][w];if(N===0)return 0;if(M.has(N))return M.get(N);let A=T[k][w],lo=0,hi=A.length-1;while(lo<hi){let mid=(lo+hi)>>1;if(A[mid+1]-A[mid]+N>=0)hi=mid;else lo=mid+1;}let z=A[lo]+lo*N-den*N;M.set(N,z);return z;}
const RG=Array.from({length:10},()=>Array(10).fill(-Infinity)),LG=Array.from({length:10},()=>Array(10).fill(-Infinity));let gCount=0,lCount=0;
function bin(n,j){return F[n]/F[j]/F[n-j];}
const RR=Array(10).fill(-Infinity);
for(let k=2;k<=9;k++)for(let w=1;w<=9;w++){let m=Math.min(w,k);
for(let c=1;c<=Math.max(1,w-1);c++){let A=Math.min(m,c),B=m-A;let opts=[];
for(let a=0;a<=A;a++)for(let b=0;b<=B;b++)if(a+b)opts.push([a,b]);let P=[];
function f(i,a,b){gCount++;let C=Array(100).fill(0);C[0]=1;
for(let [x,y] of P){for(let a=A;a>=0;a--)for(let b=B;b>=0;b--){let j=10*a+b,v=C[j];if(a<A)C[j+10]+=v*x;if(b<B)C[j+1]+=v*y;}}
let M=0;for(let a=0;a<=A;a++)for(let b=0;b<=B;b++){let N=0;for(let i=a;i<=A;i++)for(let j=b;j<=B;j++)N+=((i+j-a-b)%2?-1:1)*bin(i,a)*bin(j,b)*C[i*10+j]*F[k-i-j];if(N<0)throw Error("mobius");if(N)M+=cost(k,w,N);}RG[k][w]=Math.max(RG[k][w],M);
if(P.length===k)return;for(let j=i;j<opts.length;j++){let [x,y]=opts[j];if(x<=a&&y<=b){P.push([x,y]);f(j,a-x,b-y);P.pop();}}}
f(0,A,B);}
}
const R=Array.from({length:10},()=>Array(10).fill(1));
for(let w=1;w<=9;w++){let q=[],cases=0;function f(n){if(q.length===w){cases++;let E=[],D=[];for(let i=0;i+1<w;i++){let a=q[i],b=q[i+1];if(a===9||b===9||a===b){D.push(-1);continue;}let e=10*a+b,j=E.indexOf(e);if(j<0){j=E.length;E.push(e);}D.push(j);}
let C=1<<E.length,K=new Int16Array(C).fill(-1),labs=Array(C);K[0]=0;
for(let s=1;s<C;s++){let O=new Int8Array(10).fill(-1),I=new Int8Array(10).fill(-1),a=s,L=0;for(;a;a&=a-1){let e=E[31-Math.clz32(a&-a)],u=Math.floor(e/10),v=e%10;if(O[u]>=0||I[v]>=0)break;O[u]=v;I[v]=u;L++;}if(a)continue;
let seen=0;for(let u=0;u<10;u++)if(I[u]<0&&O[u]>=0)for(let v=u;O[v]>=0;v=O[v])seen++;if(seen===L)K[s]=L;}
for(let k=Math.max(1,n);k<=9;k++){let A=Int32Array.from(K,l=>l<0?0:F[k-l]);
 for(let j=0;j<E.length;j++)for(let s=0;s<C;s++)if(!(s>>j&1))A[s]-=A[s|1<<j];
 let P=new Map;for(let s=0;s<C;s++)if(A[s]>0){if(labs[s]===undefined){let h=[],r=0;for(let z of D.concat(-1)){if(z>=0&&(s>>z&1))r++;else if(r){h.push(r);r=0;}}labs[s]=h.sort().join();}P.set(labs[s],(P.get(labs[s])||0)+A[s]);}
 let V=0;for(let N of P.values())V+=cost(k,w,N);RR[k]=Math.max(RR[k],V);R[k][w]=Math.max(R[k][w],P.size);}
return;}for(let d=0;d<=n&&d<9;d++){q.push(d);f(Math.max(n,d+1));q.pop();}q.push(9);f(n);q.pop();}
f(0);if(R.some((A,k)=>A[w]!==R0[k][w]))throw Error('R arity');}
let cases=[];
for(let w=1;w<=9;w++){let q=[],n=0;
function f(r){if(q.length===w){n++;if(r<1)return;
 let E=Array(r).fill(0);q.forEach((x,i)=>E[x]|=1<<i);
 let dp=Array.from({length:1<<r},()=>new Map);dp[0].set(0,1);
 for(let u=0;u<1<<r;u++)for(let [s,a] of dp[u])for(let x=0;x<r;x++)if(!(u>>x&1)){
   let x0=E[x]|s,y0=(s<<1)|1,v=x0&~(x0-y0),m=dp[u|1<<x];m.set(v,a+(m.get(v)||0));}
 let N=Array(r+1).fill(0);for(let [s,a] of dp[(1<<r)-1]){let c=0;for(;s;s&=s-1)c++;N[c]+=a;}if(N.reduce((a,b)=>a+b,0)!==F[r])throw Error("LCS bank");
 for(let k=Math.max(2,r);k<=9;k++)for(let h=w;h<=9;h++){let C=0;for(let a of N)C+=cost(k,h,a*F[k]/F[r]);LG[k][h]=Math.max(LG[k][h],C);}return;}
 for(let x=0;x<=r&&x<9;x++){q.push(x);f(Math.max(r,x+1));q.pop();}
}f(0);cases.push(n);}const Rmax=RR,ans=[];const hN=Array.from({length:7},()=>Array(10).fill(0));for(let S=0;S<1024;S++){let k=0,h=0;for(let i=0;i<10;i++)if(S>>i&1){k++;h+="123489".includes(String(i));}if(k<10&&!(S>>k&1))hN[h][k]++;}
let total=0;for(let k=2;k<=9;k++){let G=Math.max(...RG[k]),L=Math.max(...LG[k]),cap=Math.floor(Math.max(Rmax[k],G,L)/den),n=hN.slice(2).reduce((x,H)=>x+H[k],0),raw=n*F[9-k]*cap;total+=raw;ans.push({k,RR:Math.floor(Rmax[k]/den),GG:Math.floor(G/den),LL:Math.floor(L/den),cap,n,raw});}if(total!==7404615)throw Error("total check "+total);console.log({ans,total,fixedH1Ceiling:total+4523040+3300000,arbitraryH1Ceiling:total+4523040+3696480,gCount,cases});