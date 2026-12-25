// node verify.cjs. Elementary integer tests only.
function dot(x,y){let v=x&y,p=0;while(v){p^=1;v&=v-1}return p}
function us(r){let n=1<<(8-r);if(n>8)return [];let out=[],U=[];function rec(left){let k=U.length;if(k===n){if(left===0){for(let i=1;i<n;i++)if(Math.abs(U.reduce((s,v,j)=>s+v*(1-2*dot(i,j)),0))>2)return;out.push([...U])}return}let lo=Math.max(0,Math.ceil((28-2*(n-1))/n)),hi=Math.floor((28+2*(n-1))/n);for(let v=lo;v<=hi&&v<=left;v++){U.push(v);rec(left-v);U.pop()}}rec(28);return out}
function rows(p,r,us){let q=13-p,N=1<<r,nn=1<<(8-r),out=new Map();for(let u of us){let T=[];function rec(j,left){if(j===u.length){if(left||T.filter(t=>t[0]>0).length<9-r||T.filter(t=>t[1]>0).length<9-r)return;let key=T.map(s=>s.join(',')).sort().join(';');out.set(key,T.slice());return}for(let c=0;c<=Math.min(left,u[j]);c++){let d=u[j]-c,e=((26-p)*c+(13+p)*d-2*N)/3;if(e!==Math.floor(e)||e<0)continue;T.push([c,d,e]);rec(j+1,left-c);T.pop()}}rec(0,19-p)}return [...out.values()]}function opts(p,q,c,d,e){let s=[];for(let x=0;x<=Math.min(p,c);x++)for(let y=0;y<=Math.min(q,d);y++)for(let u=0;u<=Math.min(p-x,d-y);u++)for(let v=0;v<=Math.min(q-y,c-x);v++){let k=(x+y+2*u+2*v-2)/3;if(k>=1&&k<=e&&k%1===0)s.push({k,x,y,u,v,a:u*v+(k%2)*x,b:u*v+(k%2)*y})}return s}
function gate(p,c,d,e){let q=13-p,sx=Math.max(p%2?c:0,c%2?p:0),sy=Math.max(q%2?d:0,d%2?q:0),os=opts(p,q,c,d,e),DP=Array.from({length:e+1},()=>Array(sx+1).fill(-1));DP[0][0]=0;for(let k=0;k<e;k++)for(let i=0;i<=sx;i++)if(DP[k][i]>=0)for(let o of os)if(k+o.k<=e){let v=Math.min(sx,i+o.a);DP[k+o.k][v]=Math.max(DP[k+o.k][v],DP[k][i]+o.b)}return DP[e][sx]>=sy}
function tiny(p,c,d,e){let q=13-p,N=64,T=opts(p,q,c,d,e),seen=0,valid=0;
function go(j,left,A){if(left){for(let i=j;i<T.length;i++)if(T[i].k<=left)go(i,left-T[i].k,[...A,T[i]]);return}
seen++;let rem=[p*c,q*d,p*d,q*c],uv=0,xy=0,dx=0,dy=0;for(let t of A){let {k,x,y,u,v}=t;[x,y,u,v].forEach((b,i)=>rem[i]-=b);uv+=u*v;xy+=x*y;dx+=k%2*x;dy+=k%2*y}
if(uv+dx<Math.max(p%2?c:0,c%2?p:0)||uv+dy<Math.max(q%2?d:0,d%2?q:0))return;
let n=uv-xy,ns=[(rem[0]-n)/2,(rem[1]-n)/2,n,rem[2],rem[3]];if(ns.some(x=>x<0||x%1)||ns.reduce((s,x)=>s+x,A.length)!==N)return;
let h=A.map(({x,y,u,v})=>[1,x,y,u,v]).concat(ns.map((m,i)=>[m,...[[2,0,0,0],[0,2,0,0],[1,1,0,0],[0,0,1,0],[0,0,0,1]][i]]));let tot=Array(8).fill(0);
for(let [m,x,y,u,v] of h)[...[x,y,u,v].map(w=>w*(w-1)/2),x*u,x*v,y*u,y*v].forEach((t,i)=>tot[i]+=m*t);
if(!tot.some(x=>x%2))valid++}go(0,e,[]);return {p,c,d,e,seen,valid}}
function bin(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n+1-i)/i;return a}
function K(n,j,t){let s=0;for(let i=0;i<=j;i++)s+=(-1)**i*bin(t,i)*bin(n-t,j-i);return s}
function spectrum(n,rank){let N=2**rank,k=n-rank-1,m=Math.floor(n/2),w=Array.from({length:m+1},(_,j)=>n-2*j),C=w.map(x=>(x*x-(n%2))/(n%2?8:4)),budget=N*(n-(n%2))/(n%2?8:4);let Q=[];for(let l=0;l<=n;l+=2)Q.push(w.map((_,j)=>K(n,l,j)));let vec=[];let b=Array(m+1).fill(0);function rec(j,rem,num){if(j===m-1){let t=rem/C[j];if(t%1||t>num)return;b[j]=t;b[m]=num-t;if(n%2===0){let ev=b.filter((x,i)=>!(i&1)).reduce((x,y)=>x+y,0);if(ev!==0&&ev!==N/2&&ev!==N)return}
let Bs=[],ab=0;for(let l=0;l<Q.length;l++){let z=0;for(let i=0;i<=m;i++)z+=Q[l][i]*b[i];if(z%N)return;let v=z/N;ab+=Math.abs(v);if(ab>2**k||l===1&&v!==0||l===m&&Math.abs(v)>1)return;Bs.push(v)}if(Bs.reduce((x,y)=>x+y,0)!==b[0]*2**k)return;
vec.push({b:b.slice(),B:Bs,non:b.reduce((a,v,i)=>a+(w[i]%3?v:0),0)});return}
 let cap=Math.min(num,Math.floor(rem/C[j]));if(j===0)cap=Math.min(cap,1);for(let i=0;i<=cap;i++){b[j]=i;rec(j+1,rem-C[j]*i,num-i)}}rec(0,budget,N);return vec}function ex(n,r){let V=spectrum(n,r),A=V.filter(x=>x.b[0]&&x.B.every(y=>y>=0)),T=[];for(let v of V){if(A.some(a=>a.B.every((m,i)=>m>=Math.abs(v.B[i])&&(m-v.B[i])%2===0)))T.push(v)}let best=Array(Math.floor(n/2)+1).fill(999);for(let v of T)for(let i=0;i<best.length;i++)if(v.b[i]&&v.non<best[i])best[i]=v.non;return {n,r,V:V.length,A:A.length,T:T.length,best}}
