/* Self-contained finite verification for the specified rank-seven inner-carrier branch. */
{
const seq=n=>Array.from({length:n},(_,i)=>i);
function* comb(m,k,p=0){if(!k){yield [];return}for(let i=p;i<=m-k;i++)for(let r of comb(m,k-1,i+1))yield[i,...r]}
function odd(A,B,N){let n=0;for(let j=0;j<N;j++){let v=0;for(let a of A)if(B.has(a^j))v^=1;n+=v}return n}
let low=[],rank5=[],quad=[],eight={tested:0,ok:0,bad:0};
for(let z of [3,15]){let A=[0,1,2,4,8,z],mins=[99,99],hits=[];
for(let b=1;b<65536;b++){let B=new Set(seq(16).filter(x=>b&1<<x)),k=B.size;if(k%2===0&&k!==2)continue;let j=k===2?1:0;mins[j]=Math.min(mins[j],odd(A,B,16));}
for(let t of comb(15,3)){let B=[0,...t.map(x=>1+x)];if(odd(A,new Set(B),16)===0)hits.push(B);}
low.push({z,mins,quads:hits.length,nonPlane:hits.filter(a=>a.reduce((s,x)=>s^x,0)).length});if(z===3)quad=hits;}
for(let k=1;k<=5;k++){let min=99,N=0;for(let t of comb(31,k-1)){N++;min=Math.min(min,odd([0,1,2,4,8,16],new Set([0,...t.map(x=>x+1)]),32));}rank5.push([k,N,min]);}
for(let k=1;k<=4;k++)for(let t of comb(15,k-1)){let B=[0,...t.map(x=>x+1)],T=new Set(B),C=seq(16).filter(j=>[0,1,2,4,8].reduce((z,a)=>z^ +T.has(a^j),0));eight.tested++;if(k+C.length===8){eight.ok++;eight.bad+=+(B.concat(C.map(x=>x+16)).reduce((z,x)=>z^x,0)!==0)}}
let physical=[];
for(let r of [2,3]){let n=1<<r,A=r===2?[0,1,2]:[0,1,2,3+n,4],a=new Array(n).fill(0);for(let z of A)a[z%n]+=z<n?1:-1;let Yinv=[];for(let k=0;k<3**n;k++){let m=k,y=seq(n).map(()=>{let a=m%3;m=(m-a)/3;return a===2?-1:a});let z=seq(n).map(i=>a.reduce((s,v,j)=>s+v*y[i^j],0));if(z.some(t=>t%3))continue;Yinv.push([y,z.map(x=>x/3)]);}
let matches=0,physicalOK=0;for(let h of comb(2*n+2,3)){let J=h.map((x,j)=>x-j),ji=seq(n).map(i=>J.filter(x=>x===i).length-J.filter(x=>x===i+n).length);for(let [y,z] of Yinv){if(!z.every((v,i)=>v===ji[i]))continue;matches++;let S=y.flatMap((v,i)=>v?[i+(v<0?n:0)]:[]);if(seq(2*n).every(x=>A.filter(k=>S.includes(k^x)).length<=1+3*J.filter(k=>k===x).length))physicalOK++;}}
physical.push({r,matches,physicalOK});}
if(JSON.stringify(low.map(r=>[r.mins,r.quads,r.nonPlane]))!==JSON.stringify([[[6,4],3,0],[[6,8],15,0]])||JSON.stringify(rank5)!==JSON.stringify([[1,1,6],[2,31,8],[3,465,10],[4,4495,8],[5,31465,6]])||JSON.stringify(quad)!==JSON.stringify([[0,1,12,13],[0,2,12,14],[0,3,12,15]])||JSON.stringify(eight)!==JSON.stringify({tested:576,ok:45,bad:0})||JSON.stringify(physical.map(x=>[x.matches,x.physicalOK]))!==JSON.stringify([[0,0],[128,0]]))throw Error("low budget coverage");console.log(JSON.stringify({low,rank5,quad,eight,physical}));
}
{
const R=[0,1,2,4,8,16,32],lo=[],hi=[],counts=Array(7).fill(0),accepted=Array(7).fill(0),ranks={};
for(let i=0;i<64;i++){let l=0,h=0;for(let a of R){let d=i^a;if(d<32)l|=1<<d;else h|=1<<(d-32);}lo.push(l);hi.push(h);}
function pc(n){n-=(n>>>1)&0x55555555;n=(n&0x33333333)+((n>>>2)&0x33333333);return Math.imul((n+(n>>>4))&0x0f0f0f0f,0x01010101)>>>24;}
const B=[0];function walk(i,l,h){let k=B.length;counts[k]++;if(k+pc(l)+pc(h)===12){accepted[k]++;let seen=new Set([0]);let Q=B.slice();for(let x=0;x<64;x++)if((x<32?l>>x:h>>(x-32))&1)Q.push(x+64);for(let x of Q)if(!seen.has(x))for(let u of [...seen])seen.add(u^x);ranks[seen.size]=(ranks[seen.size]??0)+1;}
if(k===6)return;for(let u=i;u<64;u++){B.push(u);walk(u+1,l^lo[u],h^hi[u]);B.pop();}}
walk(1,lo[0],hi[0]);if(counts.join()!=="0,1,63,1953,39711,595665,7028847"||accepted.join()!=="0,0,21,0,0,0,42"||JSON.stringify(ranks)!=='{"64":63}')throw Error("slice coverage");console.log(JSON.stringify({counts,accepted,ranks}));
}
