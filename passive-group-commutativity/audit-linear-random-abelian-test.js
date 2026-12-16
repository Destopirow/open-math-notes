// Exact diagnostic, no packages. Enumerate abstract inputs, factor labelings
// through the equality partitions within individual fibers.
"use strict";
const A=(o,t)=>{if(!o)throw Error(t);};
const perm3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function S3(i,j){const p=perm3[i],q=perm3[j];return perm3.findIndex(t=>t.every((v,k)=>v===p[q[k]]));}
const fac=(r,k)=>{let x=1;for(let i=0;i<k;i++)x*=r-i;return x;};
function sig(fibers,values){
 const by=new Map();let key="";
 for(let i=0;i<fibers.length;i++){
  if(!by.has(fibers[i]))by.set(fibers[i],new Map());
  const m=by.get(fibers[i]);if(!m.has(values[i]))m.set(values[i],m.size);key+=m.get(values[i])+",";
 }
 return [key,[...by.values()].map(m=>m.size)];
}
function histogram(rows,r,prod){
 const H=new Map(), F=rows.flat(), q=rows.length;
 const rec=(i,z)=>{if(i===q){
   const [key,sizes]=sig(F,z);if(!H.has(key))H.set(key,{count:0,sizes});H.get(key).count++;return;
  }
  for(let a=0;a<r;a++)for(let b=0;b<r;b++)rec(i+1,[...z,a,b,prod(rows[i][0],rows[i][1],a,b)]);
 };
 rec(0,[]);return H;
}
function forest(rows,N){
 const p=Array.from({length:N+rows.length},(_,i)=>i);
 const root=v=>{while(p[v]!==v)v=p[v];return v;};
 for(let i=0;i<rows.length;i++)for(const u of rows[i]){const x=root(u),y=root(N+i);if(x===y)return false;p[x]=y;}
 return true;
}
function condition(rows,r,prod){
 const H=histogram(rows,r,prod);let mass=0,q=rows.length;
 for(const {count,sizes} of H.values()){
   const each= sizes.reduce((n,k)=>n*fac(r,k),1);
   A(count*r**q===each,"forest law exact equality-pattern probability");
   mass+=each;
 }
 A(mass===r**(3*q),"full support across all labels");
 return H.size;
}
const forest6=[[1,2,3],[4,3,7],[5,9,3]]; // C_11
A(forest(forest6,11),"forest six");
const rows6=[condition(forest6,6,(a,b,x,y)=>(x+y)%6),condition(forest6,6,(a,b,x,y)=>S3(x,y))];
const forest2=[[1,2,3],[4,3,7],[5,6,3]]; // C_8, carry on last row
A(forest(forest2,8),"forest two");
const rows2=[condition(forest2,2,(a,b,x,y)=>(x+y)%2),condition(forest2,2,(a,b,x,y)=>(x+y+(a+b>=8?1:0))%2)];
const cycle=[[1,2,3],[2,1,3]];
A(!forest(cycle,7),"reversed pair cycle");
const HA=histogram(cycle,6,(a,b,x,y)=>(x+y)%6), HN=histogram(cycle,6,(a,b,x,y)=>S3(x,y));
const witness="0,0,0,0,0,1,";
A(!HA.has(witness)&&HN.get(witness).count===18,"cycle separation witness probability 1/72");
function quotientRows(N){const R=[];for(let a=0;a<N;a++)for(let b=0;b<N;b++)R.push([a,b,(a+b)%N]);return R;}
const counts=[];
for(const [N,q] of [[4,3],[7,2],[9,2],[25,2]]){
 const R=quotientRows(N);let bad=0,total=0;
 A(R.filter(r=>new Set(r).size<3).length===3*N-2,"one-row overlap");
 const rec=(k,z)=>{if(!k){total++;if(!forest(z,N))bad++;return;}for(const r of R)rec(k-1,[...z,r]);};
 rec(q,[]);
 let bound=3*q/N;for(let l=2;l<=q;l++)bound+=(6*q/N)**l;
 A(bad/total<=bound,"finite cycle bound");
 counts.push({N,q,total,bad});
}
const d8=(i,j)=>{const a=i%4,b=j%4,x=i>>2,y=j>>2;return (a+4+(x?-b:b))%4+4*(x^y);};
function noncomm(n,f){let s=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(f(i,j)!==f(j,i))s++;return s;}
A(noncomm(8,d8)===12&&noncomm(6,S3)===9,"Gustafson witness counts");
console.log({rows6,rows2,cyclePairWitness:"1/72",counts,unorderedNoncomm:{D8:12,S3:9}});
