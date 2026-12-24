function census(){
const parity=Array.from({length:64},(_,x)=>{let p=0;for(;x;x&=x-1)p^=1;return p});
function sig(c){let n=c.length,wt=Array(n).fill(0);for(let j=0;j<n;j++)for(let u=1;u<n;u++)if(parity[j&u])wt[u]+=c[j];let p=[];for(let j=0;j<n;j++){let h=Array(15).fill(0);for(let u=1;u<n;u++)if(parity[j&u])h[wt[u]]++;p.push(c[j]+":"+h.join(","))}return {p,key:p.slice().sort().join(";")+"|"+wt.slice().sort((a,b)=>a-b).join(",")}}
function eq(a,b,sa,sb){if(sa.key!==sb.key)return false;let n=a.length,d=Math.log2(n),span=[0],basis=[];for(let j=1;j<n;j++)if(a[j]&&!span.includes(j)){basis.push(j);span=span.concat(span.map(x=>x^j));}if(basis.length!==d)throw Error("rank");let used=[0],src=[0];function rec(i){if(i===d)return true;let x=basis[i];for(let y=1;y<n;y++)if(!used.includes(y)&&sa.p[x]===sb.p[y]){let ns=src.map(z=>z^x),nd=used.map(z=>z^y);let good=ns.every((v,j)=>a[v]===b[nd[j]]&&sa.p[v]===sb.p[nd[j]]);if(good){let oldS=src,oldU=used;src=src.concat(ns);used=used.concat(nd);if(rec(i+1))return true;src=oldS;used=oldU}}return false}return a[0]===b[0]&&rec(0)}
return {eq,sig}}

function verifyRank7(bank,rows){
const dot=(x,y)=>{let v=0;for(let t=x&y;t;t&=t-1)v^=1;return v},sg=(x)=>dot(x,x)?-1:1,{eq,sig}=census();
let seen=new Set,counts={},remaining=[],detail=[];
for(let r of rows){let F=r.F;if(seen.has(r.i)||F.length!==13||new Set(F).size!==13||F.some(x=>x<0||x>=128))throw Error("shape");seen.add(r.i);
let X=new Uint16Array(8192),ker=[],span=[0];for(let e=1;e<8192;e++){let low=e&-e;X[e]=X[e^low]^(128+F[31-Math.clz32(low)]);if(X[e]===0&&!span.includes(e)){ker.push(e);span.push(...span.map(x=>x^e))}}if(ker.length!==5)throw Error("affine rank");
let c=Array(32).fill(0);for(let j=0;j<13;j++)c[ker.reduce((s,b,l)=>s+((b>>j&1)<<l),0)]++;if(!eq(c,bank[r.i],sig(c),sig(bank[r.i])))throw Error("relation class "+r.i);
let Z=[];for(let a=0;a<256;a++)if(a===0||F.reduce((s,x)=>s+1-2*dot(a,x),0)%3===0)Z.push(a);if(Z.length!==r.z||Z.includes(128))throw Error("true support");
if(!r.g){remaining.push(r.i);continue}
let B=r.g.B,k=B.length,sp=[0];for(let b of B){if(sp.includes(b))throw Error("basis");sp.push(...sp.map(x=>x^b))}let C=[];for(let b=128;b;b>>=1)if(!sp.includes(b)){C.push(b);sp.push(...sp.map(x=>x^b))}if(sp.length!==256)throw Error("complement");
let slices=Array.from({length:1<<k},()=>[]);for(let q of Z)slices[B.reduce((s,b,j)=>s+(dot(q,b)<<j),0)].push(q);
let single=slices.some(x=>x.length===1),empty=slices.some(x=>x.length===0),V=[];for(let x of slices){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)V.push(x[0]^x[j]);if(x.length===4)V.push(x.reduce((s,y)=>s^y,0))}
let reps=[0];for(let b of C)reps.push(...reps.map(x=>x^b));let buckets=new Map;for(let a of reps){let key=V.map(x=>dot(a,x)).join('');buckets.set(key,(buckets.get(key)||0)+1)}let maxZero=single?0:Math.max(...buckets.values()),lower=(reps.length-maxZero)*(empty?2:1);
if(lower<=28)throw Error("support lower "+r.i);if(r.g.type==="U3-singleton"&&!(k===3&&single)||r.g.type==="U4-empty-singleton"&&!(k===4&&empty&&single)||r.g.type==="U4-empty-rank4"&&!(k===4&&empty&&maxZero===1))throw Error("type");
counts[r.g.type]=(counts[r.g.type]||0)+1;detail.push({i:r.i,lower,maxZero})
}if(seen.size!==241||bank.length!==241||bank.some((_,i)=>!seen.has(i)))throw Error("coverage");return {physical:seen.size,counts,remaining,detail}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));console.log(JSON.stringify(verifyRank7(read("D9-Q13-EVEN-RELATION-CODE-RANK5-CLASSES-0.json").groups,read("D9-Q-MINUS4-F13-RANK7-FIRST-SPECTRAL-WITNESSES.json")),null,2))}
