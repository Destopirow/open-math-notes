// Independent proof checks; no author source or files.
function macro(){
let ret=[];function two(a,b,x){return a[0]*b[x]+a[1]*b[x^1];}
for(let g of [0,1]){let G=g?[1,1]:[2,0],C=[8,1],counts=[0,0,0,0],P={};for(let a of [1,3,5,7,9,11])for(let l=0;l<=6;l++)for(let u=0;u<=13;u++){
let A=[a,11-a],L=[l,6-l],U=[u,13-u],B=L.map((v,x)=>2*v+C[x]);
let vals=[
B.map((_,x)=>two(A,B,x)+2*two(G,U,x)-128),
B.map((_,x)=>two(L,U,x)+2*two(U,C,x)+two(A,G,x)-128),
B.map((_,x)=>two(L,L,x)+two(U,U,x)+4*two(L,C,x)+two(C,C,x)+two(A,A,x)+two(G,G,x)-256-(x?0:37)),
B.map((_,x)=>2*two(A,U,x)+two(G,B,x)-128)];
let ok=true;for(let i=0;i<4;i++){ok=ok&&vals[i].every(n=>n>=0&&n%(i===2?6:3)===0);if(ok)counts[i]++;}
if(ok){let k=a+','+vals[0][0]/3;(P[k]??=[]).push([l,u]);}}
ret.push({g,counts,P});}return ret;}
function cores(){
let Z=[];
for(let r of [2,4,6]){let S=[0,1,2,4,8,16,32,(1<<r)-1],V=Array.from({length:64},(_,i)=>S.reduce((a,x)=>a^(1n<<BigInt(x^i)),0n)),small=new Set([0n]),N=[0,0,0,0,0];
function rec(begin,n,v,fn){if(!n){fn(v);return;}for(let i=begin;i<=64-n;i++)rec(i+1,n-1,v^V[i],fn);}
for(let i=1;i<=3;i++)rec(0,i,0n,v=>{N[i]++;if(!v)throw Error('short kernel');small.add(v);});
rec(1,3,V[0],v=>{N[4]++;if(small.has(v))throw Error('kernel <=7');});
let pc=x=>{let n=0;for(;x;x&=x-1n)n++;return n};
let odd=[];
if(r<6){let i=5,T=S.filter(x=>x<32);let W=Array.from({length:32},(_,i)=>T.reduce((a,x)=>a^(1n<<BigInt(x^i)),0n));for(let a=1;a<32;a++)for(let b=a+1;b<32;b++)odd.push(pc(W[0]^W[a]^W[b]));}
else{for(let a=1;a<64;a++)for(let b=a+1;b<64;b++)odd.push(pc(V[0]^V[a]^V[b]));}
Z.push({r,N,exactShortImages:Math.min(...odd),max:Math.max(...odd)});}
return Z;}
function physical(){
const out={},I=Array.from({length:64},(_,i)=>i), tariff=[0,1,0,1,2,1,2,3,2,3];
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+(x>>>2&0x33333333);return ((((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24);}
for(let r of [2,4,6]){
let K=[0,1,2,4,8,16,32,(1<<r)-1],sh=I.map(x=>K.map(k=>k^x)),A=sh.map(q=>q.reduce(([a,b],x)=>x<32?[a^(1<<x),b]:[a,b^(1<<(x-32))],[0,0]));
let cases=[[1,2],[3,2],[3,4],[5,2],[5,4],[7,4],[7,6],[7,8],[9,8]].map(([i,k])=>({i,k,n:Math.min(i,11-i),cap:i<=5?k:9-k,other:i<=5?9-k:k,stats:[0,0,0,0]}));
for(let n=1;n<=5;n++){let X=[0],V=new Uint8Array(64);for(let z of sh[0])V[z]++;
let active=cases.filter(x=>x.n===n);
function work(l,h){
let base=0,P=[],Q=[];for(let i=0;i<64;i++){base+=tariff[V[i]];(tariff[V[i]+1]<tariff[V[i]]?P:Q).push(i);}
for(let o of active){o.stats[0]++;let m=11-n,min=Math.max(0,m-Q.length,Math.ceil((base+m-o.cap)/2)),max=Math.min(m,P.length);if(min>max)continue;o.stats[1]++;
let Y=[];function partition(F,j,k,a,b,t,g){if(!k){g(a,b,t);return;}for(let z=j;z<=F.length-k;z++){let x=F[z],s=A[x];Y.push(x);partition(F,z+1,k-1,a^s[0],b^s[1],t+1,g);Y.pop();}}
for(let f=min;f<=max;f++)partition(P,0,f,l,h,0,(a,b,t)=>partition(Q,0,m-f,a,b,t,(a,b)=>{
o.stats[2]++;if(pc(a)+pc(b)>o.other)return;o.stats[3]++;
let U=new Uint8Array(64);for(let x of X)U[x]++;for(let y of Y)for(let z of sh[y])U[z]++;
let c=0;for(let j of I)c+=tariff[U[j]];(o.miss??=[]).push([X[1],c]);if(c>o.other)return;throw Error(JSON.stringify({r,o,X,Y,U:Array.from(U)}));
}));
}}
function choose(i,left,l,h){if(!left){work(l,h);return;}for(let j=i;j<=64-left;j++){X.push(j);for(let y of sh[j])V[y]++;choose(j+1,left-1,l^(j<32?1<<j:0),h^(j>=32?1<<(j-32):0));for(let y of sh[j])V[y]--;X.pop();}}
choose(1,n-1,1,0);}
out[r]=cases;}
return out;}
console.log(JSON.stringify({macro:macro(),cores:cores(),terminal:physical()}));