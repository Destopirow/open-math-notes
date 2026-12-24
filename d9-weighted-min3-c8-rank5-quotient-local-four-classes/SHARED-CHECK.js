
function dualRREF(d,F,visit){
const par=Array.from({length:256},(_,x)=>{let p=0;while(x){x&=x-1;p^=1}return p});
const FH=Array.from({length:256},(_,k)=>F.reduce((s,x)=>s+1-2*par[x&k],0));
let cnt=0;
function rec(P,start){if(P.length<d){for(let i=start;i<=8-(d-P.length);i++)rec(P.concat(i),i+1);return}
let free=[];for(let r=0;r<d;r++)for(let b=P[r]+1;b<8;b++)if(!P.includes(b))free.push([r,b]);
for(let m=0;m<(1<<free.length);m++){let B=P.map(x=>1<<x);for(let a=0;a<free.length;a++)if(m>>a&1)B[free[a][0]]|=1<<free[a][1];let chars=[0];for(let b of B)chars=chars.concat(chars.map(x=>x^b));visit(B,chars.map(x=>FH[x]));cnt++}}
rec([],0);return cnt}
function invWalsh(f){let N=f.length,a=f.slice();for(let h=1;h<N;h*=2)for(let i=0;i<N;i+=2*h)for(let j=i;j<i+h;j++){let t=a[j],u=a[j+h];a[j]=t+u;a[j+h]=t-u}if(a.some(x=>x%N||x<0))throw Error('actual inverse');return a.map(x=>x/N)}
function affineMaps(d){let N=1<<d,out=[];function rec(g){if(g.length===N){for(let x=0;x<N;x++)out.push(g.map(y=>y^x));return}for(let x=1;x<N;x++)if(!g.includes(x))rec(g.concat(g.map(y=>y^x)))}rec([0]);return out}
function key(A){return A.reduce((s,x)=>15*s+x,0)}
function canon(A,maps){let low=Infinity,arr=null,M=null;for(let map of maps){let a=map.map(i=>A[i]),k=key(a);if(k<low){low=k;arr=a;M=map}}return {key:low,A:arr,M}}
function classify(d,flags,reps){let maps=affineMaps(d),groups=new Map(),cache=new Map(),stats=[];
for(let fi of reps){let F=flags[fi].A.concat(flags[fi].T.map(x=>x+128)),all=0,yes=0,used=new Set();dualRREF(d,F,(B,f)=>{all++;if(d===3&&f.slice(1).every(x=>x%3))return;yes++;let A=invWalsh(f),raw=key(A),r=cache.get(raw);if(!r){r=canon(A,maps);cache.set(raw,r)}let g=groups.get(r.key);if(!g){g={A:r.A,counts:{},witness:{fi,B,f,map:r.M}};groups.set(r.key,g)}g.counts[fi]=(g.counts[fi]||0)+1;used.add(r.key)});
stats.push({fi,all,yes,classes:used.size})}
return {stats,groups:[...groups.values()],cache:cache.size,maps:maps.length}
}

function localChart(constraints){
let cs=constraints.filter(q=>q.B.length>=2&&q.K<8*q.B.length).map(q=>({K:q.K,B:q.B.map(x=>x^q.B[0])}));
cs.sort((a,b)=>{let score=q=>q.B.length===2?(q.K<=4?-100:q.K<=8?-80:-50):q.K/(8*q.B.length);return score(a)-score(b)||a.B.length-b.B.length||a.K-b.K});
let map=new Map([[0,0]]);
for(let c of cs)for(let d of c.B)if(!map.has(d)){let bit=map.size;for(let [x,i]of [...map])map.set(x^d,i^bit)}
let rank=Math.log2(map.size);if(rank>5)throw Error('rank');
return {rank,cs:cs.map(c=>({K:c.K,B:c.B.map(x=>map.get(x)).sort((a,b)=>a-b)}))}
}
function makeLocalSolver(C){
let costs=new Map(),km=Array.from({length:15},(_,x)=>{let k=x&1;while(2+3*k<x)k+=2;return k});
function cost(B){let mask=0;for(let x of B)mask|=1<<x;mask>>>=0;let v=costs.get(mask);if(v!==undefined)return v;let X=new Uint8Array(32);for(let x of B)for(let c of C)X[x^c]++;v=X.reduce((s,x)=>s+km[x],0);costs.set(mask,v);return v}
return function solve(chart){
let image=new Int8Array(32).fill(-1);image[0]=0;let span=[0],used=1,nodes=0,example=null;
function rec(t){
nodes++;if(t===chart.cs.length){example=Array.from(image);return true}
let q=chart.cs[t],d=q.B.find(x=>image[x]<0);
if(d===undefined){if(cost(q.B.map(x=>image[x]))>q.K)return false;return rec(t+1)}
let old=span.slice(),oldused=used;
for(let y=1;y<32;y++)if(!(oldused>>>y&1)){
let add=[];for(let x of old){let z=x^d,w=image[x]^y;image[z]=w;used|=1<<w;add.push(z)}
span=old.concat(add);if(rec(t))return true;for(let z of add)image[z]=-1;span=old;used=oldused
}
return false
}
return {yes:rec(0),nodes,example}
}}
function classifyCharts(flags,reps,groups,join,Cs,selectedIds){
let maps=affineMaps(3),targets=new Map(),rawCache=new Map(),shapeFilter=new Set();
for(let id of selectedIds){let A=groups[id].A;targets.set(key(A),id);shapeFilter.add(A.slice().sort((a,b)=>a-b).join(','))}
let joins=new Map();for(let r of join)if(selectedIds.includes(r.i)){let a=joins.get(r.i)||[];a.push(r);joins.set(r.i,a)}
let memo=Cs.map(()=>new Map()),solvers=Cs.map(c=>makeLocalSolver(c.C)),stats={},examples=[];
for(let fi of reps){let F=flags[fi].A.concat(flags[fi].T.map(x=>x+128));let par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
dualRREF(3,F,(B,f)=>{let A=invWalsh(f);if(!shapeFilter.has(A.slice().sort((a,b)=>a-b).join(',')))return;let raw=key(A),r=rawCache.get(raw);if(!r){r=canon(A,maps);rawCache.set(raw,r)}let id=targets.get(r.key);if(id===undefined)return;
let fibers=Array.from({length:8},()=>[]);for(let x of F){let q=B.reduce((s,b,i)=>s|par(x&b)<<i,0);fibers[q].push(x)}fibers=r.M.map(i=>fibers[i]);if(fibers.some((a,i)=>a.length!==groups[id].A[i]))throw Error('fiber alignment');let st=stats[id]||(stats[id]={projections:0,profiles:0,unique:0,yes:0,nodes:0,byC:{}});
st.projections++;
for(let J of joins.get(id)||[])for(let p of J.profiles){let q=localChart(fibers.map((B,i)=>({B,K:2*p.arrays[1][i]}))),k=JSON.stringify(q),s=memo[J.j].get(k);st.profiles++;
if(!s){s=solvers[J.j](q);memo[J.j].set(k,s);st.unique++;st.nodes+=s.nodes}
if(s.yes){st.yes++;st.byC[J.j]=(st.byC[J.j]||0)+1;if(examples.length<100)examples.push({id,fi,B,map:r.M,j:J.j,profile:p,chart:q,orientation:s.example})}
}
})
}
return {stats,examples,memo:memo.map(m=>m.size)}
}
