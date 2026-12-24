function verifyB815(F,meta,S1,S2,S3,S4){
const parity=x=>{let v=0;for(;x;x&=x-1)v^=1;return v},par=Array.from({length:256},(_,i)=>parity(i)),dot=(x,y)=>par[x&y],sg=x=>1-2*par[x];
// Obtain actual affine group independent of author's basis/file.
let ker=[],K=[0],X=new Uint16Array(16384);for(let s=1;s<X.length;s++){let b=s&-s;X[s]=X[s^b]^(256+F[31-Math.clz32(b)]);if(!X[s]&&!K.includes(s)){ker.push(s);K.push(...K.map(x=>x^s))}}
let col=F.map((_,i)=>ker.reduce((s,v,j)=>s+((v>>i&1)<<j),0)),cs=new Set(col),base=[],span=[0];for(let x of col)if(!span.includes(x)){base.push(x);span.push(...span.map(y=>y^x))}if(base.length!==5||cs.size!==14||cs.has(0))throw Error("source");
let group=[];function gl(i,L,R){if(i===5){let f=col.map(c=>F[col.indexOf(R[L.indexOf(c)])]),origin=f[F.indexOf(0)],act=Array.from({length:256},(_,x)=>Array.from({length:8},(_,j)=>x>>j&1?f[F.indexOf(1<<j)]^origin:0).reduce((s,v)=>s^v,0));if(F.some((v,j)=>(act[v]^origin)!==f[j]))throw Error("affine");group.push(act);return}for(let z of col)if(!R.includes(z)){let L2=L.map(v=>v^base[i]),R2=R.map(v=>v^z);if(L2.every((v,j)=>cs.has(v)===cs.has(R2[j])))gl(i+1,L.concat(L2),R.concat(R2))}}gl(0,[0],[0]);if(group.length!==64)throw Error("group");
const key=(a,b)=>{let n=[a,b,a^b].sort((x,y)=>x-y);return n[0]*256+n[1]};let orbitSeen=new Set,keys=new Map,rep=[];
for(let t of S1){if(rep[t.i]!==undefined||t.i<0||t.i>=339)throw Error("rep id");let {a,c,orb}=t.w;let P=new Set(group.map(g=>key(g[a],g[c])));if(P.size!==orb)throw Error("orb size");for(let k of P){if(orbitSeen.has(k))throw Error("same orbit");orbitSeen.add(k)}rep[t.i]=t}
if(rep.length!==339||rep.some(x=>!x)||orbitSeen.size!==10795)throw Error("coverage");
// Precompute candidate slice maps with different descending complement.
function prep(A){let V=[],S=[0];for(let a of A){if(S.includes(a))throw Error("basis");S.push(...S.map(v=>v^a))}for(let v=128;v;v>>=1)if(!S.includes(v)){V.push(v);S.push(...S.map(x=>x^v))}if(S.length!==256)throw Error("complement");let map=Uint8Array.from({length:256},(_,x)=>A.reduce((s,a,i)=>s+(dot(a,x)<<i),0)),cos=[0];for(let v of V)cos.push(...cos.map(x=>x^v));return {A,V,map,cos}}
let maps3=meta.maps3.map(prep),maps4=meta.maps4.map(prep),Fh=Array.from({length:256},(_,k)=>F.reduce((s,x)=>s+sg(x&k),0)),fSet=new Set(F);
function spectrum(w,x){let D=[w.a,w.c,w.a^w.c],Z=[0];for(let k=1;k<256;k++)if((Fh[k]-sg(k&x)*D.reduce((s,y)=>s+sg(y&k),0))%3===0)Z.push(k);return Z}
function row(Z,P){let R=Array.from({length:1<<P.A.length},()=>[]);for(let x of Z)R[P.map[x]].push(x);return R}
function rankdelta(R){let V=[];for(let A of R){if(A.length===2||A.length===3)for(let j=1;j<A.length;j++)V.push(A[0]^A[j]);if(A.length===4)V.push(A.reduce((s,x)=>s^x,0))}return V}
function zeroDiff(R,P){let V=rankdelta(R);return P.cos.map((x,j)=>V.every(y=>!dot(x,y))?j:-1).filter(x=>x>=0)}
function triangle(R,P){if(!R.some(x=>!x.length))return false;for(let d=1;d<16;d++)for(let e=d+1;e<16;e++){if(!R.some(A=>{let m=[0,0,0,0];for(let k of A)m[dot(k,P.cos[d])+2*dot(k,P.cos[e])]++;return m.includes(0)&&m.includes(1)}))return false}return true}
let first=[0,0,0],remaining=new Set,tot=0,literal=0;for(let t of rep){let {a,c,orb}=t.w,valid=new Set;for(let x=0;x<256;x++)if(![a,c,a^c].some(y=>fSet.has(x^y)))valid.add(x);if(valid.size!==t.count0)throw Error("valid");tot+=valid.size;literal+=orb*valid.size;let seenX=new Set;
for(let [x,type,j] of t.pass){if(!valid.has(x)||seenX.has(x))throw Error("pass key");seenX.add(x);let P=(type===0?maps3:maps4)[j],R=row(spectrum(t.w,x),P);if(type===0){if(!R.some(a=>a.length===1))throw Error("U3")}
else if(type===1){if(!R.some(a=>a.length===1)||!R.some(a=>!a.length))throw Error("U4 ES")}
else if(type===2){if(!R.some(a=>!a.length)||zeroDiff(R,P).length>2)throw Error("U4 rank")}else throw Error("type");first[type]++}
let r=[...valid].filter(x=>!seenX.has(x));if(JSON.stringify(r)!==JSON.stringify(t.open.slice().sort((a,b)=>a-b)))throw Error("remainder");for(let x of r)remaining.add(t.i*256+x)
}
let count2={saturation:0,triangle:0};let prior=remaining.size,seen2=new Set;
for(let t of S2)for(let a of t.a){let k=t.i*256+a.x;if(!remaining.has(k)||seen2.has(k))throw Error("stage2 key");seen2.add(k);if(!a.g)continue;let P=maps4[a.g.j],R=row(spectrum(rep[t.i].w,a.x),P);if(!R.some(x=>!x.length))throw Error("empty");if(a.g.type==='saturated-zero-flat'){let z=zeroDiff(R,P);if(z.length!==4)throw Error("saturation");let D=z.map(j=>P.cos[j]),basis=[],span=[0];for(let d of D)if(!span.includes(d)){basis.push(d);span.push(...span.map(v=>v^d))}if(basis.length!==2)throw Error("sat dim");
if(!R.some(A=>{let m=[0,0,0,0];for(let k of A)m[dot(k,basis[0])+2*dot(k,basis[1])]++;return m.includes(1)}))throw Error("sat")
count2.saturation++}else if(a.g.type==='triangle'){if(!triangle(R,P))throw Error("triangle");count2.triangle++}else throw Error("stage2 type");remaining.delete(k)}
if(seen2.size!==prior)throw Error("stage2 total");
let count3=0,seen3=new Set,prior3=remaining.size,packMasks=0;
for(let t of S3)for(let a of t.a){let k=t.i*256+a.x;if(!remaining.has(k)||seen3.has(k))throw Error("third key");seen3.add(k);if(!a.g)continue;let P=maps4[a.g.j],R=row(spectrum(rep[t.i].w,a.x),P),D=zeroDiff(R,P).filter(j=>j!==0);if(!R.some(x=>!x.length))throw Error("empty");let cand=[];for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let l=j+1;l<D.length;l++)cand.push(1|(1<<D[i])|(1<<D[j])|(1<<D[l]));
for(let A of R.slice().sort((a,b)=>a.length-b.length)){if(!A.length)continue;let z=A.map(k=>P.V.reduce((s,b,i)=>s+(dot(k,b)<<i),0)),masks=new Set;for(let m=0;m<1<<z.length;m++){let sum=0;for(let i=0;i<z.length;i++)sum+=sg(m&(1<<i));if(sum%3)continue;let mask=1;for(let j=1;j<16;j++){let s=0;for(let i=0;i<z.length;i++)s+=sg(z[i]&j)*sg(m&(1<<i));if(s%3===0)mask|=1<<j}masks.add(mask);packMasks++}cand=cand.filter(c=>[...masks].some(m=>(m&c)===c));if(!cand.length)break}if(cand.length)throw Error("pack survivor");count3++;remaining.delete(k)}
if(seen3.size!==prior3)throw Error("stage3 total");
let rc=[...remaining].sort((a,b)=>a-b),four=S4.flatMap(t=>t.a.map(a=>({i:t.i,...a}))),fourKeys=four.map(a=>a.i*256+a.x).sort((a,b)=>a-b);if(JSON.stringify(rc)!==JSON.stringify(fourKeys))throw Error("fourth exact keys");
return {stabilizer:group.length,directions:orbitSeen.size,reps:rep.length,tot,literal,first,firstOpen:prior,count2,secondOpen:prior3,count3,packMasks,fourthOpen:remaining.size}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8")),F=read("B815.json").F,M=read("D9-FULLFULL-MINP5-Q19-3-B815-TRANSPOSE-PASS-META.json"),N=read("D9-FULLFULL-MINP5-Q19-3-B815-SATURATION-SECOND-META.json"),S1=M.shards.flatMap(x=>read("D9-FULLFULL-MINP5-Q19-3-B815-TRANSPOSE-PASS-"+x.start+".json")),S2=N.flatMap(x=>read("D9-FULLFULL-MINP5-Q19-3-B815-SATURATION-SECOND-"+x.start+".json"));console.log(JSON.stringify(verifyB815(F,M,S1,S2,read("D9-FULLFULL-MINP5-Q19-3-B815-ZERO-PACK-THIRD.json"),read("D9-FULLFULL-MINP5-Q19-3-B815-DEFICIT-FOURTH.json")),null,2))}
