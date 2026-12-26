'use strict';
function* product(A,i=0,p=[]){if(i===A.length){yield p.slice();return}for(let x of A[i]){p[i]=x;yield* product(A,i+1,p)}}
const levels=[1,2,3,4,5,6,7].map(m=>[0,1,2].filter(i=>m&(1<<i)));
let count=0,actual=0,equal=0,beatsMass=0,beatsCheap=0,totalDrop=0,violations=0;
for(let D of product(Array(4).fill(levels)))for(let w of product(Array(4).fill([1,3]))){
 let forced=Array.from({length:3},()=>[]),mobile=[];D.forEach((d,i)=>d.length===1?forced[d[0]].push(w[i]):mobile.push(i));
 let F=forced.map(a=>a.reduce((s,v)=>s+v,0)),H=forced.map((a,i)=>Math.max(0,2*Math.max(0,...a)-F[i])),base=H.reduce((s,v)=>s+v);
 let G=mobile.map(i=>[0,1,2].map(y=>D[i].includes(y)?Math.max(0,w[i]-F[y]-H[y]):0));
 let row=G.reduce((s,a)=>s+Math.max(...a),0),col=[0,1,2].reduce((s,y)=>s+Math.max(0,...G.map(a=>a[y])),0),cheap=base+Math.min(row,col);
 let tiers=[...new Set(G.flat().filter(v=>v>0))].sort((a,b)=>a-b),prev=0,upper=base;
 // Enumerate all reachable subsets of labels at each threshold; not the author's augmenting-path routine.
 for(let t of tiers){let S=new Set([0]);for(let a of G){let R=new Set(S);for(let m of S)for(let y=0;y<3;y++)if(a[y]>=t&&!(m>>y&1))R.add(m|1<<y);S=R}let k=Math.max(...[...S].map(m=>[0,1,2].reduce((s,y)=>s+(m>>y&1),0)));upper+=(t-prev)*k;prev=t;}
 upper=Math.min(upper,cheap);let v=0;
 for(let reply of product(D)){let bins=Array.from({length:3},()=>[]);reply.forEach((y,i)=>bins[y].push(w[i]));let sc=bins.reduce((s,a)=>s+Math.max(0,2*Math.max(0,...a)-a.reduce((s,w)=>s+w,0)),0);v=Math.max(v,sc);actual++}
 if(v>upper||upper>cheap)violations++;count++;equal+=+(v===upper);beatsMass+=+(upper<w.reduce((s,w)=>s+w,0));beatsCheap+=+(upper<cheap);totalDrop+=cheap-upper;
}
if(violations||count!==38416||actual!==331776||equal!==14268||beatsMass!==33520||beatsCheap!==4396||totalDrop!==4408)throw Error(JSON.stringify({count,actual,equal,beatsMass,beatsCheap,totalDrop,violations}));console.log(JSON.stringify({count,actual,equal,beatsMass,beatsCheap,totalDrop,violations}));
