function census(){
const parity=Array.from({length:32},(_,x)=>{let p=0;for(;x;x&=x-1)p^=1;return p});
function sig(c){let n=c.length,wt=Array(n).fill(0);for(let j=0;j<n;j++)for(let u=1;u<n;u++)if(parity[j&u])wt[u]+=c[j];let p=[];for(let j=0;j<n;j++){let h=Array(15).fill(0);for(let u=1;u<n;u++)if(parity[j&u])h[wt[u]]++;p.push(c[j]+":"+h.join(","))}return {p,key:p.slice().sort().join(";")+"|"+wt.slice().sort((a,b)=>a-b).join(",")}}
function eq(a,b,sa,sb){if(sa.key!==sb.key)return false;let n=a.length,d=Math.log2(n),span=[0],basis=[];for(let j=1;j<n;j++)if(a[j]&&!span.includes(j)){basis.push(j);span=span.concat(span.map(x=>x^j));}if(basis.length!==d)throw Error("rank");let used=[0],src=[0];function rec(i){if(i===d)return true;let x=basis[i];for(let y=1;y<n;y++)if(!used.includes(y)&&sa.p[x]===sb.p[y]){let ns=src.map(z=>z^x),nd=used.map(z=>z^y);let good=ns.every((v,j)=>a[v]===b[nd[j]]&&sa.p[v]===sb.p[nd[j]]);if(good){let oldS=src,oldU=used;src=src.concat(ns);used=used.concat(nd);if(rec(i+1))return true;src=oldS;used=oldU}}return false}return a[0]===b[0]&&rec(0)}
let G=[[14]],stats=[],all=[];
for(let r=0;r<5;r++){let n=1<<r,bins=new Map,H=[],raw=0,valid=0,mod=0,checks=0;
for(let c of G){let x=Array(n).fill(0),active=[];for(let j=0;j<n;j++)if(c[j])active.push(j);let oldwt=Array(n).fill(0);for(let u=0;u<n;u++)for(let j of active)if(parity[u&j])oldwt[u]+=c[j];
let s=oldwt.slice();function rec(i){if(i===active.length){raw++;if(s.some(w=>w<4||w%2))return;valid++; // choose lex greatest, opposite orientation
for(let u=1;u<n;u++){for(let j of active)if(parity[u&j]&&2*x[j]!==c[j]){if(2*x[j]<c[j])return;break}}
mod++;let b=c.map((z,j)=>z-x[j]).concat(x),t=sig(b),L=bins.get(t.key)||[];for(let v of L){checks++;if(eq(v.c,b,v.t,t))return}L.push({c:b,t});bins.set(t.key,L);H.push(b);return}
let j=active[i];for(let v=0;v<=c[j];v++){x[j]=v;rec(i+1);for(let u=0;u<n;u++)s[u]+=parity[u&j]?-1:1}
for(let u=0;u<n;u++)s[u]-=(c[j]+1)*(parity[u&j]?-1:1);x[j]=0
}rec(0)}
stats.push({rank:r+1,raw,valid,mod,classes:H.length,bins:bins.size,checks});G=H;all.push(G);
}
let min=[0,0,0,0];for(let c of G){let z=c[0]?1:c.slice(1).some(x=>x>1)?2:3;min[z]++}
return {stats,min,all,eq,sig}
}
const fs=require("fs"), path=require("path"), read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));
const R=census(), {eq,sig}=R, all=R.all;
const authors=[...[1,2,3,4].map(r=>read("D9-F14-EVEN-RELATION-CODE-ROW-EXTENSION-RANK"+r+"-RESULTS.json").groups),[0,300,600].flatMap(r=>read("D9-F14-EVEN-RELATION-CODE-RANK5-CLASSES-"+r+".json").groups)];
const bij=[];for(let r=0;r<5;r++){let map=new Map(all[r].map((v,i)=>[sig(v).key,{v,i}])),used=new Set;for(let a of authors[r]){let s=sig(a),b=map.get(s.key);if(!b||!eq(a,b.v,s,sig(b.v)))throw Error("class");used.add(b.i)}if(used.size!==all[r].length)throw Error("bij");bij.push(used.size)}
const Fs=[0,300,600].flatMap(x=>read("D9-F14-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+x+".json").F);
let phy=[0,0,0,0],num=0;const par=x=>{let p=0;while(x){x&=x-1;p^=1}return p};
for(let i=0;i<Fs.length;i++){let f=Fs[i].F;if(f.length!==14||new Set(f).size!==14||f.some(x=>x<0||x>=256))throw Error("F");
let X=new Uint16Array(1<<14),kernel=[],span=new Set([0]);for(let e=1;e<X.length;e++){let h=e&-e;X[e]=X[e^h]^(256+f[31-Math.clz32(h)]);if(!X[e]&&!span.has(e)){kernel.push(e);for(let v of [...span])span.add(v^e)}}if(kernel.length!==5||span.size!==32)throw Error("rank");
let c=Array(32).fill(0);for(let j=0;j<14;j++){let v=kernel.reduce((a,b,l)=>a+((b>>j&1)<<l),0);c[v]++}
let a=authors[4][i],sa=sig(a),sc=sig(c);if(!eq(a,c,sa,sc))throw Error("physical code");
let min=14;for(let q=1;q<256;q++){let w=f.reduce((a,b)=>a+par(q&b),0);min=Math.min(min,w,14-w)}if(min!==Fs[i].min)throw Error("physical min");phy[min]++;num++}
console.log(JSON.stringify({stats:R.stats,min:R.min,bijections:bij,physical:num,physicalMin:phy},null,2));
