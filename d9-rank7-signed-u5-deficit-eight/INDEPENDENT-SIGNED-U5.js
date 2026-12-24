function signedVerify(Fs,rows,remaining){
const par=x=>{let p=0;for(;x;x&=x-1)p^=1;return p},patterns=[];for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)for(let c=0;c<=5-a-b;c++)for(let d=0;d<=5-a-b-c;d++){let p=[...Array(a).fill(4),...Array(b).fill(3),...Array(c).fill(2),...Array(d).fill(1)],s=4*a+3*b+2*c+d;if(s>=5&&s-p.at(-1)<5)patterns.push(p)}
const ch=Array.from({length:32},(_,x)=>Array.from({length:32},(_,y)=>par(x&y)?2:1)),all=Array.from({length:5},()=>[]);
function make(start,positions,v){let z=0;for(let i=0;i<32;i++)if(v[i]===0)z|=1<<i;all[4-positions.length].push({v:v.slice(),z:z>>>0});if(positions.length===3)return;for(let x=start;x<32;x++)for(let s=1;s<3;s++)make(x+1,positions.concat(x),v.map((a,j)=>(a+s*ch[x][j])%3))}
make(0,[],Array(32).fill(0));let out=[],seen=new Set;
for(let r of rows){if(seen.has(r.i)||!remaining.includes(r.i)||Fs[r.i].rank!==7)throw Error("source");seen.add(r.i);if(!r.cert){out.push({i:r.i,type:"UNKNOWN"});continue}
let h=Array(256).fill(0);for(let x of Fs[r.i].F)h[x]=1;for(let s=1;s<256;s*=2)for(let j=0;j<256;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}
let Z=h.map((w,k)=>k===0||w%3===0?k:-1).filter(k=>k>=0);if(Z.length!==r.z)throw Error("Z");let B=r.cert.B,span=[0];for(let b of B){if(span.includes(b))throw Error("basis");span=span.concat(span.map(x=>x^b))}if(span.length!==32)throw Error("U");let V=[];for(let b=128;b;b>>=1)if(!span.includes(b)){V.push(b);span=span.concat(span.map(x=>x^b))}if(span.length!==256)throw Error("V");let reps=[0];for(let v of V)reps=reps.concat(reps.map(x=>x^v));
let A=Array.from({length:32},()=>[]);for(let q of Z)A[B.reduce((s,b,i)=>s+(par(q&b)<<i),0)].push(q);
let E=0,M=0;for(let b=0;b<32;b++){if(!A[b].length)E|=1<<b;if(A[b].length===1)M|=1<<b}
let D=all.map(L=>L.filter(x=>(E&~x.z)===0&&!(M&x.z)).map(x=>x.v)),dm=all.map(L=>new Set(L.filter(x=>(E&~x.z)===0&&!(M&x.z)).map(x=>x.z)).size);
for(let d=1;d<=4;d++)if(dm[d]!==r.cert.domains[d])throw Error("domains");
let rowOpts=A.map(row=>{let H=new Map;for(let s=0;s<1<<row.length;s++){let v=reps.map(x=>row.reduce((a,b,j)=>a+(par(x&b)?-1:1)*(s>>j&1?-1:1),0)).map(a=>(a%3+3)%3);H.set(v.join(""),v)}return [...H.values()]});
let nodes=0,poscount=0;for(let p of patterns.filter(p=>p.every(d=>D[d].length))){let pos=[];function run(){poscount++;let allow=Array.from({length:p.length+1},(_,d)=>Array.from({length:32},()=>new Uint8Array(3**d)));for(let d=1;d<=p.length;d++)for(let b=0;b<32;b++)for(let v of rowOpts[b]){let j=0;for(let t=0;t<d;t++)j+=v[pos[t]]*3**t;allow[d][b][j]=1}
let prefix=new Uint16Array(32);function dfs(d){nodes++;if(d===p.length)throw Error("feasible "+r.i);let m=3**d;for(let v of D[p[d]]){let good=true;for(let b=0;b<32;b++)if(!allow[d+1][b][prefix[b]+m*v[b]]){good=false;break}if(good){for(let b=0;b<32;b++)prefix[b]+=m*v[b];dfs(d+1);for(let b=0;b<32;b++)prefix[b]-=m*v[b]}}}dfs(0)}
function pick(d){if(d===p.length){run();return}for(let j=0;j<8;j++)if(!pos.includes(j)&&(d===0||p[d]!==p[d-1]||j>pos[d-1])){pos.push(j);pick(d+1);pos.pop()}}pick(0)}
out.push({i:r.i,type:"NO",domains:D.map(x=>x.length),nodes,poscount})
}if(seen.size!==remaining.length)throw Error("coverage");return {out,NO:out.filter(x=>x.type==="NO").length,unknown:out.filter(x=>x.type==="UNKNOWN").map(x=>x.i),all:all.map(x=>x.length)}
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F),meta=read(".","D9-F14-RANK7-SIGNED-U5-DEFICIT-META.json"),rows=meta.shards.flatMap(n=>read(".",n)),remaining=read("../d9-rank7-periodic-simplex-and-pareto-spectral-five","INDEPENDENT-PARETO-RESULTS.json").unknown.filter(i=>i!==170);console.log(JSON.stringify(signedVerify(Fs,rows,remaining),null,2));
