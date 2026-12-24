function verifyLast(Fs,rows,remaining){
const dot=(x,y)=>{let z=x&y,p=0;for(;z;z&=z-1)p^=1;return p}, seen=new Set, output=[],patterns=[];
for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)for(let c=0;c<=5-a-b;c++)for(let d=0;d<=5-a-b-c;d++){let p=[...Array(a).fill(4),...Array(b).fill(3),...Array(c).fill(2),...Array(d).fill(1)],s=4*a+3*b+2*c+d;if(s>=5&&s-p.at(-1)<5)patterns.push(p)}
const hyper=new Set,flat=new Set;
for(let u=1;u<32;u++)for(let sa of [-1,1]){let mask=0;for(let x=0;x<32;x++)if(1+sa*(1-2*dot(u,x))===0)mask|=1<<x;hyper.add(mask>>>0);for(let v=u+1;v<32;v++)for(let sb of [-1,1]){let m=0;for(let x=0;x<32;x++)if((1+sa*(1-2*dot(u,x))+sb*(1-2*dot(v,x)))%3===0)m|=1<<x;flat.add(m>>>0)}}
if(hyper.size!==62||flat.size!==620)throw Error("domains");
for(let r of rows){let {i,min,z,cert}=r;if(seen.has(i)||Fs[i].min!==min||!remaining.includes(i))throw Error("source");seen.add(i);let h=Array(256).fill(0);for(let x of Fs[i].F)h[x]=1;for(let s=1;s<256;s*=2)for(let j=0;j<256;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}let Z=h.map((w,k)=>k===0||w%3===0?k:-1).filter(k=>k>=0);if(Z.length!==z)throw Error("Z");
const {k,B,type}=cert;let span=[0];for(let b of B){if(span.includes(b))throw Error("basis");span=span.concat(span.map(x=>x^b))}if(B.length!==k)throw Error("dimension");let V=[];for(let b=128;b;b>>=1)if(!span.includes(b)){V.push(b);span=span.concat(span.map(x=>x^b))}if(span.length!==256)throw Error("full");let reps=[0];for(let b of V)reps=reps.concat(reps.map(x=>x^b));let a=Array.from({length:1<<k},()=>[]);for(let q of Z){let j=B.reduce((x,b,l)=>x+(dot(q,b)<<l),0);a[j].push(q)}
let E=a.map(x=>!x.length),M=a.map(x=>x.length===1);
if(type==="empty-triangle"){
if(k!==4||!E.some(Boolean))throw Error("triangle premise");let checks=0;for(let j=1;j<16;j++)for(let l=j+1;l<16;l++){let d=reps[j],e=reps[l];let ok=a.some(row=>{let b=[0,0,0,0];for(let q of row)b[dot(q,d)+2*dot(q,e)]++;return b.includes(0)&&b.includes(1)});if(!ok)throw Error("triangle "+i);checks++}output.push({i,type,checks});continue}
if(type==="empty-rank"||type==="singleton"||type==="empty-singleton"){let V=[];for(let x of a){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)V.push(x[0]^x[j]);else if(x.length===4)V.push(x.reduce((s,y)=>s^y,0))}let b={};for(let x of reps){let s=V.map(v=>dot(v,x)).join("");b[s]=(b[s]||0)+1}let mz=M.some(Boolean)?0:Math.max(...Object.values(b)),lower=(reps.length-mz)*(E.some(Boolean)?2:1);if(lower<=27)throw Error("rank lower");output.push({i,type,lower});continue}
if(k!==5||reps.length!==8)throw Error("deficit");
let em=0,mm=0;for(let j=0;j<32;j++){if(E[j])em|=1<<j;if(M[j])mm|=1<<j}
const test=m=>((em&~m)===0)&&!(mm&m);let ds={1:[...flat].filter(test),2:[...hyper].filter(test),3:[0].filter(test),4:[0xffffffff].filter(test)};
if(cert.domains&&[1,2,3,4].some(x=>ds[x].length!==cert.domains[x]))throw Error("domain cardinal");
let rowopts=a.map(row=>{let out=new Set;for(let s=0;s<1<<row.length;s++){let m=0;for(let j=0;j<8;j++){let sum=0;for(let l=0;l<row.length;l++)sum+=(1-2*(s>>l&1))*(1-2*dot(row[l],reps[j]));if(sum%3===0)m|=1<<j}out.add(m)}return [...out]});
let nodes=0,positions=0,live=patterns.filter(p=>p.every(d=>ds[d].length));
for(let p of live){let pos=[];function testpos(){positions++;let allowed=rowopts.map(rows=>rows.slice());function dfs(d,A){nodes++;if(d===p.length)throw Error("unexpected feasible "+i+" "+p+" "+pos);for(let mask of ds[p[d]]){let N=[],ok=true;for(let k=0;k<32;k++){let bit=(mask>>>k)&1,L=A[k].filter(v=>(v>>pos[d]&1)===bit);if(!L.length){ok=false;break}N.push(L)}if(ok)dfs(d+1,N)}}dfs(0,allowed)}
function pick(d){if(d===p.length){testpos();return}for(let j=0;j<8;j++)if(!pos.includes(j)&&(d===0||p[d]!==p[d-1]||j>pos[d-1])){pos.push(j);pick(d+1);pos.pop()}}pick(0)}
if(type==="min-weight"&&live.length)throw Error("min-weight");if(type==="deficit-NO"&&!live.length)throw Error("type");output.push({i,type,nodes,positions,livePatterns:live.length,domains:Object.fromEntries([1,2,3,4].map(d=>[d,ds[d].length]))})
}if(seen.size!==remaining.length)throw Error("coverage");return {patterns,output,summary:output.reduce((a,r)=>(a[r.type]=(a[r.type]||0)+1,a),{})}
}
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));
const Fs=[0,300,600].flatMap(x=>read("../d9-full-affine-f14-relation-code-census","D9-F14-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+x+".json").F);const rows=read(".","D9-F14-MIN1-2-SPECTRAL-SECOND-CERTIFICATES.json"),remaining=read("../d9-full-affine-f14-min1-2-first-ternary-spectral-exclusions","INDEPENDENT-U34-RESULTS.json").remaining;console.log(JSON.stringify(verifyLast(Fs,rows,remaining),null,2));
