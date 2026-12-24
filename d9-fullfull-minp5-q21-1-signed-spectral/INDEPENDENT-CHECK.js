function auditSigned(data,bank){
const dot=(x,y)=>{let p=0;for(let n=x&y;n;n&=n-1)p^=1;return p};
let B=bank.F.map((x,j)=>({i:bank.start+j,...x})).filter(x=>x.min===3),seen=new Set,counts=[0,0,0,0],tri=0,stats=[];
if(data.length!==11)throw Error("bank");
for(let R of data){let F=R.F,ref=B.find(x=>x.i===R.i);if(!ref||seen.has(R.i)||JSON.stringify(F)!==JSON.stringify(ref.F)||R.w.length!==242)throw Error("source");seen.add(R.i);let X=new Set,per=[0,0,0,0],W=Array.from({length:256},(_,b)=>F.reduce((s,f)=>s+1-2*dot(b,f),0));
for(let [x,type,...A] of R.w){if(x<0||x>=256||X.has(x)||F.includes(x))throw Error("singleton");
X.add(x);counts[type]++;per[type]++;let k=A.length,span=[0];for(let a of A){if(span.includes(a))throw Error("basis");span.push(...span.map(v=>v^a))}let C=[];for(let v=128;v;v>>=1)if(!span.includes(v)){C.push(v);span.push(...span.map(y=>y^v))}if(k!==(type===0?3:4)||span.length!==256)throw Error("rank");
let Z=[];for(let b=0;b<256;b++)if(b===0||(W[b]-(1-2*dot(b,x)))%3===0)Z.push(b);
let slices=Array.from({length:1<<k},()=>[]);for(let b of Z)slices[A.reduce((s,a,i)=>s+(dot(b,a)<<i),0)].push(b);
let empty=slices.some(v=>!v.length),single=slices.some(v=>v.length===1);
if(type===0){if(!single)throw Error("U3")}
else{if(!empty)throw Error("no empty");
if(type===2){if(!single)throw Error("U4 singleton")}
if(type===1){let V=[];for(let y of slices){if(y.length===2||y.length===3)for(let j=1;j<y.length;j++)V.push(y[0]^y[j]);if(y.length===4)V.push(y.reduce((a,b)=>a^b,0))}
let cos=[0];for(let c of C)cos.push(...cos.map(x=>x^c));let buckets=new Map;for(let v of cos){let key=V.map(y=>dot(v,y)).join('');buckets.set(key,(buckets.get(key)||0)+1)}let max=Math.max(...buckets.values());if((16-max)*2<=26)throw Error("rank lower");
}
if(type===3){let cos=[0];for(let a of C)cos.push(...cos.map(v=>v^a));for(let d=1;d<16;d++)for(let e=d+1;e<16;e++){tri++;let found=slices.some(y=>{let bin=[0,0,0,0];for(let z of y)bin[dot(z,cos[d])+2*dot(z,cos[e])]++;return bin.includes(0)&&bin.includes(1)});if(!found)throw Error("triangle "+R.i+" "+x+" "+d+" "+e)}}
}}
if(X.size!==242||Array.from({length:256},(_,x)=>x).some(x=>!F.includes(x)&&!X.has(x)))throw Error("coverage");stats.push({i:R.i,counts:per})
}
return {counts,total:counts.reduce((s,x)=>s+x,0),triangleDirectedPairs:tri,stats}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));let data=[0,3,6,9].flatMap(i=>read("WITNESSES-"+i+".json"));console.log(JSON.stringify(auditSigned(data,read("F14-BANK-600.json")),null,2))}
