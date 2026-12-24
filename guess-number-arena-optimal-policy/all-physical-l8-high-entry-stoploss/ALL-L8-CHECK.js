// Pure mathematical all width-8 L equality patterns and physical special-role distribution.
// No contestant/evaluator code.
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function C(n,k){return k<0||k>n?0:Math.round(fac(n)/fac(k)/fac(n-k))}
function pc(m){let c=0;while(m){m&=m-1;c++}return c}
let RF=[];
for(let w=1;w<=9;w++){let a=Array(10).fill(0);function rec(p,m){if(p.length===w-1){let S=Array.from({length:10},()=>new Set);for(let mask=0;mask<1<<m;mask++){let r=0,z=[];for(let i=0;i<=p.length;i++)if(i<p.length&&(mask>>p[i]&1))r++;else if(r){z.push(r);r=0}let k=z.sort((a,b)=>a-b).join(',');for(let i=pc(mask)+1;i<=9;i++)S[i].add(k)}for(let k=1;k<=9;k++)a[k]=Math.max(a[k],S[k].size);return}for(let i=0;i<=m;i++)rec([...p,i],Math.max(m,i+1))}if(w===1)a.fill(1);else rec([0],1);RF[w]=a}
function f(k,w){let a=Math.max(w+1,Math.min(k,w)+1,RF[w][k]);for(let c=1;c<w;c++){let n=0;for(let i=0;i<=Math.min(k,c);i++)n+=Math.min(w-c,k-i)+1;a=Math.max(a,n)}return a}
let FM=Array.from({length:10},(_,k)=>Array.from({length:10},(_,w)=>w?f(k,w):0)),Pcache=new Map;
function premium(r,m,n){let key=r+','+m+','+n,old=Pcache.get(key);if(old!==undefined)return old;let a=fac(9-r),b=fac(8-r),best=3*Math.max(m?a:0,n?b:0);
for(let w=1;w<=7;w++){let g=FM[r+1][w],g0=FM[r][w],h=Math.max(...FM[r+1].slice(1,8).filter((_,i)=>i+1!==w)),h0=Math.max(...FM[r].slice(1,8).filter((_,i)=>i+1!==w));for(let x=0;x<=Math.min(m,g0);x++)for(let y=0;y<=Math.min(n,g-x);y++){let cap=(g-x-y)*h,u=Math.min(m-x,(g0-x)*h0,cap),v=Math.min(n-y,cap-u);best=Math.max(best,2*(a*x+b*y)+a*u+b*v)}}
for(let w=8;w<=9;w++){let g=FM[r+1][w],g0=FM[r][w],x=Math.min(m,g0),y=Math.min(n,g-x);best=Math.max(best,a*x+b*y)}Pcache.set(key,best);return best}
let patterns=0,projectionOrders=0,roleTables=0,roleTriples=0,checks=0,best=Array.from({length:9},()=>null),bestInject=Array.from({length:9},()=>null),gift=Array.from({length:9},()=>null),byM=Array(9).fill(0);
function process(p,m){patterns++;byM[m]++;let H=Array.from({length:1<<m},()=>Array(9).fill(0));
function dfs(mask,D){H[mask][D[8]]++;projectionOrders++;for(let x=0;x<m;x++)if(!(mask>>x&1)){let E=[0];for(let j=1;j<=8;j++)E[j]=p[j-1]===x?D[j-1]+1:Math.max(D[j],E[j-1]);dfs(mask|1<<x,E)}}dfs(0,Array(9).fill(0));
let tables=new Map;
for(let j=0;j<2;j++)for(let z=-1;z<m;z++)for(let f=-1;f<m;f++)if(z<0||f!==z){let inside=m-(z>=0?1:0)-(f>=0?1:0);if(inside>8)continue;let S=Array.from({length:m+1},()=>Array(9).fill(0));
for(let mask=0;mask<H.length;mask++){if(z>=0&&Number(Boolean(mask>>z&1))!==j||f>=0&&(mask>>f&1))continue;let t=pc(mask);for(let l=0;l<=t;l++)S[t][l]+=H[mask][l]}
let D=[];for(let r=2;r<=8;r++){let k=r+j,V=Array(9).fill(0);for(let t=0;t<=Math.min(m,k);t++){let s=t-(j&&z>=0?1:0),mult=C(8-inside,r-s)*fac(k)/fac(t);if(mult)for(let l=0;l<=t;l++)V[l]+=S[t][l]*mult}
if(V.reduce((a,b)=>a+b,0)!==C(8,r)*fac(k))throw Error('role mass '+[p,m,j,z,f,r,V]);checks++;D[r]=V}tables.set([j,z,f].join(','),D);roleTables++}
for(let z=-1;z<m;z++)for(let fs=-1;fs<m;fs++)if(z<0||fs!==z)for(let fl=-1;fl<m;fl++)if((z<0||fl!==z)&&(fs<0||fl!==fs)){
let c=(z>=0)+(fs>=0)+(fl>=0);if(m-c>7)continue;let A=tables.get([0,z,fs].join(',')),B=tables.get([1,z,fl].join(','));if(!A||!B)continue;roleTriples++;
for(let r=2;r<=8;r++){let cap=0,raw=0,labs=[];for(let l=r-2;l<=8;l++){let a=A[r][l],b=B[r][l],rr=a*fac(9-r)+b*fac(8-r);if(!rr)continue;let p=premium(r,a,b);raw+=rr;cap+=5*rr+p;labs.push({l,a,b,rr,p})}
let e={r,m,p:p.join(''),z,fs,fl,raw,cap,labs};if(!best[r]||cap>best[r].cap)best[r]=e;if(m===8&&(!bestInject[r]||cap>bestInject[r].cap))bestInject[r]=e;if(!gift[r]||raw>gift[r].raw)gift[r]=e}}
}
function rec(p,m){if(p.length===8){process(p,m);return}for(let i=0;i<=m;i++)rec([...p,i],Math.max(m,i+1))}rec([0],1);
let base=6451200,total=base+best.slice(2).reduce((a,b)=>a+b.cap,0),inj=base+bestInject.slice(2).reduce((a,b)=>a+b.cap,0);
let out={patterns,byM,projectionOrders,roleTables,roleTriples,checks,premiumCache:Pcache.size,base,total,inj,best:best.slice(2),bestInject:bestInject.slice(2),gift:gift.slice(2)};console.log(JSON.stringify(out,null,2))