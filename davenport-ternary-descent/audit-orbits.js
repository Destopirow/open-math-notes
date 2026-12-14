'use strict';
const M=3**10,pos=[];
for(let i=0;i<3;i++)for(let j=0;j<=i;j++)for(let k=0;k<=j;k++)pos.push([i,j,k]);
const x=Array.from({length:27},(_,a)=>[a%3,Math.floor(a/3)%3,Math.floor(a/9)]);
const G=[[3,9,1],[3,1,9],[2,3,9],[4,3,9]];
const ci=(a,b,c)=>{const v=[a,b,c].sort((q,r)=>r-q);return pos.findIndex(q=>q.every((s,i)=>s===v[i]));};
const pre=[];
for(const g of G){
 const a=pos.map(([i,j,k])=>{
   const row=Array(10).fill(0);
   for(let l=0;l<3;l++)for(let m=0;m<3;m++)for(let n=0;n<3;n++)
    row[ci(l,m,n)]=(row[ci(l,m,n)]+x[g[i]][l]*x[g[j]][m]*x[g[k]][n])%3;
   return row;
 });
 const v=Array.from({length:2},(_,i)=>Array.from({length:243},(_,code)=>{
   const v=Array.from({length:5},(_,j)=>Math.floor(code/3**j)%3);
   return a.map(row=>v.reduce((a,b,j)=>a+b*row[5*i+j],0)%3);
 }));
 pre.push(v);
}
const seen=new Uint8Array(M),reps=[];
for(let w=1;w<M;w++){
 if(seen[w])continue;
 reps.push(w);seen[w]=1;
 const queue=[w];
 for(let i=0;i<queue.length;i++){
  const w=queue[i],a=w%243,b=Math.floor(w/243);
  for(const [A,B] of pre){
   let z=0;for(let j=9;j>=0;j--)z=3*z+(A[a][j]+B[b][j])%3;
   if(!seen[z]){seen[z]=1;queue.push(z);}
  }
 }
}
if(reps.length!==25)throw Error("orbit count "+reps.length);
console.log(reps.join(" "));
