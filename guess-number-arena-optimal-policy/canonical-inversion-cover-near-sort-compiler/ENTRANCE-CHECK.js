// Pure native near-sorted entrance.
function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lis(w){let a=[];for(let x of w){let j=a.findIndex(y=>y>=x);if(j<0)a.push(x);else a[j]=x}return a.length}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let e=[0];for(let j=1;j<=b.length;j++)e[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],e[j-1]);d=e}return d[b.length]}
let groups=new Map,entrance=0,raw=0,total=0,full=new Map;
function push(M,key,k,w){let z=M.get(key)||{key,words:0,raw:0,byK:Array(10).fill(0),h:Array(10).fill(0)};z.words++;z.raw+=fac(9-k);z.byK[k]++;z.h[k-lis(w)]++;M.set(key,z)}
for(let k=0;k<=9;k++){function go(w,m){if(w.length===k){total++;let r=k-(m&1?1:0),l=lcs(w,'12345678');push(full,r+','+l,k,w);if(r>=2&&l>=r-1){entrance++;raw+=fac(9-k);if(k-lis(w)>2)throw Error('bad h');push(groups,r+','+l,k,w)}return}for(let x=0;x<=9;x++)if(x!==k&&!(m>>x&1))go(w+x,m|1<<x)}go('',0)}
let out={total,entrance,raw,groups:[...groups.values()].sort((a,b)=>a.key.localeCompare(b.key)),full:[...full.values()]};console.log(JSON.stringify(out,null,2))