'use strict';
const HITS=[[1,1,8,8,12,12,21,21,25,25,16,16],[1,1,8,8,16,16,25,25,21,21,12,12],[12,12,21,21,1,1,8,8,25,25,16,16],[12,12,21,21,16,16,25,25,8,8,1,1],[16,16,25,25,1,1,8,8,21,21,12,12],[16,16,25,25,12,12,21,21,8,8,1,1]];
const D=Array.from({length:27},(_,x)=>[x%3,Math.floor(x/3)%3,Math.floor(x/9)]);
const triples=[],dict=new Map();
for(let i=0;i<3;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++){
  dict.set([i,j,k].join(","),triples.length);triples.push([i,j,k]);
}
const coeff=Array.from({length:10},(_,i)=>Math.floor(2220/3**i)%3);
function tri(a,b,c){
 let t=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
  t+=D[a][i]*D[b][j]*D[c][k]*coeff[dict.get([i,j,k].sort((a,b)=>b-a).join(","))];
 return t%3;
}
const parity=x=>x.toString(2).split("1").length%2^1;
const row=Array.from({length:16},(_,x)=>Array.from({length:12},(_,i)=>(parity(x&(4+i))<<i)).reduce((a,b)=>a|b,0));
const classes=new Map();
for(let i=0;i<12;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++){
 const w=(1<<i)|(1<<j)|(1<<k),id=Math.min(...row.map(mask=>w^mask));
 if(!classes.has(id))classes.set(id,[]);
 classes.get(id).push([i,j,k]);
}
if(classes.size!==116)throw Error("wrong number of cosets: "+classes.size);
for(const Q of HITS){
 if(Q.length!==12)throw Error("bad length");
 for(const cs of classes.values())if(cs.reduce((a,[i,j,k])=>a+tri(Q[i],Q[j],Q[k]),0)%3!==1)throw Error("Fourier mismatch");
}
const permutations=a=>a.length<=1?[a]:a.flatMap((x,i)=>permutations(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));
const images=new Set, distinct=[];
for(const [a,b,c] of permutations([0,1,2]))for(const [i,j,k] of permutations([1,2,3]))for(let u=0;u<4;u++)for(let v=0;v<4;v++){
 const shift=[u,v,u^v], L=[0,i,j,k], group=[a,b,c];
 const f=Array.from({length:12},(_,m)=>4*group[m>>2]+(L[m&3]^shift[m>>2]));
 distinct.push(f.join(','));
 images.add(f.map(i=>HITS[0][i]).join(','));
}
if(new Set(distinct).size!==576||HITS.length!==6||HITS.some(Q=>!images.has(Q.join(","))))throw Error("order-orbit mismatch");
console.log("PASS: 116 Fourier classes x six ordered hits, all in one explicit 576-element binary-action orbit.");
