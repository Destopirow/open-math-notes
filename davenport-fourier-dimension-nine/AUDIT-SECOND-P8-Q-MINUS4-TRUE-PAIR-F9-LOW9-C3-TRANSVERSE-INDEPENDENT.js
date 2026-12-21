
const I=n=>Array.from({length:n},(_,i)=>i), ix=I(16),pop=w=>{let s=0;for(;w;w&=w-1)s++;return s},sum=a=>a.reduce((s,v)=>s+v,0),cv=(a,b,x)=>a.reduce((s,v,i)=>s+v*b[x^i],0);
const p=I(9).map(()=>I(7).fill(20)), F=I(9).map(()=>new Set()),G=I(9).map(()=>new Set());
for(let u=0;u<256;u++){let w=0,t=0;for(let i=0;i<8;i++){if((pop(u & ((1<<i)|(1<<(i^1))|(1<<(i^2))))&1))w|=1<<i;if(((u>>i)^(u>>(i^4)))&1)t|=1<<i;}F[pop(u)].add(w);G[pop(u)].add(t)}
for(let a=0;a<9;a++)for(let c=0;c<7;c++)for(let f of F[a])for(let t of G[c])p[a][c]=Math.min(p[a][c],pop(f^t));
function* comp(n,k){if(n<2){yield[k];return;}for(let z=0;z<=k;z++)for(let v of comp(n-1,k-z))yield[z,...v]}
let stat=[0,0,0,0,0],ax=[0,1,2,4,8];
for(let o of [-1,...ix.filter(x=>!ax.includes(x))]){
let P=o<0?ax:[...ax,o];
for(let m of comp(P.length,11-P.length)){
let A=I(16).fill(0);P.forEach((v,i)=>A[v]=m[i]+1);
if(!(A[0]&1)||sum(A.map(v=>Math.min(...p[v])))>9)continue;stat[0]++;
let J=A.map(v=>v>>1),H=P.filter(v=>A[v]&1),C=I(16).fill(0),B=C.slice(), cap=C.slice();
let order=[...P,...ix.filter(x=>!P.includes(x))];
function bc(q,b,c){
if(q===16){
if(b||c)return;stat[1]++;
let L=ix.map(x=>H.reduce((s,h)=>s+cap[x^h],0)%2),R=(9-sum(L))/2;
if(R<0||R%1)return;
let z=ix.map(x=>cap[x]-cv(A,L,x));if(z.some(v=>v<0))return;stat[2]++;
function add(j,r){if(!r){stat[3]++;const U=z.map(x=>x/2);if(ix.every(x=>{let v=cv(L,U,x)+2*cv(L,C,x)+6*U[x]+3*C[x]+2*A[x]-16;return v>=0&&v%3===0;}))stat[4]++;return}
 for(let k=j;k<16;k++){if(P.some(t=>z[t^k]<2*A[t]))continue;for(let t of P)z[t^k]-=2*A[t];L[k]+=2;add(k,r-1);L[k]-=2;for(let t of P)z[t^k]+=2*A[t];}}
add(0,R);return;}
let x=order[q];for(let j=0;j<=c;j++)for(let k=Math.max((p[A[x]][j]-(A[x]&1))/2,Math.ceil((3*J[x]+j-8)/3));k<=b;k++){C[x]=j;B[x]=k;cap[x]=8+3*k-3*J[x]-j;bc(q+1,b-k,c-j);}
}bc(0,(9-H.length)/2,6);
}}
if(stat[4])throw Error(JSON.stringify(stat));console.log(JSON.stringify({stat,p}));
