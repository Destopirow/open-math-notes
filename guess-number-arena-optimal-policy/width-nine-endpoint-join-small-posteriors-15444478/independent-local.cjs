'use strict';
const fs=require('fs'), D='0123456789', cand=JSON.parse(fs.readFileSync(process.argv[2]));
const WT=x=>[362880,40320,5040,720,120,24,6,2,1,1][x.length];
const LCS=(a,b)=>{let v=Array(b.length+1).fill(0);for(let c of a){let t=0;for(let j=1;j<=b.length;j++){let w=v[j];v[j]=c===b[j-1]?t+1:Math.max(v[j],v[j-1]);t=w}}return v.at(-1)};
const answer=(t,w,c,s)=>{if(t==='G'){let a=0,b=0;for(let i=0;i<w.length;i++)if(s[i]===w[i]){if(i<c)a++;else b++}return 16*a+b}
if(t==='Y')return [...w].filter(d=>s.includes(d)).length;
if(t==='L')return LCS(w,s);
let z=[];for(let k=2;k<=w.length;k++){let a=0;for(let j=0;j+k<=w.length;j++)if(s.includes(w.slice(j,j+k)))a++;z.push(a)}return z.join(',')};
function partition(v){const m=new Map();return v.map(a=>{if(!m.has(a))m.set(a,m.size);return m.get(a)})}
function bank(C,k){const A=new Map;function rec(w){if(w.length<k){for(let d of D)rec(w+d);return}
for(let t of ['G','Y','L','R']){let a=partition(C.map(s=>answer(t,w,k===2?1:k,s)));A.set(a.join(),a)}}rec('');return [...A.values()]}
function group(v,w){let M=new Map();for(let i=0;i<v.length;i++){let k=v[i],a=M.get(k)??[];a.push(i);M.set(k,a)}return [...M.values()]}
const stop=(indices,weights,b)=>Math.max(0,(b+1)*Math.max(...indices.map(i=>weights[i]))-indices.reduce((s,i)=>s+weights[i],0));
const indices=n=>Array.from({length:n},(_,i)=>i);
function fresh(C){let w=C.map(WT),I=indices(C.length),U=bank(C,1),V=bank(C,2),best=stop(I,w,3);
for(let [A,B] of [[U,V],[V,U]])for(let a of A){let v=0;for(let g of group(a)){let ind=g,cap=stop(ind,w,2);for(let b of B){let h=new Map();for(let i of ind){let k=b[i],a=h.get(k)??[];a.push(i);h.set(k,a)}let n=[...h.values()].reduce((s,a)=>s+stop(a,w,1),0);cap=Math.max(cap,n)}v+=cap}best=Math.max(best,v)}return best}
function Rmax(C){const n=C.length,w=C.map(WT),M=2**n, masks=Array.from({length:10},()=>Array(10).fill(0));for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let i=0;i<n;i++)if(C[i].includes(''+a+b))masks[a][b]|=1<<i;
const codes=new Uint32Array(256);for(let bits=0;bits<256;bits++){let runs=[],k=0;for(let j=0;j<=8;j++){if(j<8&&(bits>>j&1))k++;else if(k){runs.push(k);k=0}}let code=0;for(let r of runs.sort((a,b)=>b-a))code=(code<<(r+1))+((1<<r)-1);codes[bits]=code}
function half(mid,left){let out=new Set;function dfs(k,d,v){if(k===4){out.add(v>>>0);return}for(let j=0;j<10;j++){let hits=left?masks[j][d]:masks[d][j],z=v,pos=left?3-k:k;for(let i=0;i<n;i++)if(hits>>i&1)z|=1<<(4*i+pos);dfs(k+1,j,z)}}dfs(0,mid,0);return [...out]}
let best=0,counts=0,tot=new Int32Array(512),mx=new Int32Array(512),used=new Int32Array(n);
for(let mid=0;mid<10;mid++){let A=half(mid,true),B=half(mid,false);
for(let a of A)for(let b of B){let nUsed=0;for(let i=0;i<n;i++){let k=codes[((a>>>(4*i))&15)|(((b>>>(4*i))&15)<<4)];if(!tot[k])used[nUsed++]=k;tot[k]+=w[i];mx[k]=Math.max(mx[k],w[i])}let value=0;for(let j=0;j<nUsed;j++){let k=used[j];value+=Math.max(0,2*mx[k]-tot[k]);tot[k]=mx[k]=0}counts++;best=Math.max(best,value)}}return {best,counts}}
function Gmax(C){const n=C.length,w=C.map(WT);function parts(lo,hi){let cur=new Map([[Array(n).fill(0).join(),Array(n).fill(0)]]);
 for(let i=lo;i<hi;i++){let next=new Map;for(let a of cur.values())for(let d of D){let b=a.map((x,j)=>x+ +(C[j][i]===d));next.set(b.join(),b)}cur=next}
 let res=new Map;for(let a of cur.values()){let v=partition(a);res.set(v.join(),v)}return [...res.values()]}
let best=0,count=0;for(let k=1;k<9;k++){let a=parts(0,k),b=parts(k,9);for(let v of a)for(let u of b){let g=group(v.map((x,i)=>16*x+u[i]));best=Math.max(best,g.reduce((s,i)=>s+stop(i,w,1),0));count++}}return {best,count}}
function Ymax(C){let w=C.map(WT),best=0,count=0;function go(k,left,v){if(k===10){if(left)return;let s=group(v).reduce((a,i)=>a+stop(i,w,1),0);best=Math.max(best,s);count++;return}
 for(let a=0;a<=left;a++)go(k+1,left-a,v.map((x,i)=>x+(C[i].includes(String(k))?a:0)))}go(0,9,Array(C.length).fill(0));return {best,count}}
function Lupper(C){let n=C.length,w=C.map(WT),A=C.map(x=>C.map(y=>x.length-LCS(x,y))),v=[0],best=0,count=0;
 function go(i){if(i===n){best=Math.max(best,group(v).reduce((s,a)=>s+stop(a,w,1),0));count++;return}
 let lo=-A[0][i],hi=A[i][0];for(let j=1;j<i;j++){lo=Math.max(lo,v[j]-A[j][i]);hi=Math.min(hi,v[j]+A[i][j])}for(let j=lo;j<=hi;j++){v.push(j);go(i+1);v.pop()}}go(1);return {best,count}}
const all=[];for(let r of cand.rows){let F=fresh(r.C);if(F!==r.F)throw Error('fresh mismatch '+r.idx+' '+F+' '+r.F);if(r.W>r.opt){let R=Rmax(r.C),G=Gmax(r.C),Y=Ymax(r.C),L=Lupper(r.C);let opt=Math.max(F,R.best,G.best,Y.best,L.best);if(opt!==r.opt||R.best!==r.R.max||G.best!==r.G.hi||L.best!==r.LY[0].best||Y.best!==r.LY[1].best)throw Error('bound '+r.idx+' '+JSON.stringify({R,G,Y,L,opt}));all.push({id:r.id,F,R,G,Y,L,opt});console.error('checked',r.id,JSON.stringify(all.at(-1)));}}
console.log(JSON.stringify({freshRows:cand.rows.length,all},null,2));
