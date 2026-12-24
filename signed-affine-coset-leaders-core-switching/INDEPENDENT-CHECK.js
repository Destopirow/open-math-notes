function auditLeader(Bbank,data,cutMaps){
const par=x=>{let s=0;for(;x;x&=x-1)s^=1;return s},sg=x=>1-2*par(x);
function span(V){let S=[0],B=[];for(let x of V)if(!S.includes(x)){B.push(x);S.push(...S.map(t=>t^x))}return {S,B}}
function relation(F){let X=new Uint8Array(1<<F.length),K=[0],R=[];for(let m=1;m<X.length;m++){let t=m&-m;X[m]=X[m^t]^(128+F[31-Math.clz32(t)]);if(!X[m]&&!K.includes(m)){R.push(m);K.push(...K.map(x=>x^m))}}if(R.length!==3)throw Error("rank core");return F.map((_,i)=>R.reduce((s,x,j)=>s+((x>>i&1)<<j),0))}
const GL=[];for(let i=1;i<8;i++)for(let j=1;j<8;j++)for(let k=1;k<8;k++)if(span([i,j,k]).B.length===3)GL.push(Array.from({length:8},(_,v)=>(v&1?i:0)^(v&2?j:0)^(v&4?k:0)));
function mult(C){return Array.from({length:8},(_,x)=>C.filter(y=>y===x).length)}
function canonical(F){let c=relation(F);return GL.map(g=>mult(c.map(x=>g[x])).join(',')).sort()[0]}
function linearFromPerm(F,perm){let root=F[0],q=F[perm[0]],b=span(F.map(x=>x^root)).B,L=[0],R=[0];for(let x of b){let y=F[perm[F.indexOf(x^root)]]^q;L.push(...L.map(v=>v^x));R.push(...R.map(v=>v^y))}let M=Array.from({length:128},(_,x)=>R[L.indexOf(x)]);if(F.some((x,i)=>(M[x^root]^q)!==F[perm[i]]))throw Error("aff");return M}
function generators(F){let c=relation(F),n=mult(c),out=[];for(let g of GL){if(n.some((v,i)=>v!==n[g[i]]))continue;let dest=Array(8).fill(0).map((_,i)=>c.map((x,j)=>x===i?j:-1).filter(x=>x>=0)),perm=c.map(x=>dest[g[x]].pop());out.push(linearFromPerm(F,perm))}
for(let i=0;i<8;i++){let a=c.map((v,j)=>v===i?j:-1).filter(x=>x>=0);for(let j=1;j<a.length;j++){let p=F.map((_,x)=>x);[p[a[j]],p[a[j-1]]]=[p[a[j-1]],p[a[j]]];out.push(linearFromPerm(F,p))}}return out}
function key(a,b,n=128){let D=[a,b,a^b].sort((a,b)=>a-b);return D[0]*n+D[1]}
const D7=[];for(let a=1;a<128;a++)for(let b=a+1;b<128;b++)if((a^b)>b)D7.push([a,b]);if(D7.length!==2667)throw Error("directions");
let coreMaps=[];let canon=new Set;for(let core of data.cores){let c=canonical(core.C);if(canon.has(c))throw Error("duplicate core");canon.add(c);let G=generators(core.C),o=new Map,reps=[];for(let w of D7){let ky=key(...w);if(o.has(ky))continue;let n=reps.length,Q=[w];o.set(ky,n);for(let q of Q)for(let g of G){let a=g[q[0]],b=g[q[1]],z=key(a,b);if(!o.has(z)){o.set(z,n);Q.push([a,b])}else if(o.get(z)!==n)throw Error("orbit")}reps.push({W:w,size:Q.length})}if(JSON.stringify(reps)!==JSON.stringify(core.reps))throw Error("orbits "+core.i);coreMaps.push(o)}
let expected=new Map(data.cuts.map(x=>[x.i*256+x.k,x])),maps=new Map(cutMaps.map(x=>[x.i*256+x.k,x.map]));if(maps.size!==134||expected.size!==134)throw Error("flags");let flags=0,cover=[];
const D8=[];for(let a=1;a<256;a++)for(let b=a+1;b<256;b++)if((a^b)>b)D8.push([a,b]);
for(let B of Bbank.B){let F=B.F,Fs=new Set(F),C=[];for(let k=1;k<256;k++){let pos=F.filter(x=>par(x&k)),neg=F.filter(x=>!par(x&k));if(Math.min(pos.length,neg.length)!==3)continue;flags++;let id=B.i*256+k,c=expected.get(id),M=maps.get(id);if(!c||!M||new Set(M).size!==256)throw Error("map absent");let linear=M.map(x=>x^M[0]);for(let x=0;x<256;x++){let v=0;for(let j=0;j<8;j++)if(x>>j&1)v^=linear[1<<j];if(v!==linear[x])throw Error("non affine")}
let small=pos.length===3?pos:neg,large=pos.length===3?neg:pos,s=pos.length===3?1:0,core=data.cores[c.core].C;let mappedCore=large.map(x=>M[x]);if(mappedCore.some(x=>!core.includes(x))||new Set(mappedCore).size!==11||span(large.map(x=>x^large[0])).B.length!==7)throw Error("core map");
let w=small.map(x=>M[x]^128).sort((a,b)=>a-b);if(w.some(x=>x<=0||x>=128)||w.reduce((a,b)=>a^b,0)!==0||JSON.stringify(w.slice(0,2))!==JSON.stringify(c.W)||coreMaps[c.core].get(key(w[0],w[1]))!==c.orbit)throw Error("flag orbit");
if(c.core===4||c.core===5)C.push({k,s,core:c.core,L:linear});
}
if(B.i===815)continue;
let total=0,covered=0;for(let [a,b] of D8){let validCuts=C.filter(t=>!par(t.k&a)&&!par(t.k&b)&&coreMaps[t.core].get(key(t.L[a],t.L[b]))===(t.core===4?139:31));for(let x=0;x<256;x++)if(!Fs.has(x^a)&&!Fs.has(x^b)&&!Fs.has(x^a^b)){total++;if(validCuts.some(t=>par(t.k&x)===t.s))covered++}}
let old=data.coverage.find(x=>x.i===B.i);if(total!==old.wtotal||covered!==old.weighted)throw Error("weighted coverage "+B.i+" "+covered+" vs "+old.weighted);cover.push({i:B.i,total,covered,fraction:covered/total})}
if(flags!==134||data.cores.length!==8)throw Error("flag total");return {flags,cores:data.cores.map(x=>({i:x.i,orbits:x.reps.length})),cover}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));console.log(JSON.stringify(auditLeader(read("B14-INPUTS.json"),read("RESULTS.json"),[0,40,80,120].flatMap(i=>read("CUT-MAPS-"+i+".json"))),null,2))}
