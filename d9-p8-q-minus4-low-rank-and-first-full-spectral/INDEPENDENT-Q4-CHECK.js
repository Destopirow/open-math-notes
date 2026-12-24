function census(){
const parity=Array.from({length:64},(_,x)=>{let p=0;for(;x;x&=x-1)p^=1;return p});
function sig(c){let n=c.length,wt=Array(n).fill(0);for(let j=0;j<n;j++)for(let u=1;u<n;u++)if(parity[j&u])wt[u]+=c[j];let p=[];for(let j=0;j<n;j++){let h=Array(15).fill(0);for(let u=1;u<n;u++)if(parity[j&u])h[wt[u]]++;p.push(c[j]+":"+h.join(","))}return {p,key:p.slice().sort().join(";")+"|"+wt.slice().sort((a,b)=>a-b).join(",")}}
function eq(a,b,sa,sb){if(sa.key!==sb.key)return false;let n=a.length,d=Math.log2(n),span=[0],basis=[];for(let j=1;j<n;j++)if(a[j]&&!span.includes(j)){basis.push(j);span=span.concat(span.map(x=>x^j));}if(basis.length!==d)throw Error("rank");let used=[0],src=[0];function rec(i){if(i===d)return true;let x=basis[i];for(let y=1;y<n;y++)if(!used.includes(y)&&sa.p[x]===sb.p[y]){let ns=src.map(z=>z^x),nd=used.map(z=>z^y);let good=ns.every((v,j)=>a[v]===b[nd[j]]&&sa.p[v]===sb.p[nd[j]]);if(good){let oldS=src,oldU=used;src=src.concat(ns);used=used.concat(nd);if(rec(i+1))return true;src=oldS;used=oldU}}return false}return a[0]===b[0]&&rec(0)}
return {eq,sig}}
function verify(Fs,rows){
const dot=(x,y)=>{let t=x&y,p=0;for(;t;t&=t-1)p^=1;return p};
const seen=new Set,counts={},remaining=[],detail=[];let total=0;
for(let r of rows){let {i,min,z,cert}=r;if(seen.has(i)||Fs[i].rank!==8)throw Error("source");seen.add(i);let h=Array(256).fill(0);for(let x of Fs[i].F)h[x]=1;for(let stride=1;stride<256;stride*=2)for(let j=0;j<256;j+=2*stride)for(let l=j;l<j+stride;l++){let a=h[l],b=h[l+stride];h[l]=a+b;h[l+stride]=a-b}
let Z=h.map((w,k)=>k===0||w%3===0?k:-1).filter(k=>k>=0);if(Z.length!==z)throw Error("Z");if(!cert){remaining.push(i);continue}
const {k,B,type}=cert;let span=[0];for(let b of B){if(span.includes(b))throw Error("basis");span=span.concat(span.map(x=>x^b))}if(B.length!==k||span.length!==1<<k)throw Error("dimension");
let comp=[];for(let b=128;b;b>>=1)if(!span.includes(b)){comp.push(b);span=span.concat(span.map(x=>x^b))}
if(span.length!==256)throw Error("full");let a=Array.from({length:1<<k},()=>[]);for(let q of Z){let j=B.reduce((x,b,l)=>x+(dot(q,b)<<l),0);a[j].push(q)}
const empty=a.filter(x=>x.length===0).length,single=a.filter(x=>x.length===1).length;
let V=[];for(let x of a){if(x.length===2||x.length===3)for(let j=1;j<x.length;j++)V.push(x[0]^x[j]);else if(x.length===4)V.push(x.reduce((s,y)=>s^y,0))}
let reps=[0];for(let b of comp)reps=reps.concat(reps.map(x=>x^b));let buckets={};for(let x of reps){let s=V.map(v=>dot(v,x)).join("");buckets[s]=(buckets[s]||0)+1}
let maxZero=single?0:Math.max(...Object.values(buckets)),lower=(reps.length-maxZero)*(empty?2:1);
if(type==="singleton"&&!(k===3&&single))throw Error("singleton");if(type==="empty-singleton"&&!(k===4&&empty&&single))throw Error("es");if(type==="empty-rank"&&!(k===3||k===4&&empty))throw Error("er");
if(lower<=28)throw Error("bound "+i+" "+lower);
total++;const key=k+":"+type+":"+lower;counts[key]=(counts[key]||0)+1;detail.push({i,min,lower,empty,single,maxZero});
}if(seen.size!==176||Fs.some((f,i)=>!seen.has(i)))throw Error("coverage");
return {total,counts,remaining,detail};
}
const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));const rows=read("D9-Q-MINUS4-F13-FULL-RANK-FIRST-SPECTRAL-WITNESSES.json"),A=read("D9-Q13-EVEN-RELATION-CODE-RANK4-CLASSES-0.json").groups,{eq,sig}=census();let pass=0;for(let r of rows){let f=r.F;if(f.length!==13||new Set(f).size!==13||f.some(x=>x<0||x>=256))throw Error("F");let X=new Uint16Array(8192),ker=[],span=new Set([0]);for(let e=1;e<X.length;e++){let h=e&-e;X[e]=X[e^h]^(256+f[31-Math.clz32(h)]);if(!X[e]&&!span.has(e)){ker.push(e);for(let v of [...span])span.add(v^e)}}if(ker.length!==4)throw Error("rank");let c=Array(16).fill(0);for(let j=0;j<13;j++)c[ker.reduce((a,b,l)=>a+((b>>j&1)<<l),0)]++;if(!eq(c,A[r.i],sig(c),sig(A[r.i])))throw Error("class");pass++}const Fs=rows.map(r=>({F:r.F,rank:8})),certs=rows.map(r=>({i:r.i,z:r.z,cert:r.g?{k:r.g.B.length,B:r.g.B,type:r.g.type==="U4-empty-rank4"?"empty-rank":r.g.type==="U4-empty-singleton"?"empty-singleton":"singleton"}:null}));console.log(JSON.stringify({physical:pass,...verify(Fs,certs)},null,2));
