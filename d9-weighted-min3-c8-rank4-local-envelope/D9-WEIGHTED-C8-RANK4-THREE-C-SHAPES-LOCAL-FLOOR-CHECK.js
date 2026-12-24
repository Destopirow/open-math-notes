
function invF(f){let a=f.slice();for(let h=1;h<16;h*=2)for(let i=0;i<16;i+=2*h)for(let j=i;j<i+h;j++){let t=a[j],u=a[j+h];a[j]=t+u;a[j+h]=t-u}if(a.some(x=>x%16||x<0))throw Error("bad inverse");return a.map(x=>x/16)}
function features(A){
let ac=Array.from({length:16},(_,d)=>A.reduce((s,x,i)=>s+x*A[i^d],0));
let sig=A.map((x,i)=>x+":"+A.map((y,j)=>y*256+ac[i^j]).sort((a,b)=>a-b).join(','));
let hist=A.slice().sort((a,b)=>a-b).join(',')+'|'+ac.slice().sort((a,b)=>a-b).join(',')+'|'+sig.slice().sort().join('|');
let n={};for(let s of sig)n[s]=(n[s]||0)+1;
let points=A.map((x,i)=>x?i:-1).filter(i=>i>=0).sort((i,j)=>n[sig[i]]-n[sig[j]]||sig[i].localeCompare(sig[j])||i-j);
let base=points[0],frame=[base],span=[0];for(let x of points)if(!span.includes(x^base)){frame.push(x);span=span.concat(span.map(y=>y^x^base))}
if(frame.length!==5)throw Error('rank');
return {A,ac,sig,hist,frame,span}
}
function equiv4(a,b){
let dst=[],out=null;
function dfs(t,g){if(t===5){out=dst.slice();return true}
let x=a.frame[t];for(let y=0;y<16;y++)if(!dst.includes(y)&&b.sig[y]===a.sig[x]){
if(t&&g.includes(y^dst[0]))continue;
let ng=t?g.concat(g.map(z=>z^y^dst[0])):g;
let base=t?dst[0]:y,good=true;for(let i=0;i<ng.length;i++)if(a.A[a.span[i]^a.frame[0]]!==b.A[ng[i]^base]||a.sig[a.span[i]^a.frame[0]]!==b.sig[ng[i]^base]){good=false;break}
if(!good)continue;dst.push(y);if(dfs(t+1,ng))return true;dst.pop()}
return false}
return dfs(0,[0])?out:null
}

function Ctypes(){
let groups=[],by=new Map(),flat=0,total=0;
for(let mask=0;mask<65536;mask++){let sz=0;for(let t=mask;t;t&=t-1)sz++;if(sz!==8)continue;total++;let S=Array.from({length:16},(_,i)=>mask>>i&1?i:-1).filter(i=>i>=0),span=[0];for(let x of S)if(!span.includes(x^S[0]))span=span.concat(span.map(y=>y^x^S[0]));if(span.length===8){flat++;continue}
let z=features(Array.from({length:16},(_,i)=>mask>>i&1)),g=by.get(z.hist)||[];if(!by.has(z.hist))by.set(z.hist,g);let j=g.find(j=>equiv4(groups[j].feat,z));if(j===undefined){j=groups.length;g.push(j);groups.push({feat:z,S,count:0})}groups[j].count++
}
let km=x=>{let k=x&1;while(2+3*k<x)k+=2;return k};
for(let g of groups){let floor=Array(17).fill(1000),example=Array(17).fill(0);for(let mask=0;mask<65536;mask++){let sz=0,row=new Uint8Array(16);for(let i=0;i<16;i++)if(mask>>i&1){sz++;for(let c of g.S)row[i^c]++}let cost=row.reduce((s,x)=>s+km(x),0);if(cost<floor[sz]){floor[sz]=cost;example[sz]=mask}}g.floor=floor;g.example=example}
return {total,flat,groups:groups.map(g=>({S:g.S,count:g.count,floor:g.floor,example:g.example}))}
}