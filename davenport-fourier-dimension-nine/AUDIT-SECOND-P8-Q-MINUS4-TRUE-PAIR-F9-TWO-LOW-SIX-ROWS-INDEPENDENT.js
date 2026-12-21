
const range=n=>Array.from({length:n},(_,i)=>i);
const idx=range(32), axis=[1,2,4,8,16];
const comb=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(z=>[x,...z]));
const weight=(X,n)=>idx.map(i=>X.filter(x=>x===i).length*n);
let out={};
function t(key,A,Z,B){
let o=out[key]??=[0,0,0];o[0]++;
let H=idx.filter(i=>A[i]&1), P=idx.filter(i=>((i===0)+H.reduce((s,j)=>s+B.filter(b=>b===(i^j)).length+Z.includes(i^j),0))&1);
let cap=idx.map(i=>4+3*B.filter(b=>b===i).length-Z.includes(i)-A[i]-P.reduce((s,p)=>s+A[p^i],0));
if(cap.some(c=>c<0))return;o[1]++;
if(A.includes(4))return;
let arr=idx.filter(i=>!P.includes(i)).map(i=>idx.map(y=>2*A[y^i])).filter(a=>a.every((v,i)=>v<=cap[i]));
for(let C of comb(arr,(9-P.length)/2))if(idx.every(i=>C.reduce((s,c)=>s+c[i],0)<=cap[i]))o[2]++;
}
let A=[1,...idx.slice(1).map(i=>axis.includes(i)?2:0)];
for(let a of idx)for(let b of idx.filter(i=>i>=a))t('11',A,[0],[0,a,b]);
for(let a of idx.slice(1))for(let b of idx)t('12',A,[a],[0,a,b]);
for(let [a,b] of comb(idx.slice(1),2))t('13',A,[0,a,b],[0,a,b]);
function th(H,AA){for(let z of H)t('3',AA,[z],H);t('3',AA,H,H);}
for(let w of idx.slice(1).filter(i=>!axis.includes(i)))for(let xy of comb([...axis,w],2)){
let H=[0,...xy];th(H,idx.map(i=>H.includes(i)?1:[...axis,w].includes(i)?2:0));}
th([0,1,2],idx.map(i=>i===0?3:i===1||i===2?1:axis.includes(i)?2:0));
th([0,1,2],idx.map(i=>i===16?4:i===0||i===1||i===2?1:axis.includes(i)?2:0));
let fp=[1,1,1,-1,1,0,0,0], k=[1,1,1,-1,-1,0,0,0], count=[0,0,0];
for(let a=0;a<8;a++)for(let b=a;b<8;b++)for(let c=b;c<8;c++)for(let sign=0;sign<8;sign++){
let L=[a,b,c], g=range(8).map(x=>L.reduce((s,i,j)=>s+(sign>>j&1?-1:1)*k[x^i],0));count[0]++;
if(g.some(x=>Math.abs(x)>1))continue;count[1]++;
if(range(8).every(x=>fp.reduce((s,i,y)=>s+Math.abs(i*g[x^y]),0)<=2+3*L.filter(y=>y===x).length))count[2]++;
}
if(Object.values(out).some(x=>x[2]) || count.join()!=='960,272,0') throw Error(JSON.stringify({out,count})); console.log({out,count});