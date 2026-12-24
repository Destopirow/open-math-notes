// Run from this directory: node independent.js
const fs=require("fs"); const dir=__dirname+"/../beta8-signed-quotient-bank/";
const rows=JSON.parse(fs.readFileSync(dir+"author-ordinary-order.json","utf8"));
const packed=fs.readFileSync(dir+"shards/D9-BETA8-ALL-RANK-QUOTIENT-SIGNED-JOIN-5-8-0.txt","utf8");
const assert=(b)=>{if(!b)throw Error("certificate fail")}; let out=[],hist={};
assert(packed.length===11200);for(let i=0;i<packed.length;i+=14){let t=packed.slice(i,i+14),z=rows[parseInt(t.slice(0,3),36)];assert(z.r===5&&t[3]==="8");if(z.h!==0)continue;let p=[...t.slice(6,10)].map(c=>parseInt(c,36)-15),q=[...t.slice(10,14)].map(c=>parseInt(c,36)-15);assert(z.v<=1&&p.every((x,j)=>Math.abs(x+2*q[j]-3*Number(j===0))===4));let k=z.C.join()+"/"+z.D.join();hist[k]=(hist[k]??0)+1;out.push([z.v,z.C,z.D,p,q].join("|"));}
let S=[0,16,8,4,2,14,1,13],B=Array(8).fill(0);assert(S.reduce((a,b)=>a^b,0)===28);for(let x of S){let y=x&16?x^28:x;B[y&8?y^12:y]++}assert(B.every((b,i)=>b+B[i^7]===2));const r=[0,1,2,3],M=r.map(x=>r.map(y=>B[x^y]-B[x^y^7])),det=m=>m.length===1?m[0][0]:m[0].reduce((s,x,j)=>s+(-1)**j*x*det(m.slice(1).map(a=>a.filter((_,k)=>k!==j))),0);assert(det(M)===-256);
assert(out.length===320&&new Set(out).size===40);assert(hist["3,4,4,4/5,3,3,3"]===128&&hist["5,2,4,4/1,7,3,3"]===64&&hist["5,4,2,4/1,3,7,3"]===64&&hist["5,4,4,2/1,3,3,7"]===64);console.log(JSON.stringify({n:out.length,unique:new Set(out).size,hist,B,M,det:det(M)},null,2));
