function verify(Fs,rows){
const dot=(x,y)=>{let t=x&y,p=0;for(;t;t&=t-1)p^=1;return p};
const seen=new Set,counts={},remaining=[],detail=[];let total=0;
for(let r of rows){let {i,min,z,cert}=r;if(seen.has(i)||Fs[i].min!==min||min===3)throw Error("source");seen.add(i);let h=Array(256).fill(0);for(let x of Fs[i].F)h[x]=1;for(let stride=1;stride<256;stride*=2)for(let j=0;j<256;j+=2*stride)for(let l=j;l<j+stride;l++){let a=h[l],b=h[l+stride];h[l]=a+b;h[l+stride]=a-b}
let Z=h.map((w,k)=>k===0||w%3===0?k:-1).filter(k=>k>=0);if(Z.length!==z)throw Error("Z");if(!cert){remaining.push(i);continue}
const {k,B,type}=cert;let span=[0];for(let b of B){if(span.includes(b))throw Error("basis");span=span.concat(span.map(x=>x^b))}if(B.length!==k||span.length!==1<<k)throw Error("dimension");
let comp=[];for(let b=128;b;b>>=1)if(!span.includes(b)){comp.push(b);span=span.concat(span.map(x=>x^b))}
if(span.length!==256)throw Error("full");let a=Array.from({length:1<<k},()=>[]);for(let q of Z){let j=B.reduce((x,b,l)=>x+(dot(q,b)<<l),0);a[j].push(q)}
const empty=a.filter(x=>x.length===0).length,single=a.filter(x=>x.length===1).length;
let V=[];for(let x of a){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)V.push(x[0]^x[j]);else if(x.length===4)V.push(x.reduce((s,y)=>s^y,0))}
let reps=[0];for(let b of comp)reps=reps.concat(reps.map(x=>x^b));let buckets={};for(let x of reps){let s=V.map(v=>dot(v,x)).join("");buckets[s]=(buckets[s]||0)+1}
let maxZero=single?0:Math.max(...Object.values(buckets)),lower=(reps.length-maxZero)*(empty?2:1);
if(type==="singleton"&&!(k===3&&single))throw Error("singleton");if(type==="empty-singleton"&&!(k===4&&empty&&single))throw Error("es");if(type==="empty-rank"&&!(k===3||k===4&&empty))throw Error("er");
if(lower<=27)throw Error("bound "+i+" "+lower);
total++;const key=min+":"+k+":"+type+":"+lower;counts[key]=(counts[key]||0)+1;detail.push({i,min,lower,empty,single,maxZero});
}if(seen.size!==812||Fs.some((f,i)=>f.min!==3&&!seen.has(i)))throw Error("coverage");
return {total,counts,remaining,detail};
}
const fs=require("fs"),path=require("path"),read=(dir,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,dir,n),"utf8"));
const Fs=[0,300,600].flatMap(x=>read("../d9-full-affine-f14-relation-code-census","D9-F14-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+x+".json").F);const meta=read(".","D9-F14-MIN1-2-SPECTRAL-FIRST-U34-META.json"),rows=meta.shards.flatMap(n=>read(".",n));console.log(JSON.stringify(verify(Fs,rows),null,2));
