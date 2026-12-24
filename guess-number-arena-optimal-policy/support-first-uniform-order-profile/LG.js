const F=[1,1,2,6,24,120,720,5040,40320,362880];
const A=Array.from({length:10},()=>Array.from({length:10},()=>[])),seen=Array.from({length:10},()=>Array.from({length:10},()=>new Set())),counts=Array.from({length:10},()=>Array(10).fill(0));
function better(x,y){let a=0,b=0;for(let i=0;i<Math.max(x.length,y.length);i++){a+=x[i]||0;b+=y[i]||0;if(a>b)return false;}return true;}
function put(k,w,h,q,mode,c){h=h.filter(x=>x).sort((a,b)=>b-a);if(h.reduce((x,y)=>x+y,0)!==F[k])throw Error('mass');let key=h.join(',');if(seen[k][w].has(key))return;seen[k][w].add(key);counts[k][w]++;let ls=A[k][w];if(ls.some(x=>better(x.h,h)))return;A[k][w]=ls.filter(x=>!better(h,x.h));A[k][w].push({h,q:q.slice(),mode,c});}
function comb(n,k){if(k<0||k>n)return 0;let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);}
function permRanks(t,fn){let p=[];function rec(m){if(p.length===t){fn(p);return;}for(let i=0;i<t;i++)if(!(m>>i&1)){p.push(i);rec(m|1<<i);p.pop();}}rec(0);}
let Lnum=0;
for(let w=1;w<=9;w++){let q=[];function rec(t){if(q.length===w){if(t===0)return;let h=Array(t+1).fill(0);permRanks(t,p=>{let d=[];for(let x of q){let v=p[x],j=0;while(j<d.length&&d[j]<v)j++;d[j]=v;}h[d.length]++;});for(let k=t;k<=9;k++){let v=h.map(x=>x*F[k]/F[t]);for(let width=w;width<=9;width++)put(k,width,v,q.concat(Array(width-w).fill(-1)),'L',0);}Lnum++;return;}for(let x=0;x<=t;x++){q.push(x);rec(Math.max(t,x+1));q.pop();}}rec(0);}
let Gnum=0;for(let k=1;k<=9;k++)for(let w=1;w<=9;w++)for(let c=1;c<=Math.max(1,w-1);c++){let l=Math.min(c,k),r=Math.max(0,Math.min(w,k)-c),types=[];for(let a=0;a<=l;a++)for(let b=0;b<=r;b++)if(a+b)types.push([a,b]);let ps=[];function rec(j,L,R){let M=Array.from({length:l+1},()=>Array(r+1).fill(0));M[0][0]=1;for(let [a,b]of ps)for(let x=l;x>=0;x--)for(let y=r;y>=0;y--){if(x)M[x][y]+=a*M[x-1][y];if(y)M[x][y]+=b*M[x][y-1];}
let out=[];for(let x=0;x<=l;x++)for(let y=0;y<=r;y++){let z=0;for(let a=x;a<=l;a++)for(let b=y;b<=r;b++)if(a+b<=k)z+=((a-x+b-y)%2?-1:1)*comb(a,x)*comb(b,y)*M[a][b]*F[k-a-b];if(z<0)throw Error('neg');if(z)out.push(z);}
let left=[],right=[];for(let i=0;i<ps.length;i++){left.push(...Array(ps[i][0]).fill(i));right.push(...Array(ps[i][1]).fill(i));}let q=left.concat(Array(c-left.length).fill(-1),right,Array(w-c-right.length).fill(-1));put(k,w,out,q,'G',w===1?1:c);Gnum++;
if(ps.length===k)return;for(let i=j;i<types.length;i++){let[a,b]=types[i];if(a<=L&&b<=R){ps.push([a,b]);rec(i,L-a,R-b);ps.pop();}}
}rec(0,l,r);}
for(let k=0;k<=9;k++)for(let w=1;w<=9;w++)if(!A[k][w].length)put(k,w,[F[k]],Array(w).fill(-1),'Y',0);
console.log(JSON.stringify({A,counts,Lnum,Gnum}));