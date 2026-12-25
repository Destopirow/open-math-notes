'use strict';
const fs=require('fs'),J=require('./results.json'),I=require('./screen-input.json'),assert=(b,s)=>{if(!b)throw Error(s)},eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),wt=t=>[362880,40320,5040,720,120,24,6,2,1,1][t.length],sum=a=>a.reduce((x,y)=>x+y,0),F=[1];for(let i=1;i<=10;i++)F.push(i*F.at(-1));
const shape=Array.from({length:256},(_,m)=>{let r=Array(7).fill(0);for(let k=1;k<=8;k++){let n=0;for(let j=0;j+k<=8;j++)if(((m>>j)&((1<<k)-1))===((1<<k)-1))n++;r[k-1]=n;}return r.join(',')});
// independent contracted-path census, using undirected union-find to reject cycles (degree constraints separately)
let counts=Array.from({length:10},()=>Array(31).fill(0)),n=0;
function check(q,s){let e=[],idx=[];for(let j=0;j<8;j++){let a=q[j]*10+q[j+1];if(!e.includes(a))e.push(a);idx.push(e.indexOf(a))}let M=1<<e.length,A=new Float64Array(M);
 for(let mask=0;mask<M;mask++){let parent=Array.from({length:10},(_,j)=>j),out=0,ins=0,k=0,v=0,ok=true;function find(x){while(parent[x]!==x)x=parent[x];return x}
 for(let j=0;j<e.length;j++)if(mask>>j&1){let a=Math.floor(e[j]/10),b=e[j]%10;if((out>>a&1)||(ins>>b&1)||find(a)===find(b)){ok=false;break}out|=1<<a;ins|=1<<b;parent[find(a)]=find(b);k++}
 if(!ok)continue;for(let j=0;j<10;j++)v+=(out|ins)>>j&1;for(let l=v;l<=9;l++)A[mask]+=F[10-v]/F[l-v]/F[10-l]*F[l-k];}
 // Möbius by subtracting all exact strict supermasks in descending cardinality/number order.
 for(let mask=M-1;mask>=0;mask--){let free=(M-1)^mask;for(let z=free;z;z=(z-1)&free)A[mask]-=A[mask|z];assert(A[mask]>=0&&Number.isInteger(A[mask]),'counts');}
 assert(sum(A)===6235301,'injections');let H=new Set;for(let mask=0;mask<M;mask++)if(A[mask]){let z=0;for(let j=0;j<8;j++)z|=(mask>>idx[j]&1)<<j;H.add(shape[z]);}counts[s][H.size]++;n++;
}
function dfs(q,s){if(q.length===9){check(q,s);return}for(let j=0;j<=s;j++)dfs([...q,j],Math.max(s,j+1))}dfs([0],1);
assert(n===21147&&eq(counts,J.law.count),'pattern counts');
const support=[];for(let m=1;m<1023;m++){let d=[];for(let j=0;j<10;j++)if(m>>j&1)d.push(j);support.push([m,d.length]);}
let totals=[0,0,0,0],rows=new Map(J.screenRows.map(r=>[r[0],r])),minCounts={};
function prefix(a){a.sort((a,b)=>b-a);let p=[0];for(let x of a)p.push(p.at(-1)+x);return p}
for(let [id,C,b,mult]of I){let w=C.map(wt),W=sum(w),wp=prefix(w.slice()),labels=C.map(t=>{let v=[];for(let j=1;j<t.length;j++)v.push([+t[j-1],+t[j]]);return v}),r=[0,0,0,0],high=0,min=10,all=0;
 for(let [mask,s]of support){let B=new Map;for(let i=0;i<C.length;i++){let q=labels[i].filter(([a,b])=>(mask>>a&mask>>b&1)).map(([a,b])=>10*a+b).sort((a,b)=>a-b).join(',');let a=B.get(q)||[0,0];a[0]+=w[i];a[1]=Math.max(a[1],w[i]);B.set(q,a)}
 let v=[...B.values()],hp=prefix(v.map(x=>x[1])),vp=prefix(v.map(x=>Math.max(0,2*x[1]-x[0]))),sv=vp.at(-1);
 for(let k=1;k<=30;k++){let N=counts[s][k]*F[s];if(!N)continue;all+=N;let u=k>=v.length?sv:Math.max(vp[k-1],2*hp[k]-W),sh=k>=C.length?W:Math.max(wp[k-1],2*wp[k]-W);
 r[0]+=u<=b?N:0;r[1]+=sh<=b?N:0;r[2]+=sv<=b?N:0;r[3]+=sh<=b||sv<=b?N:0;if(u>b)min=Math.min(min,s);high=Math.max(high,u);}
 }
 assert(all===1e9&&eq([id,...r,high,min],rows.get(id)),'screen '+id);r.forEach((x,i)=>totals[i]+=x*mult);minCounts[min]=(minCounts[min]||0)+mult;
}
assert(eq(totals,J.screenTotals),'screen totals');
let hull={},fractional=0,finite=0,impossible=0;
for(let [k,o,r]of J.cases)if(r){let a=r.best;finite+=a.filter(x=>x!==null).length;impossible+=a.filter(x=>x===null).length;
 // collect slope attained as unique maximum on an open subinterval in x>1 by testing each line's feasible open interval
 let ranges=[];for(let j=0;j<a.length;j++)if(a[j]!==null){let lo=1,hi=Infinity;for(let k=0;k<a.length;k++)if(j!==k&&a[k]!==null){let t=(a[k]-a[j])/(j-k);if(k<j)lo=Math.max(lo,t);else hi=Math.min(hi,t)}if(lo<hi)ranges.push([j,lo,hi]);}hull[ranges.length]=(hull[ranges.length]||0)+1;if(ranges.some(x=>x[1]>1&&!Number.isInteger(x[1])))fractional++;}
assert(eq(hull,J.diag.br)&&fractional===J.diag.fracCount&&finite===539&&impossible===3,'hull');
let S={n,counts,totals,minCounts,hull,fractional,finite,impossible};fs.writeFileSync('independent-screen.json',JSON.stringify(S,null,2));console.log(S);
