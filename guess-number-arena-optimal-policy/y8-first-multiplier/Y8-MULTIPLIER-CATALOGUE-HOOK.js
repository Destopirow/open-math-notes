'use strict';
// Input is our published mathematical verifier, not an entrant program.
const fs=require('node:fs'),vm=require('node:vm'),A=require('node:assert/strict');
const b=fs.readFileSync(process.argv[2],'utf8'),T=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));
const pinBytes=Buffer.from(b,'utf8');
A.equal(require('node:crypto').createHash('sha1').update('blob '+pinBytes.length+'\0').update(pinBytes).digest('hex'),'a116ad3681604c4b0077ad7cbc5e6accfdb08a10','Use only the pinned prior mathematical verifier.');
const marker='const bounds=[]', patch='const tails=[[Array.from';
A.equal(b.split(marker).length,2);A.equal(b.split(patch).length,2);
const src=b.split(marker)[0].replace(patch,'R=R.map((x,j)=>Math.min(x,('+JSON.stringify(T)+')[k][a-1][j]));\n'+patch);
const frontierSrc="function frontier(m){\n const pr=Array(m+1).fill(100000);pr[0]=375000;\n const rootFee=pr.reduce((a,b)=>a+b,0),out=[];\n for(let p0 of parts(m,1,10)){\n  let p=[...p0,...Array(10-p0.length).fill(0)],ret=[],rows=N.map((n,k)=>p.map((_,i)=>yprof(k,m,p.filter((_,t)=>t!==i),pr)));\n  for(let e of new Set(p)){\n   let fixed=p.indexOf(e),D=Array(1024).fill(-1n),H=Array(1024).fill(null);D[1<<fixed]=0n;H[1<<fixed]=[];\n   let lens=[0,1,2,3,4,5,6,7,9];\n   for(let S=1;S<1023;S++)if(D[S]>=0n){let a=lens[S.toString(2).replaceAll('0','').length-1];for(let i=0;i<10;i++)if(!(S>>i&1)){let t=S|1<<i,z=D[S]+rows[a][i];if(z>D[t]){D[t]=z;H[t]=[...H[S],i]}}}\n   let ar=p.filter((_,i)=>i!==fixed),gs=[];\n   for(let z of new Set(ar)){let n=ar.filter(t=>t===z).length,j=m-e-z;gs.push([j,n,pr[j],String(valueRec(8,m,pr[j],40320*n))])}\n   let h=H[1023];h.splice(8,0,fixed);\n   ret.push({e,priorPlusRest:String(D[1023]),class8:String(rows[8][fixed]),total:rootFee+Number((D[1023]+rows[8][fixed])/D0()),groups:gs,witness:h.map(i=>p[i])});\n  }\n  out.push({p:p0,types:ret});\n }\n return {rootFee,out};\n function D0(){return BigInt(1000000)}\n}";
const r=vm.runInNewContext(src+'\n'+frontierSrc+'\nfrontier(8)',{});
A.equal(r.out.length,22);A.equal(r.out.flatMap(o=>o.types).length,67);A.equal(Math.max(...r.out.flatMap(o=>o.types.map(t=>t.total))),22018102);
console.log(JSON.stringify(r));
