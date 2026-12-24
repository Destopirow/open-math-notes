function verifyContainment(Fs,Q){
const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p};
function search(A,B){
const a=new Uint8Array(128),b=new Uint8Array(128);for(let x of A)a[x]=1;for(let x of B)b[x]=1;
let span=[0],basis=[],req=[];
for(;;){let best=-1,bestN=-1;for(let x=127;x>=1;x--)if(a[x]&&!span.includes(x)){let n=0;for(let y of span)n+=a[x^y];if(n>bestN){best=x;bestN=n}}if(best<0)break;basis.push(best);let r=[];for(let j=span.length-1;j>=0;j--)if(a[best^span[j]])r.push(j);req.push(r.filter(x=>x!==0));span=span.concat(span.map(x=>x^best))}
if(A.some(x=>!span.includes(x)))throw Error("span");
const T=new Uint8Array(128),used=new Uint8Array(128);used[0]=1;let nodes=0,checks=0;
function dfs(d){nodes++;if(d===basis.length)throw Error("unexpected GL embedding");let n=1<<d;
for(let y of B){if(used[y])continue;checks++;let ok=true;for(let j of req[d])if(!b[y^T[j]]){ok=false;break}if(!ok)continue;for(let j=0;j<n;j++){let z=y^T[j];T[j+n]=z;used[z]=1}dfs(d+1);for(let j=n;j<2*n;j++)used[T[j]]=0}
}dfs(0);return {basis,nodes,checks,yes:false}}
let out=[];for(let i of [356,772]){let f=Fs[i].F,B=Array.from({length:127},(_,j)=>j+1).filter(k=>f.reduce((s,x)=>s+1-2*par(k&x),0)%3===0),rows=[];for(let q of Q)if(q.A.length<=B.length){let r=search(q.A,B);rows.push({rank:q.rank,i:q.i,z:q.z,...r})}out.push({i,B:B.length,rows})}return out
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);
const Q=read(".","D9-PURE-ODD-Q13-SPECTRAL-GL-CONTAINMENT-RESULTS-356-772.json").all.filter(x=>x.z>=60);console.log(JSON.stringify(verifyContainment(Fs,Q),null,2));
