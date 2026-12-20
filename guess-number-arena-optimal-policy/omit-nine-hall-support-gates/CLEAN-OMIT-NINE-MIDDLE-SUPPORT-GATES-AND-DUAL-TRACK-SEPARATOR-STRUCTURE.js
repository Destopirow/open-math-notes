'use strict';
{

function rz(k,m){let n=0,f=[],min=Infinity;const M=1<<k;
function hit(q){let bad=Array(k).fill(0);for(let i=1;i<q.length;i++) if(q[i]!==k&&q[i-1]!==k&&q[i]!==q[i-1])bad[q[i-1]]|=1<<q[i];
let D=Array.from({length:M},()=>new Int16Array(k));for(let i=0;i<k;i++)D[1<<i][i]=1;
for(let u=1;u<M;u++)for(let i=0;i<k;i++)if(D[u][i])for(let J=(M-1)&~(u|bad[i]);J;J&=J-1){let bit=J&-J,j=31-Math.clz32(bit);D[u|bit][j]+=D[u][i];}
return D[M-1].reduce((a,b)=>a+b,0);}
function go(q,nm){if(q.length){n++;let z=hit(q);if(z<min){min=z;f=[q.join('')]}}if(q.length===m)return;for(let i=0;i<=nm&&i<k;i++)go([...q,i],Math.max(nm,i+1));go([...q,k],nm)}
go([],0);return {k,m,n,f,min};}
const RC=[rz(6,9),rz(7,9)];if(JSON.stringify(RC.map(x=>[x.n,x.min]))!=='[[141582,48],[142369,720]]')throw Error('R census');console.log(JSON.stringify(RC));

}
{

let H={},ext=[],raw=0,tested=0;
function sc(q,p){let t=0;for(let x of q){let z=t|1<<p.indexOf(x);t=z&~(z-((t<<1)|1));}return t.toString(2).replaceAll('0','').length}
function witness(q,n){let A=[...Array(n).keys()],c=A.map(a=>q.filter(x=>x===a).length),trials=[A.slice().reverse(),A.slice().sort((i,j)=>q.lastIndexOf(j)-q.lastIndexOf(i)),A.slice().sort((i,j)=>c[j]-c[i]||j-i)];for(let p of trials)if(sc(q,p)<=3)return p;function rec(p,u){if(p.length===n)return sc(q,p)<=3?p:null;for(let i=0;i<n;i++)if(!(u>>i&1)){let a=rec([...p,i],u|1<<i);if(a)return a}return null}raw++;let z=rec([],0);if(!z)ext.push(q.join(''));return z}
function rec(q,n){if(q.length){tested++;let z=witness(q,n);H[q.length]=(H[q.length]??0)+1;}if(q.length===9)return;for(let i=0;i<=n&&i<7;i++)rec([...q,i],Math.max(n,i+1));}
rec([],0);if(tested!==26404||raw!==92||ext.length)throw Error('L census');console.log(JSON.stringify({tested,H,raw,ext}));

}
