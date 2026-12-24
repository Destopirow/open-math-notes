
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

function extract(flags,reps,groups,ids){let maps=affineMaps(3),target=new Map(ids.map(i=>[key(groups[i].A),i])),hists=new Set(ids.map(i=>groups[i].A.slice().sort((a,b)=>a-b).join(','))),cache=new Map(),out=[];
for(let fi of reps){let F=flags[fi].A.concat(flags[fi].T.map(x=>x+128)),a=[],n=dualRREF(3,F,(B,f)=>{let A=invWalsh(f);if(!hists.has(A.slice().sort((a,b)=>a-b).join(',')))return;let k=key(A),r=cache.get(k);if(!r){r=canon(A,maps);cache.set(k,r)}let id=target.get(r.key);if(id!==undefined)a.push([id,B,r.M])});if(n!==97155)throw Error('count');out.push({fi,a})}
return out}
