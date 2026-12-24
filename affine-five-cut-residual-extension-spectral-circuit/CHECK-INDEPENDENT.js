function checkResidualExt(data,bank){
const parity=x=>{let v=0;for(;x;x&=x-1)v^=1;return v},par=Array.from({length:512},(_,i)=>parity(i));let B=data.B,old=bank.F.map((x,j)=>({i:bank.start+j,...x})).filter(x=>x.min===3);if(old.length!==11||JSON.stringify(old.map(x=>x.i))!==JSON.stringify(B.map(x=>x.i))||B.some((x,i)=>JSON.stringify(x.F)!==JSON.stringify(old[i].F)))throw Error("source bank");
let obs=B.map(b=>{let w=Array.from({length:256},(_,a)=>Math.abs(b.F.reduce((s,x)=>s+1-2*par[a&x],0)));let M3=[],M4=[];for(let a=1;a<256;a++){if(w[a]===8)M3.push(a);if(w[a]===6)M4.push(a)}if(JSON.stringify(M3)!==JSON.stringify(b.M3)||JSON.stringify(M4)!==JSON.stringify(b.M4)||Math.max(...w.slice(1))!==8)throw Error("spectra");return {i:b.i,M3,M4,r3W:0,r3choices:0,r4W:0,r4choices:0}});
let circuits=[];for(let m=2;m<65536;m+=2){let A=[];for(let x=1;x<16;x++)if(m>>x&1)A.push(x);if(A.length!==5||A.reduce((s,x)=>s^x,0)!==0)continue;let S=[0];for(let x of A)if(!S.includes(x))S.push(...S.map(z=>z^x));if(S.length!==16)throw Error("rank");circuits.push(m)}if(circuits.length!==168)throw Error("circuit");
let avail=new Uint16Array(65536);for(let m=0;m<65536;m++)for(let c of circuits)if(!(m&c))avail[m]++;
let counts={3:0,4:0};
function verify(d,A){counts[d]++;let map=new Uint8Array(256);for(let b=1;b<256;b++){let t=0;for(let j=0;j<d;j++)t+=par[b&A[j]]*(1<<j);map[b]=t}for(let x of obs){let forbid=0,ok=true;for(let b of x.M3){if(!map[b]){ok=false;break}forbid|=1<<map[b]}if(!ok||x.M4.some(b=>!map[b]))continue;if(d===3){x.r3W++;let n=0;for(let c=1;c<8;c++)if(!(forbid>>c&1))n++;x.r3choices+=n}else{x.r4W++;x.r4choices+=avail[forbid]}}}
// Enumerate physical direction subspaces using lexicographically least coset representatives.
function extend(A,S,last){if(A.length===3||A.length===4)verify(A.length,A);if(A.length===4)return;for(let v=last+1;v<256;v++){if(S.includes(v)||S.some(s=>(s^v)<v))continue;extend(A.concat(v),S.concat(S.map(s=>s^v)),v)}}extend([],[0],0);
if(counts[3]!==97155||counts[4]!==200787)throw Error("subspace count");
let samples=[];for(let {id,kind,A,B} of data.samples){let S=[0];for(let a of A)if(!S.includes(a))S.push(...S.map(z=>z^a));if(Math.log2(S.length)!==kind)throw Error("A rank");let P=[...B,...A.map(x=>x+256)];if(new Set(P).size!==19)throw Error("physical");let min=19;for(let h=1;h<512;h++){let n=P.reduce((s,x)=>s+par[h&x],0);min=Math.min(min,n,19-n)}if(min!==5)throw Error("literal min");samples.push({id,kind,min})}
for(let x of obs){let y=data.out.find(b=>b.i===x.i);for(let k of ["r3W","r3choices","r4W","r4choices"])if(y[k]!==x[k])throw Error("registration "+x.i+" "+k)}
return {counts,circuits:circuits.length,obs:obs.map(({M3,M4,...x})=>x),samples}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));console.log(JSON.stringify(checkResidualExt(read("RESULTS.json"),read("F14-BANK-600.json")),null,2))}
