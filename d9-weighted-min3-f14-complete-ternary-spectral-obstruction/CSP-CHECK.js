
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

const par=Array.from({length:256},(_,x)=>{let p=0;while(x){x&=x-1;p^=1}return p});
let hyper=[],flat=[];
for(let d=1;d<32;d++)for(let a=0;a<2;a++){let m=0;for(let x=0;x<32;x++)if(par[x&d]===a)m|=1<<x;hyper.push(m>>>0)}
for(let d=1;d<32;d++)for(let e=d+1;e<32;e++)if((d^e)>e)for(let a=0;a<2;a++)for(let b=0;b<2;b++){let m=0;for(let x=0;x<32;x++)if(par[x&d]===a&&par[x&e]===b)m|=1<<x;flat.push(m>>>0)}
function partitions(F,limit=50){
let Z=Array.from({length:256},(_,k)=>k).filter(k=>k===0||F.reduce((s,x)=>s+1-2*par[k&x],0)%3===0),out=[],h={};
dualRREF(5,F,(B,f)=>{let a=Array.from({length:32},()=>[]);for(let k of Z){let u=B.reduce((s,b,i)=>s|par[k&b]<<i,0);a[u].push(k)}let E=0,M=0;for(let i=0;i<32;i++){if(!a[i].length)E|=1<<i;if(a[i].length===1)M|=1<<i}if(!E||!M||hyper.some(k=>(E&~k)===0&&!(M&k)))return;
let C=flat.filter(k=>(E&~k)===0&&!(M&k));h[C.length]=(h[C.length]||0)+1;
if(out.length<limit||C.length<out[out.length-1].C.length){out.push({B,a,E:E>>>0,M:M>>>0,C});out.sort((x,y)=>x.C.length-y.C.length);if(out.length>limit)out.pop()}
});return {out,h}}
function rowOptions(part){
let S=[0];for(let b of part.B)S=S.concat(S.map(x=>x^b));let V=[];for(let i=0;i<8;i++){let d=1<<i;if(!S.includes(d)){V.push(d);S=S.concat(S.map(x=>x^d))}}if(V.length!==3)throw Error('complement');
let rows=part.a.map(A=>{let freq=A.map(k=>V.reduce((s,b,i)=>s|par[k&b]<<i,0));let masks=new Set();if(!freq.length){masks.add(255);return [...masks]}for(let t=0;t<(1<<(freq.length-1));t++){let m=0;for(let x=0;x<8;x++){let sum=1-2*par[freq[0]&x];for(let i=1;i<freq.length;i++)sum+=(1-2*par[freq[i]&x])*(t>>(i-1)&1?-1:1);if(sum%3===0)m|=1<<x}masks.add(m)}return [...masks]});return {V,rows}
}
function checkFive(part){
let {V,rows}=rowOptions(part),D=part.C,n=D.length,sets=[];
for(let m=0;m<256;m++){let sz=0;for(let t=m;t;t&=t-1)sz++;if(sz!==5)continue;let best=m;for(let v=1;v<8;v++){let q=0;for(let x=0;x<8;x++)if(m>>x&1)q|=1<<(x^v);if(q<best)best=q}if(m===best)sets.push(m)}
let results=[],nodes=0;
for(let m of sets){let P=Array.from({length:8},(_,i)=>m>>i&1?i:-1).filter(i=>i>=0),can=Array.from({length:6},()=>Array(32).fill(0));
for(let d=1;d<=5;d++)for(let b=0;b<32;b++){let v=0;for(let r of rows[b]){let q=0;for(let i=0;i<d;i++)q|=((r>>P[i])&1)<<i;v|=1<<q}can[d][b]=v>>>0}
let z=new Uint8Array(32),choices=[],yes=null;
function dfs(d){nodes++;if(d===5){yes=choices.slice();return true}for(let j=0;j<n;j++){let F=D[j],ok=true;for(let b=0;b<32;b++){let q=z[b]|(((F>>>b)&1)<<d);if(!(can[d+1][b]>>>q&1)){ok=false;break}}if(!ok)continue;for(let b=0;b<32;b++)z[b]|=((F>>>b)&1)<<d;choices.push(j);if(dfs(d+1))return true;choices.pop();for(let b=0;b<32;b++)z[b]&=(1<<d)-1}return false}
dfs(0);results.push({m,P,yes});if(yes)return {yes:true,nodes,V,results}
}
return {yes:false,nodes,V,results}
}
