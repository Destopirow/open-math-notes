'use strict';
const J=require('./results.json');
const assert=(b,s)=>{if(!b)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),digits='0123456789',rev=t=>[...t].reverse().join('');
function aut(C){let S=new Set(C),a=C[0],G=[];for(let t of C)for(let r of [false,true]){let p=[...digits],v=r?rev(t):t;for(let i=0;i<a.length;i++)p[+a[i]]=v[i];let m=C.map(s=>{let x=[...s].map(d=>p[+d]).join('');return C.indexOf(r?rev(x):x)});if(m.every(x=>x>=0))G.push([p.join(''),r,m])}return G;}
function reply(t,q){let a=[];for(let l=2;l<=9;l++){let z=0;for(let i=0;i+l<=9;i++)z+=t.includes(q.slice(i,i+l));a.push(z)}return a.join(',')}
function score(C,col,q){let M=new Map;C.forEach((t,i)=>{let r=reply(t,q);M.set(r,M.has(r)?-1:i)});let v=[0,0];for(let i of M.values())if(i>=0)v[col[i]]++;return v}
for(let [i,[k,F]]of J.classes.entries()){let C=k.split(','),G=aut(C),N=C.length,col=Array(N),orbs=[];assert(G.length>1&&G.every(([p,r,m])=>!r&&(p===digits||m.every((x,j)=>x!==j))),'group');for(let j=0;j<N;j++)if(col[j]===undefined){let a=[...new Set(G.map(g=>g[2][j]))].sort((a,b)=>a-b);for(let x of a)col[x]=orbs.length%2;orbs.push(a)}assert(eq(orbs,F.orbs),'orbits');for(let [r,b,q]of F.points)assert(eq(score(C,col,q),[r,b]),'witness');
 console.log(i,N,F.points.length,G.length,...F.points.flatMap(p=>p.slice(0,2)),...C.map((t,j)=>col[j]+t),...G.map(g=>g[0]));}
