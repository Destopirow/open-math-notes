"use strict";
// Uses ONLY already published signed-hull proof and skylines. Pass their contents.
function audit(raw,sky){
const z=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",z+"return makeEngine(sky)")(sky);
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(JSON.stringify([a,b]));};
const choose=(n,k)=>k<0||k>n?0:E.F[n]/(E.F[k]*E.F[n-k]);const out=[];
for(let r of [6,7,8]){
 const k=r+1,missing=choose(7,r)*E.F[k-1],both=choose(7,r-1)*E.F[k-2],short=choose(8,r)*E.F[r],snap=[];
 // Project real worlds onto positions of the only two relevant digits.
 const types=[];for(let i=0;i<k;i++){types.push([i,-1,missing]);for(let j=0;j<k;j++)if(i!==j)types.push([i,j,both]);}
 let forced;
 for(let w=1;w<=9;w++){
  let hulls=[r,k].map(i=>E.chain(i,9,0,256|(1<<(w-1)),2+(w===9))),memo=[new Map(),new Map()];
  function cap(p,m){if(m===0)return 0n;if(memo[p].has(m))return memo[p].get(m);let H=hulls[p],ii=1;while(H[ii][0]<m)ii++;
   let [j,x]=H[ii-1],[k,y]=H[ii],dd=BigInt(k-j),a=(y-x)*BigInt(m-j);let v=x+(a>0n?(a+dd-1n)/dd:a/dd);memo[p].set(m,v);return v;}
  let best=[0n,0n,0n,0n],witness=[];
  for(let M=0;M<2**w;M++){
   let word=Array.from({length:w},(_,i)=>(M>>i)&1?String(r):"1").join("");
   const Y=Array.from(word).filter(d=>d==="1").length,Yall=w;
   const Rcount=(x,y)=>Array.from({length:w-1},(_,i)=>Number(word.slice(i,i+2)===x+y)).reduce((a,b)=>a+b,0);
   let ab=Rcount("1",String(r)),ba=Rcount(String(r),"1");
   const cuts=w===1?[1]:Array.from({length:w-1},(_,i)=>i+1);
   let h=Array.from({length:3+cuts.length},()=>new Map());
   function enter(l,label,m){h[l].set(label,m+(h[l].get(label)||0));}
   for(let [i,j,m] of types){
    enter(0,j<0?Y:Yall,m);
    const order=j<0?"1":i<j?"1"+r:r+"1";
    enter(1,j===i+1?ab:j===i-1&&j>=0?ba:0,m);
    enter(2,order.length===2&&(i<j?ab:ba)?2:Number([...order].some(d=>word.includes(d))),m);
    cuts.forEach((c,a)=>{
     let x=word.charAt(i)==="1"?i<c?10:1:0;
     let y=j>=0&&word.charAt(j)===String(r)?j<c?10:1:0;
     enter(3+a,x+y,m);});
   }
   for(let i=0;i<h.length;i++){
    let value=cap(0,short)+[...h[i].values()].reduce((s,c)=>s+cap(1,c),0n);
    if(w===2&&word==="1"+r&&i===2)forced=value.toString();
    let mode=Math.min(3,i);if(value>best[mode]){best[mode]=value;witness[mode]=[word,i<3?null:cuts[i-3],[...h[i].values()].sort((a,b)=>a-b)];}}
  }
  snap.push({w,best:best.map(String),witness});
 }
 let top=snap.flatMap(row=>row.best.map((b,i)=>[b,row.witness[i],i])).reduce((a,b)=>BigInt(a[0])>BigInt(b[0])?a:b);
 out.push({r,top,forced});
}
eq(out.map(o=>Number(BigInt(o.top[0])/1000000n)),[1068728,907875,866640]);
eq(out.map(o=>Number(BigInt(o.forced)/1000000n)),[982338,856680,798906]);
return out;
}
const fs=require("node:fs"),crypto=require("node:crypto");
const pins=["261341f5dab79c5278909a1b086ff1a7f5ba41b2","c6bf7e0e8f91147ffce171fc2c0469ccb51be52b","a00c8640100d05012432b5c8f6e4a1cbef2e5997","f67c77a0caaf96214ad557699fcac46a65ccb16a"];
if(process.argv.length!==6)throw Error("pass four pinned team proof files, verifier then skylines 1..3");
const [src,...parts]=process.argv.slice(2).map((f,i)=>{
 const b=fs.readFileSync(f),h=crypto.createHash("sha1").update("blob "+b.length+"\0").update(b).digest("hex");
 if(h!==pins[i])throw Error("wrong proof blob "+i);
 return b.toString("utf8");});
const values=audit(src,parts.flatMap(s=>JSON.parse(s)));
const early=3265920+2903040+2158560+1823280+1424160+851352,goal=15442046;
const raw=s=>Number(BigInt(s)/1000000n);
const full=early+values.reduce((z,o)=>z+raw(o.top[0]),0);
const fixed=early+values.reduce((z,o)=>z+raw(o.forced),0);
if(early!==12426312||full!==15269555||fixed!==15064236||goal-full!==172491)throw Error("sum");
console.log(JSON.stringify({values,early,full,fixed,goal}));