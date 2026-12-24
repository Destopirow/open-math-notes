function census(){
const parity=Array.from({length:64},(_,x)=>{let p=0;for(;x;x&=x-1)p^=1;return p});
function sig(c){let n=c.length,wt=Array(n).fill(0);for(let j=0;j<n;j++)for(let u=1;u<n;u++)if(parity[j&u])wt[u]+=c[j];let p=[];for(let j=0;j<n;j++){let h=Array(15).fill(0);for(let u=1;u<n;u++)if(parity[j&u])h[wt[u]]++;p.push(c[j]+":"+h.join(","))}return {p,key:p.slice().sort().join(";")+"|"+wt.slice().sort((a,b)=>a-b).join(",")}}
function eq(a,b,sa,sb){if(sa.key!==sb.key)return false;let n=a.length,d=Math.log2(n),span=[0],basis=[];for(let j=1;j<n;j++)if(a[j]&&!span.includes(j)){basis.push(j);span=span.concat(span.map(x=>x^j));}if(basis.length!==d)throw Error("rank");let used=[0],src=[0];function rec(i){if(i===d)return true;let x=basis[i];for(let y=1;y<n;y++)if(!used.includes(y)&&sa.p[x]===sb.p[y]){let ns=src.map(z=>z^x),nd=used.map(z=>z^y);let good=ns.every((v,j)=>a[v]===b[nd[j]]&&sa.p[v]===sb.p[nd[j]]);if(good){let oldS=src,oldU=used;src=src.concat(ns);used=used.concat(nd);if(rec(i+1))return true;src=oldS;used=oldU}}return false}return a[0]===b[0]&&rec(0)}
let G=[[13]],stats=[],all=[];
for(let r=0;r<6;r++){let n=1<<r,bins=new Map,H=[],raw=0,valid=0,mod=0,checks=0;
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
const fs=require("fs"),path=require("path"),read=(d,n)=>JSON.parse(fs.readFileSync(path.join(__dirname,d,n),"utf8"));const old="../d9-weighted-rank7-f14-spectral-813-of-839";const Fs=[0,300,600].flatMap(i=>read(old,"D9-F14-RANK7-RELATION-CODE-ACTUAL-PHYSICAL-REPRESENTATIVES-"+i+".json").F);

const R=census(),{eq,sig}=R,all=R.all,A=[1,2,3,4,5,6].map(r=>read(".","D9-Q13-EVEN-RELATION-CODE-RANK"+r+"-CLASSES-0.json").groups),bijections=[];
for(let r=0;r<6;r++){let map=new Map(all[r].map((v,i)=>[sig(v).key,{v,i}])),used=new Set;for(let a of A[r]){let s=sig(a),b=map.get(s.key);if(!b||!eq(a,b.v,s,sig(b.v)))throw Error("class");used.add(b.i)}if(used.size!==all[r].length)throw Error("bij");bijections.push(used.size)}
const zhist={},zlist={};for(let r of [5,6]){let h={},list=[];for(let i=0;i<A[r-1].length;i++){let a=A[r-1][i],cols=[];for(let j=0;j<a.length;j++)for(let k=0;k<a[j];k++)cols.push(j);if(cols.length!==13)throw Error("cols");let X=new Uint8Array(8192),wt=new Uint8Array(8192),z=0;for(let m=1;m<8192;m++){let b=m&-m,l=31-Math.clz32(b);X[m]=X[m^b]^cols[l];wt[m]=wt[m^b]+1;if(!X[m]&&wt[m]%3===2)z++}z=z/2*2**(r-5);h[z]=(h[z]||0)+1;list.push({rank:r,i,z})}zhist[r]=h;zlist[r]=list}
const q=read(".","D9-PURE-ODD-Q13-SPECTRAL-GL-CONTAINMENT-RESULTS-356-772.json"),labels=[...zlist[5],...zlist[6]].filter(x=>x.z>=60),seen=new Set;
for(let p of q.all.filter(x=>x.z>=60)){if(!labels.some(x=>x.rank===p.rank&&x.i===p.i&&x.z===p.z))throw Error("candidate");let f=p.Q;if(f.length!==13||new Set(f).size!==13||f.some(x=>x<0||x>=128))throw Error("Q");let X=new Uint16Array(8192),ker=[],span=new Set([0]);for(let e=1;e<X.length;e++){let h=e&-e;X[e]=X[e^h]^(128+f[31-Math.clz32(h)]);if(!X[e]&&!span.has(e)){ker.push(e);for(let v of [...span])span.add(v^e)}}if(ker.length!==p.rank)throw Error("rank");let c=Array(1<<p.rank).fill(0);for(let j=0;j<13;j++)c[ker.reduce((a,b,l)=>a+((b>>j&1)<<l),0)]++;let a=A[p.rank-1][p.i];if(!eq(c,a,sig(c),sig(a)))throw Error("class");let h=Array.from({length:128},(_,j)=>+f.includes(j));for(let s=1;s<128;s*=2)for(let j=0;j<128;j+=2*s)for(let l=j;l<j+s;l++){let a=h[l],b=h[l+s];h[l]=a+b;h[l+s]=a-b}let active=h.map((x,k)=>k&&x%3?k:-1).filter(x=>x>=0);if(active.join()!=p.A.join()||127-active.length!==p.z)throw Error("active");seen.add(p.rank+":"+p.i)}if(seen.size!==12)throw Error("coverage");console.log(JSON.stringify({stats:R.stats,bijections,zhist,zlist,physical:[...seen]},null,2));
