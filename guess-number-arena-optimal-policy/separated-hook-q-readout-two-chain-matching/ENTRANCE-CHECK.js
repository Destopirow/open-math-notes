function fac(k){let a=1;for(let i=2;i<=k;i++)a*=i;return a}
function lcs(a,b){let d=Array(b.length+1).fill(0);for(let x of a){let z=[0];for(let j=1;j<=b.length;j++)z[j]=x===b[j-1]?d[j-1]+1:Math.max(d[j],z[j-1]);d=z}return d[b.length]}
const W=new Map,raw=Array(10).fill(0);let count=0,mat=0;
for(let k=1;k<=9;k++){let q=Array.from({length:10},(_,i)=>i).filter(i=>i!==k).join('');
function go(w,m){if(w.length===k){if(!(m&1))return;let a=lcs(w,'0123'),b=lcs(w,'987654');if(a+b!==k)return;let l=lcs(w,q);if(l!==a)return;
 // exactly low chain increasing, high chain decreasing, final low. Verify.
let A=[...w].filter(x=>+x<=3),B=[...w].filter(x=>+x>=4);
if(A.join('')!==A.slice().sort().join('')||B.join('')!==B.slice().sort().reverse().join('')||+w.at(-1)>3)throw Error('structure');
let key=k+','+a+','+b;if(!W.has(key))W.set(key,[]);W.get(key).push(w);count++;raw[k]+=fac(9-k);return}
for(let d=0;d<10;d++)if(d!==k&&!(m>>d&1))go(w+d,m|1<<d)}go('',0)}
let rows=[];for(let [key,A]of W){let[k,a,b]=key.split(',').map(Number),m=fac(9-k),groups=new Map;
for(let w of A){let s=[...w].sort().join('');groups.set(s,(groups.get(s)||0)+1)}let inner=[...groups.values()];if(new Set(inner).size!==1)throw Error('nonuniform');
rows.push({key,target:A.length,raw:A.length*m,supports:groups.size,Q:inner[0],neutralFree:groups.size*Math.max(0,6-inner[0])*m})}
console.log(JSON.stringify({count,raw,total:raw.reduce((a,b)=>a+b,0),rows},null,2))