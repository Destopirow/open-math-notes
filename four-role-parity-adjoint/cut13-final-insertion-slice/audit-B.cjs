const fs=require('fs'),path=require('path');const read=f=>JSON.parse(fs.readFileSync(path.join(__dirname,f),'utf8'));const A=read('atlas.json'),W=Object.fromEntries([1,3,4,6].map(q=>[q,read('witnesses-'+q+'.json')]));
const assert=(x,m)=>{if(!x)throw Error(m)};
const par=Array.from({length:256},(_,x)=>x.toString(2).replace(/0/g,'').length&1);
const mod=x=>(x%3+3)%3;
function walsh(a){for(let s=1;s<a.length;s*=2)for(let j=0;j<a.length;j+=2*s)for(let k=j;k<j+s;k++){let x=a[k],y=a[k+s];a[k]=x+y;a[k+s]=x-y}return a}
function descendingBasis(values){let span=new Set([0]),b=[],rem=[];for(const v of values){if(span.has(v))rem.push(v);else {b.push(v);for(const x of [...span])span.add(x^v)}}return [b,rem]}
let stats={},projectionCache=new Map(),special=0,marginMin=Infinity;
function proj(pts,k){
 let map=projectionCache.get(k);if(!map){let a=k%256,b=Math.floor(k/256);assert(0<a&&a<b&&b<(a^b)&&b<256,'kernel');let vals=[];for(let f=255;f>0;f--)if(!par[f&a]&&!par[f&b])vals.push(f);let basis=descendingBasis(vals)[0];assert(basis.length===6,'quotient rank');
 map=Array.from({length:256},(_,x)=>basis.reduce((s,f,j)=>s|(par[x&f]<<j),0));projectionCache.set(k,map)}
 return pts.map(v=>map[v])
}
function newstats(){return {charts:0,signs:0,minima:{},supportPass:0,colorPass:0,massReject:0,registeredReject:0}}
function check(pts,mask,p,st){
 let P=pts.filter((x,i)=>(mask>>i)&1),N=pts.filter((x,i)=>!((mask>>i)&1));
 const a=new Int16Array(64);for(let x of P)a[x]++;for(let x of N)a[x]--;walsh(a);let zeros=[];for(let i=63;i>0;i--)if(!mod(a[i]))zeros.push(i);
 let [B,rest]=descendingBasis(zeros),count=2**rest.length;assert(count<2**24,'gauge size');st.charts++;st.signs+=count;
 let low=64,upperPlus=19-p,upperMinus=9+p,flip=mod(upperPlus-upperMinus)!==1;
 if(flip)[upperPlus,upperMinus]=[upperMinus,upperPlus];
 // physical small plus set is the marked set iff p <=6; G opposite to normalized upper +.
 let G,H;if((p<=6)!==flip){G=N;H=P}else{G=P;H=N}
 const f=new Int16Array(64),r=new Uint8Array(64),def=new Int16Array(64);
 for(let mask2=0;mask2<count;mask2++){
   f.fill(0);f[0]=1;for(let k of B)f[k]=1;for(let j=0;j<rest.length;j++)f[rest[j]]=(mask2>>j&1)?-1:1;
   walsh(f);
   let p0=0,n0=0;for(let x=0;x<64;x++){r[x]=mod(f[x]);if(r[x]===1)p0++;else if(r[x]===2)n0++}
   low=Math.min(low,p0+n0);if(p0+n0>28)continue;st.supportPass++;assert(p!==0,'support counterexample');
   const gx=2*upperPlus+upperMinus-2*p0-n0,hx=upperPlus+2*upperMinus-p0-2*n0;
   assert(gx%3===0&&hx%3===0,'credit divisibility');let g=gx/3,h=hx/3;if(g<0||h<0)continue;st.colorPass++;
   // Build ordinary load by depositing each pair instead of querying each output.
   const w=new Int16Array(64);for(let y=0;y<64;y++)if(r[y]){
     const a=r[y]===1?2:1,b=3-a;for(let z of G)w[z^y]+=a;for(let z of H)w[z^y]+=b;
   }
   let mass=0;for(let x=0;x<64;x++){assert((8-w[x])%3===0,'physical residue');def[x]=Math.max(0,(8-w[x])/3);mass+=def[x]}
   if(mass>G.length*g+H.length*h){st.massReject++;continue}
   // Deposit each positive deficit site's translation incidence into separate budgets.
   const cg=new Int16Array(64),ch=new Int16Array(64);
   for(let x=0;x<64;x++)if(def[x]>0){for(let y of G)cg[x^y]++;for(let y of H)ch[x^y]++}
   let cap=Math.max(...cg)*g+Math.max(...ch)*h;
   assert(mass>cap,'registered counterexample p='+p);marginMin=Math.min(marginMin,mass-cap);st.registeredReject++;
 }st.minima[low]=(st.minima[low]||0)+1;
}
for(let q of [1,3,4,6]){
 stats[q]={0:newstats(),[q]:newstats(),[13-q]:newstats()};
 for(let i=0;i<A.G.length;i++){
   let pts=A.G[i][1];for(let [mark,...cs] of W[q][i]){
     if(cs[0]===-1){assert(i===95&&mark===63&&q===6,'special entry');special++;continue}
     for(let j=0;j<cs.length;j++)check(proj(pts,cs[j]),mark,cs.length===1?0:j===0?q:13-q,stats[q][cs.length===1?0:j===0?q:13-q])
   }
 }
}
// Actual bit-splitting in high nibble: choose the absent odd vector as bit generator.
const v=A.G[95][1];const missing=Array.from({length:16},(_,i)=>i).filter(x=>par[x]&&!v.includes(x*16));assert(missing.length===1,'missing bit');
const e=missing[0],V=descendingBasis(Array.from({length:15},(_,i)=>i+1).filter(x=>!par[x]))[0];assert(V.length===3,'V basis');let map=new Map();for(let i=0;i<16;i++){let x=(i&8)?e:0;for(let j=0;j<3;j++)if(i>>j&1)x^=V[j];map.set(x,i)}
let small=new Int16Array(256);for(let i=0;i<13;i++)small[(v[i]&15)+(map.get(v[i]>>4)<<4)]=i<6?1:-1;
walsh(small);let sq0=new Int16Array(128),sq1=new Int16Array(128),nz=0;
for(let k=0;k<128;k++){
 let a=k===0||!mod(small[k]), b=!mod(small[k+128]); // upper support at h=0,1
 assert(!(a&&b),'both upper nonzero');if(a||b){sq0[k]=sq1[k]=1;nz++}
}
walsh(sq0);walsh(sq1);let dirs=0;for(let k=1;k<128;k++)if(mod(sq0[k])&&mod(sq1[k]))dirs++;
assert(nz===121&&dirs===127&&special===1,'slice autocorrelation');
console.log(JSON.stringify({stats,projectionKernels:projectionCache.size,special,nonzeroSliceSpectrum:nz,nonzeroDirections:dirs,marginMin}));
