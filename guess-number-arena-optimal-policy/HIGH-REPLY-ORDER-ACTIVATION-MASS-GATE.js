"use strict";
const fs=require('node:fs'),crypto=require('node:crypto');
const files=process.argv.slice(2),hash=['261341f5dab79c5278909a1b086ff1a7f5ba41b2','32ef53227d619746e215895a51ae072bc5239235221c161729388daecec6acbf','8519d25126b4cae4481a297db03a49cf9db6b29b4e979e054394331fc69e74a4','e642bf0bd18b93ed2cc14dc903eea0e762511c926e627d606b050c2959dcb8fd'];
if(files.length!==4)throw Error('team proof js, three pinned skyline json');
const [raw,...sky]=files.map((f,i)=>{const a=fs.readFileSync(f);let digest=i?crypto.createHash('sha256').update(a).digest('hex'):crypto.createHash('sha1').update('blob '+a.length+'\0').update(a).digest('hex');if(digest!==hash[i])throw Error('pinned hash '+i);return a.toString('utf8');});
let src=raw.slice(raw.indexOf("function makeEngine"),raw.indexOf("function catalogAudit")).replace("return {root,partitions,N,W,F,kraft,value};","return {root,partitions,N,W,F,kraft,value,chain};");
const E=new Function("sky",src+"return makeEngine(sky);")(sky.flatMap(JSON.parse));

function cap(H,n){if(!n)return 0n;for(let i=1;i<H.length;i++)if(n<=H[i][0]){let [x,a]=H[i-1],[y,b]=H[i],d=BigInt(y-x),p=(b-a)*BigInt(n-x);return a+(p<=0n?p/d:(p+d-1n)/d);}throw Error('interpolate');}

const K=[6,7,8,9],counts=[28,36,9,1],million=1000000n,prefixRaw=12613272,incumbent=15442046;
const need=BigInt(incumbent+1-prefixRaw)*million;
function curve(k,d,M=256){return cap(E.chain(k,9,0,M,d),E.F[k]);}
const caps=Array.from({length:9},(_,d)=>K.map(k=>curve(k,d)));
for(let a=1;a<=9;a++)for(let k=0;k<=9;k++){
 let balance=10,mask=0;for(let w of [9,a]){let bit=1<<(w-1);balance=Math.max(0,balance-1-Number(!!(mask&bit)));mask|=bit;}
 if(cap(E.chain(k,9,0,mask,9-balance),1)!==BigInt(balance*E.W[k])*million)throw Error('fresh/reuse');
}
const mass=K.map(k=>E.F[k]*E.W[k]),totalMass=mass.reduce((z,x,i)=>z+x*counts[i],0);
const deadline=(d)=>caps[d].reduce((z,x,i)=>z+x*BigInt(counts[i]),0n);
const base=deadline(3),shortfall=need-base,thresholds=[];
for(let d=0;d<3;d++){
 let D=new Map([[0,[0n,[0,0,0,0]]]]);
 for(let i=0;i<4;i++){let A=new Map;
  for(let [m,[v,t]] of D)for(let q=0;q<=counts[i];q++){
   let x=m+q*mass[i],y=v+BigInt(q)*(caps[d][i]-caps[3][i]),old=A.get(x);
   if(!old||y>old[0]){let u=t.slice();u[i]=q;A.set(x,[y,u]);}}
  D=A;}
 let [m,[gain,witness]]=[...D].filter(([m,[y]])=>y>=shortfall).sort((a,b)=>a[0]-b[0])[0];
 thresholds.push({earliestPossible:d,minimumMass:m,gain:String(gain),counts:witness});
}
const r8=caps.map(r=>r[2]+r[3]),rest=base-r8[3],needR8=need-rest;
let r8Widths=[];for(let a=1;a<=9;a++){let d=1+(a===9);r8Widths.push(K.slice(2).reduce((z,k)=>z+curve(k,d,256|1<<(a-1)),0n));}
if(base!==2294015803823n||needR8!==780171006548n||totalMass!==1209600||thresholds.map(x=>x.minimumMass).join()!=='178560,267840,535680'||r8Widths[4]!==765273360794n)throw Error('numeric replay');
console.log(JSON.stringify({K,counts,mass,totalMass,need:String(need),base:String(base),shortfall:String(shortfall),upperIfAllDeferred:Number(BigInt(prefixRaw)+base/million),caps:caps.map(r=>r.map(String)),thresholds,r8Need:String(needR8),r8ByDepth:r8.map(String),r8Widths:r8Widths.map(String)}));
