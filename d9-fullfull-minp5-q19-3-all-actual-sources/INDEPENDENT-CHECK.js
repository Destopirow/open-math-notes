function independentBatch(F,rows,orbitCheck=true) {
const par=Uint8Array.from({length:256},(_,x)=>{let n=0;for(;x;x&=x-1)n^=1;return n});
const sg=x=>1-2*par[x];
const maps=[],seen=new Set(), stats={emptySingle:0,rank:0,saturation:0,pack:0},counts={bases:0,validated:0,weighted:0,rows:0,emptyTests:0};
if(orbitCheck){
// Rebuild affine action from full relation kernel, not author orbit count.
let ker=[],span=[0],X=new Uint16Array(16384);for(let s=1;s<X.length;s++){let t=s&-s;X[s]=X[s^t]^(256+F[31-Math.clz32(t)]);if(!X[s]&&!span.includes(s)){ker.push(s);span.push(...span.map(z=>z^s))}}
let C=F.map((_,i)=>ker.reduce((s,t,j)=>s+((t>>i&1)<<j),0)),cs=new Set(C),bs=[],S=[0];for(let c of C)if(!S.includes(c)){bs.push(c);S.push(...S.map(z=>z^c))}if(ker.length!==5||bs.length!==5||cs.size!==14||cs.has(0))throw Error("relation");
function gl(i,L,R){if(i===5){let perm=C.map(c=>F[C.indexOf(R[L.indexOf(c)])]),origin=perm[F.indexOf(0)],A=Array.from({length:8},(_,i)=>perm[F.indexOf(1<<i)]^origin),T=Uint8Array.from({length:256},(_,x)=>A.reduce((s,z,i)=>s^(x>>i&1?z:0),0));if(F.some((z,j)=>(T[z]^origin)!==perm[j]))throw Error("affine action");maps.push(T);return}
for(let z of C)if(!R.includes(z)){let L1=L.map(x=>x^bs[i]),R1=R.map(x=>x^z);if(L1.every((x,j)=>cs.has(x)===cs.has(R1[j])))gl(i+1,L.concat(L1),R.concat(R1))}}
gl(0,[0],[0])
}
const key=(a,b)=>{let w=[a,b,a^b].sort((x,y)=>x-y);return w[0]*256+w[1]};
let Wseen=new Set(),H=Uint8Array.from({length:256},(_,k)=>((F.reduce((s,v)=>s+sg(k&v),0)%3)+3)%3),M=new Set(F),cache=new Map();
function rowZeros(q){if(cache.has(q))return cache.get(q);let A=[];for(let j=0;j<16;j++)if(q>>j&1)A.push(j);if(!A.length)return [65535];let out=new Set();for(let s=0;s<1<<(A.length-1);s++){let sum0=A.length-2*pop(s);if(sum0%3)continue;let v=new Int8Array(16);for(let j=0;j<A.length;j++)v[A[j]]=j&&s>>(j-1)&1?-1:1;for(let h=1;h<16;h<<=1)for(let i=0;i<16;i+=2*h)for(let j=i;j<i+h;j++){let a=v[j],b=v[j+h];v[j]=a+b;v[j+h]=a-b}let m=0;for(let j=0;j<16;j++)if(v[j]%3===0)m|=1<<j;out.add(m)}let a=[...out];cache.set(q,a);return a}
function pop(x){let n=0;for(;x;x&=x-1)n++;return n}
function complement(B){let S=[0],V=[];for(let x of B){if(S.includes(x))throw Error("dependent basis");S.push(...S.map(z=>z^x))}for(let x=128;x;x>>=1)if(!S.includes(x)){V.push(x);S.push(...S.map(z=>z^x))}return V}
function gate(Z,B,cl){let R=Array.from({length:16},()=>[]);for(let k of Z)R[cl[k]].push(k);if(!R.some(a=>a.length===0))return null;if(R.some(a=>a.length===1))return "emptySingle";
let del=[];for(let a of R){if(a.length===2||a.length===3)for(let i=1;i<a.length;i++)del.push(a[0]^a[i]);if(a.length===4)del.push(a[0]^a[1]^a[2]^a[3])}
let S=[0];for(let x of del)if(!S.includes(x)){S.push(...S.map(z=>z^x));if(S.length>=8)return "rank"}
let V=complement(B),W=[0];for(let x of V)W.push(...W.map(y=>y^x));let Ds=[];for(let i=1;i<16;i++)if(del.every(d=>!par[d&W[i]]))Ds.push(i);
if(Ds.length<3)return "rank";
if(Ds.length===3){if(R.some(a=>{let b=[0,0,0,0];for(let k of a)b[par[k&W[Ds[0]]]+2*par[k&W[Ds[1]]]]++;return b.includes(1)}))return "saturation"}
let cand=[];for(let i=0;i<Ds.length;i++)for(let j=i+1;j<Ds.length;j++)for(let k=j+1;k<Ds.length;k++)cand.push(1|1<<Ds[i]|1<<Ds[j]|1<<Ds[k]);
for(let a of R.sort((x,y)=>x.length-y.length)){if(!a.length)continue;let pat=0;for(let k of a){let c=0;for(let j=0;j<4;j++)c|=par[k&V[j]]<<j;pat|=1<<c}if(pop(pat)!==a.length)throw Error("freq projection");let m=rowZeros(pat);cand=cand.filter(c=>m.some(z=>(c&z)===c));if(!cand.length)return "pack"}return null}
for(let r of rows){
if(Wseen.has(r.i))throw Error("duplicate row");Wseen.add(r.i);counts.rows++;
if(orbitCheck){let O=new Set(maps.map(g=>key(g[r.a],g[r.c])));if(O.size!==r.o)throw Error("orbit size");for(let k of O){if(seen.has(k))throw Error("repeated orbit");seen.add(k)}}
let D=[r.a,r.c,r.a^r.c],A=Uint8Array.from({length:256},(_,k)=>((D.reduce((s,v)=>s+sg(k&v),0)%3)+3)%3),Zs=Array(256),open=new Uint32Array(8),bits=new Uint32Array(256*8),total=0;
for(let x=0;x<256;x++){if(D.some(d=>M.has(d^x)))continue;let Z=[0];bits[x>>5]|=1<<(x&31);for(let k=1;k<256;k++)if((H[k]-sg(x&k)*A[k])%3===0){Z.push(k);bits[8*k+(x>>5)]|=1<<(x&31)}Zs[x]=Z;open[x>>5]|=1<<(x&31);total++}
if(total!==r.total||r.bank.length%8)throw Error("source valid count or bank");
counts.weighted+=r.o*total;
let active=[];for(let k=0;k<256;k++)if(bits.subarray(8*k,8*k+8).some(Boolean))active.push(k);
let U=new Uint32Array(128),DUP=new Uint32Array(128),cl=new Uint8Array(256);
for(let j=0;j<r.bank.length;j+=8){
let B=[0,2,4,6].map(i=>parseInt(r.bank.slice(j+i,j+i+2),16));let span=[0];for(let b of B){if(!Number.isInteger(b)||span.includes(b))throw Error("invalid basis");span.push(...span.map(v=>v^b))}
counts.bases++;if(!open.some(Boolean))continue;U.fill(0);DUP.fill(0);
for(let k of active){let o=(par[k&B[0]]+2*par[k&B[1]]+4*par[k&B[2]]+8*par[k&B[3]])*8;cl[k]=o>>3;let p=8*k;for(let t=0;t<8;t++){let m=bits[p+t];DUP[o+t]|=U[o+t]&m;U[o+t]|=m}}
for(let t=0;t<8;t++)if(open[t]){let empty=0,one=0;for(let h=t;h<128;h+=8){empty|=~U[h];one|=U[h]&~DUP[h]}let fast=open[t]&empty&one;if(fast){stats.emptySingle+=pop(fast);open[t]&=~fast}let work=open[t]&empty;while(work){let b=work&-work,xx=t*32+31-Math.clz32(b);work^=b;counts.emptyTests++;let result=gate(Zs[xx],B,cl);if(result){stats[result]++;open[t]&=~b}}}
}
if(open.some(Boolean)){let x=[];for(let i=0;i<256;i++)if(open[i>>5]>>>(i&31)&1)x.push(i);throw Error("uncovered row "+r.i+" "+x.join(","))}counts.validated+=total;
}
return {counts,stats,group:maps.length,orbitTotal:seen.size,cache:cache.size}
}
if(typeof require!=="undefined"&&require.main===module){const fs=require("fs"),path=require("path"),read=n=>JSON.parse(fs.readFileSync(path.join(__dirname,n),"utf8"));let data=read("B14-INPUTS.json"),mf=read("MANIFEST.json");for(let s of mf.sources){let rows=s.shards.flatMap(p=>read(`D9-FULLFULL-MINP5-Q19-3-DIRECTED-B${s.id}-${p.start}.json`));if(rows.length!==s.directionReps||rows.some((r,i)=>r.i!==i))throw Error("missing/invalid row");let a=independentBatch(data.B.find(b=>b.i===s.id).F,rows,true);if(a.orbitTotal!==10795||a.counts.validated!==s.sum.total||a.counts.bases!==s.sum.bases||a.counts.weighted!==2332880)throw Error("aggregate "+s.id);console.log(JSON.stringify({id:s.id,...a}));}}