function solve(){let ps=[];for(let p=1;p<13;p++){let e=(99-23*p+2*p*p)/3;if(e>=0&&Number.isInteger(e))ps.push({p,z:2*p-13,e})}
let low=[],balanced=[];for(let r of [5,6]){let U=us(r);let cols=ps.map(({p})=>{let bank=rows(p,r,U),f=bank.filter(T=>T.every(([c,d,e])=>gate(p,c,d,e)));return {p,raw:bank.length,passed:f.length,profiles:f}});low.push({r,unsigned:U.length,cols})}
let tinyTests=[[3,4,3,4],[4,3,4,2],[7,3,4,3],[9,4,3,2],[10,3,4,4]].map(args=>tiny(...args));
let W=[13,14,15].map(n=>ex(n,7)),lb=(n,i)=>W[n-13].best[Math.min(i,n-i)];
for(let {p} of ps){let b=rows(p,7,[[14,14]]).filter(T=>T.every(([c,d,e])=>gate(p,c,d,e))).map(T=>({T,allThreeRank7Lower:lb(13,p)+T.reduce((s,[c,d])=>s+lb(14,c),0)}));balanced.push({p,profiles:b})}
return {scalars:ps,low,tinyTests,enumeratorBanks:W,balanced}}
console.log(JSON.stringify(solve(),null,2));
