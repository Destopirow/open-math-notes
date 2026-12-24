function highInfo(Fs,ids){
const mod=x=>(x%3+3)%3,par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},pop=x=>{x>>>=0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24};
let out=[];for(let i of ids){let h=Array(128).fill(0);for(let f of Fs[i].F)h[f]=1;for(let s=1;s<128;s*=2)for(let j=0;j<128;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}
let freq=Array.from({length:127},(_,j)=>j+1).filter(j=>h[j]%3===0),k=freq.length,E=Array.from({length:128},(_,x)=>freq.map(b=>par(x&b)?2:1)),I=[],reduced=[];
for(let t=0;t<128;t++){let x=t^(t>>1);let v=E[x].slice();for(let [j,w]of reduced){let a=v[j];if(a)for(let q=0;q<k;q++)v[q]=mod(v[q]-a*w[q])}let j=v.findIndex(x=>x);if(j<0)continue;let a=v[j];v=v.map(x=>mod(x*a));reduced.push([j,v]);I.push(x);if(I.length===k)break}
if(I.length!==k)throw Error("rank");let A=I.map((x,i)=>[...E[x],...Array.from({length:k},(_,j)=>+(i===j))]);for(let j=0;j<k;j++){let a=A.findIndex((r,l)=>l>=j&&r[j]);if(a<0)throw Error("inverse");[A[a],A[j]]=[A[j],A[a]];let b=A[j][j];A[j]=A[j].map(x=>mod(x*b));for(let l=0;l<k;l++)if(l!==j){let b=A[l][j];if(b)A[l]=A[l].map((x,q)=>mod(x-b*A[j][q]))}}
let inv=A.map(r=>r.slice(k)),base=E.map(r=>mod(2+r.reduce((s,x,j)=>s+x*inv[j].reduce((a,b)=>a+b,0),0))),g=Array.from({length:k},(_,j)=>E.map(r=>mod(r.reduce((s,x,l)=>s+x*inv[l][j],0))));if(I.some(x=>base[x]!==0)||g.some((v,j)=>I.some((x,l)=>v[x]!==+(l===j))))throw Error("basis");
let J=Array.from({length:128},(_,x)=>x).filter(x=>!I.includes(x));if(J.length>64)throw Error("too long");function masks(v){let m=new Uint32Array(4);for(let j=0;j<J.length;j++){let d=v[J[j]];if(d)m[(d-1)*2+(j>>5)]|=1<<(j&31)}return m}
let init=masks(base),gs=g.map(masks),bound=Math.floor(13*k/128),nodes=0,hist={},solutions=0;
const a0=gs.map(x=>x[0]),a1=gs.map(x=>x[1]),a2=gs.map(x=>x[2]),a3=gs.map(x=>x[3]);
function dfs(start,d,p,q,n,m){nodes++;if(!(n|m)){let w=d+pop(p)+pop(q);hist[w]=(hist[w]||0)+1;if(w===13)solutions++}if(d===bound)return;for(let j=start;j<k;j++){let x=a0[j],y=a1[j],z=a2[j],w=a3[j];dfs(j+1,d+1,(p&~(x|z))|(x&~(p|n))|(n&z),(q&~(y|w))|(y&~(q|m))|(m&w),(n&~(x|z))|(z&~(p|n))|(p&x),(m&~(y|w))|(w&~(q|m))|(q&y))}}
dfs(0,0,init[0],init[1],init[2],init[3]);if(solutions)throw Error("high source "+i);out.push({i,k,bound,info:I,nodes,hist,solutions})
}return out}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);
console.log(JSON.stringify(highInfo(Fs,[326,342]),null,2));
