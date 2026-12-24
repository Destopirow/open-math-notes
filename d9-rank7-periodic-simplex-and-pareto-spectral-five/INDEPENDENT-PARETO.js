function verify6(Fs,rows,remaining){
const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};
let N=1+2*64+4*2016+8*41664;
let U=Array.from({length:6},()=>new Uint32Array(N)),col=[];
for(let x=0;x<64;x++){let C=[0,0,0,0];for(let k=0;k<64;k++)C[par(x&k)*2+(k>>5)]|=1<<(k&31);col.push(C.map(x=>x>>>0))}
function vadd(a,b){let R=[];for(let q=0;q<2;q++)R[q]=((a[q]&~(b[q]|b[q+2]))|(b[q]&~(a[q]|a[q+2]))|(a[q+2]&b[q+2]))>>>0;for(let q=0;q<2;q++)R[q+2]=((a[q+2]&~(b[q]|b[q+2]))|(b[q+2]&~(a[q]|a[q+2]))|(a[q]&b[q]))>>>0;return R}
let index=0;function save(s,a){for(let x of s)U[x>=32?1:0][index]|=1<<(x&31);for(let j=0;j<4;j++)U[j+2][index]=a[j];index++}
function neg(a){return [a[2],a[3],a[0],a[1]]}function gen(s,p,a){save(s,a);if(s.length===3)return;for(let i=p;i<64;i++){gen(s.concat(i),i+1,vadd(a,col[i]));gen(s.concat(i),i+1,vadd(a,neg(col[i])))}}
gen([],0,[0,0,0,0]);if(index!==N)throw Error("partials");
let out=[],seen=new Set;
for(let r of rows){if(!remaining.includes(r.i)||seen.has(r.i))throw Error("source");seen.add(r.i);if(!r.cert){out.push({i:r.i,type:"UNKNOWN"});continue}let B=r.cert.B,span=[0];for(let b of B){if(span.includes(b))throw Error("basis");span=span.concat(span.map(x=>x^b))}if(span.length!==64)throw Error("rank");
let h=Array(256).fill(0);for(let x of Fs[r.i].F)h[x]=1;for(let s=1;s<256;s*=2)for(let j=0;j<256;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}
let sizes=Array(64).fill(0),z=0;for(let q=0;q<256;q++)if(q===0||h[q]%3===0){sizes[B.reduce((u,b,i)=>u+(par(q&b)<<i),0)]++;z++}if(z!==r.z)throw Error("Z");let E=[0,0],M=[0,0];for(let q=0;q<64;q++){if(sizes[q]===0)E[q>>5]|=1<<(q&31);else if(sizes[q]===1)M[q>>5]|=1<<(q&31)}E=E.map(x=>x>>>0);M=M.map(x=>x>>>0);if(!M.some(x=>x)||E.join()!=r.cert.E.join()||M.join()!=r.cert.M.join())throw Error("E/M");
let heads=new Map(),next=new Int32Array(N).fill(-1),comparisons=0,disjoint=0;
const key=(i,flip)=>{let a=(flip?4:2),b=(flip?2:4);return [(U[a][i]&E[0])>>>0,(U[a+1][i]&E[1])>>>0,(U[b][i]&E[0])>>>0,(U[b+1][i]&E[1])>>>0].join(":")};
for(let i=0;i<N;i++){for(let j=heads.get(key(i,true))??-1;j>=0;j=next[j]){comparisons++;if((U[0][i]&U[0][j])||(U[1][i]&U[1][j]))continue;disjoint++;let ok=true;for(let q=0;q<2;q++){let a=U[q+2][i],b=U[q+4][i],c=U[q+2][j],d=U[q+4][j];let zero=(a&d)|(b&c)|~(a|b|c|d);if(zero&M[q]){ok=false;break}}if(ok)throw Error("found actual weight<=6 "+r.i)}
let k=key(i,false);next[i]=heads.get(k)??-1;heads.set(k,i)}
out.push({i:r.i,type:"NO",comparisons,disjoint,keys:heads.size})
}
if(seen.size!==remaining.length)throw Error("coverage");return {N,out,NO:out.filter(x=>x.type==="NO").length,unknown:out.filter(x=>x.type==="UNKNOWN").map(x=>x.i)}
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));
const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);
const meta=read(".","D9-F14-RANK7-LOCAL6-PARETO-META.json"),rows=meta.shards.flatMap(n=>read(".",n)),remaining=read(old,"INDEPENDENT-DEEP-RESULTS.json").output.filter(x=>x.type==="UNKNOWN").map(x=>x.i);console.log(JSON.stringify(verify6(Fs,rows,remaining),null,2));
