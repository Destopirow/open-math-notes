function rows(p,k){
 const R=[];
 for(let a=-8;a<=8;a+=2)for(let b=-8;b<=8;b+=2)for(let c=-8;c<=8;c+=2){
  if(a*a+b*b+c*c!==37+6*(2*k-12)-p*p-28*p-49)continue;
  const K=[((2*p+7)*a+b*c)/3,((2*p+7)*b+a*c)/3,((2*p+7)*c+a*b)/3];
  if(K.every(x=>Number.isInteger(x)&&Math.abs(x)<=8))R.push([a,b,c,...K]);
 }return R;
}

const W=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
const runLine=()=>{
 let O=[];
 for(let a=0;a<=4;a++)for(let b=0;b<=4;b++)for(let c=0;c<=4;c++){
  const d=8-a-b-c;
  if(d<0||d>4||(a+b)%2||(a+c)%2||(a+d)%2)continue;
  const B=[a,b,c,d], L=B.map(x=>-2*x);
  if(W.slice(1).some(w=>w.reduce((s,v,i)=>s+v*B[i],0)>4))continue;
  for(let k=0;k<12;k++){
   let R=L.map(p=>rows(p,k)), N=0, first;
   if(R.some(x=>!x.length))continue;
   for(let a of R[0])for(let b of R[1])for(let c of R[2])for(let d of R[3]){
    if(a.every((v,j)=>W.every(w=>{const x=w[0]*v+w[1]*b[j]+w[2]*c[j]+w[3]*d[j];return x===-8||x===0||x===8;}))){
     N++;first??=[a,b,c,d];
    }
   }
   O.push({k,L,N,first});
  }
 }
 return O;
}
const O=runLine();
if(O.length!==11||O.filter(x=>x.N).length!==1||!O.some(x=>x.k===0&&x.N===64))throw Error(JSON.stringify(O));

function sets(n){
 const O=[];
 for(let m=1;m<2**15;m++){
  const a=Array.from({length:15},(_,i)=>i+1).filter(x=>m>>(x-1)&1);
  if(a.length===n)O.push(a);
 }
 return O;
}
function diff(a){let d=Array(16).fill(0);a.forEach((v,i)=>{for(let j=0;j<i;j++)d[v^a[j]]++;});return d;}
const D=sets(4).map(diff), Q=sets(7).map(diff).filter(d=>Math.max(...d)<=2);
let viable=0;
for(const d of Q)for(const e of D)if(e.every((v,i)=>v+d[i]<=2))viable++;
if(D.length!==1365||viable!==0)throw Error(JSON.stringify({D:D.length,Q:Q.length,viable}));
console.log(JSON.stringify({records:O,sets4:D.length,lowPair7:Q.length,viable}));