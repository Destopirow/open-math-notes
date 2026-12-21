"use strict";
const I=n=>Array.from({length:n},(_,i)=>i), sum=a=>a.reduce((s,v)=>s+v,0), xor=a=>a.reduce((s,v)=>s^v,0);
function weight(x){let c=0;for(;x;x&=x-1)c++;return c;}
function combos(A,n,f){
 const tmp=[];function go(k){if(tmp.length===n){f(tmp);return;}for(let j=k;j<=A.length-(n-tmp.length);j++){tmp.push(A[j]);go(j+1);tmp.pop();}}
 go(0);
}
function span(A){const s=new Set([0]);for(const x of A)for(const y of [...s])s.add(x^y);return Math.log2(s.size);}
function affineRank(A){return A.length?span(A.map(x=>x^A[0])):-1;}
function fixed(n,m,fn){
 const s=Array(n).fill(0);
 function go(i,r){if(i===n-1){s[i]=r;fn(s);return;}for(let v=0;v<=r;v++){s[i]=v;go(i+1,r-v);}}
 go(0,m);
}
function con(a,b){
 const t=Array(a.length).fill(0);
 for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<a.length;j++)if(b[j])t[i^j]+=a[i]*b[j];
 return t;
}
function walsh(r){
 const x=r.slice();for(let gap=1;gap<x.length;gap*=2)for(let i=0;i<x.length;i+=gap*2)for(let j=i;j<i+gap;j++){const p=x[j],q=x[j+gap];x[j]=p+q;x[j+gap]=p-q;}
 return x;
}
function genuineRows(F,G,X,Z,R){
 if(sum(F)!==7||sum(G)!==7||con(F,G).some((v,i)=>v!==R[i]))throw Error("factors not same actual residual");
 const FX=con(F,X),GX=con(G,X),FZ=con(F,Z),GZ=con(G,Z);
 const remainders=I(8).flatMap(i=>[5*F[i]+2*FX[i]+2*GZ[i]-32,5*G[i]+2*GX[i]+2*FZ[i]-32]);
 return [remainders.every(x=>x%3===0),remainders.every(x=>x>=0)];
}
function generatedPerms3(){
 // Elementary basis moves, plus true translations. Their generated action is AGL(3,2).
 const p=[];
 for(let i=0;i<3;i++){
  p.push(I(8).map(x=>x^(1<<i)));
  for(let j=0;j<3;j++)if(i!==j)p.push(I(8).map(x=>x^((x>>i&1)<<j)));
 }
 // Certify the generators really give all 8*7*6*4 affine permutations.
 const src=I(8), generate=new Map([[src.join(""),src]]), queue=[src];
 for(let k=0;k<queue.length;k++)for(const g of p){
  const v=queue[k].map(x=>g[x]), key=v.join("");
  if(!generate.has(key)){generate.set(key,v);queue.push(v);}
 }
 if(queue.length!==1344)throw Error("incomplete affine group");
 return p;
}
function orbitsZ(){
 const elems=new Set();
 for(let mask=0;mask<3**8;mask++){
  let t=mask,z=[];for(let i=0;i<8;i++){z.push(t%3);t=Math.floor(t/3);}
  if(sum(z)===9)elems.add(z.join(""));
 }
 const original=elems.size, p=generatedPerms3(), info={};
 while(elems.size){
  const first=elems.values().next().value, queue=[first], orbit=new Set(queue);
  for(let k=0;k<queue.length;k++)for(const g of p){
   const key=g.map(x=>queue[k][x]).join("");
   if(!orbit.has(key)){orbit.add(key);queue.push(key);}
  }
  for(const key of queue)if(!elems.delete(key))throw Error("ranges overlap or illegal z");
  info[queue.sort()[0]]=queue.length;
 }
 return {original,info};
}
function distanceProof(){
 const simplex=[0,1,2,4,8], forbid=new Set();
 for(const x of simplex)for(const y of simplex)if(x!==y)forbid.add(x^y);
 let pair=0, triple=0;
 combos(I(16),2,C=>{if(!forbid.has(C[0]^C[1]))pair++;});
 combos(I(16),3,C=>{if(!forbid.has(C[0]^C[1])&&!forbid.has(C[0]^C[2])&&!forbid.has(C[1]^C[2]))triple++;});
 return {forbid:[...forbid].sort((a,b)=>a-b),weightBuckets:[...forbid].reduce((s,w)=>(s[weight(w)]++,s),[0,0,0,0,0]),pair,triple};
}
function simplex(){
 const orbit=orbitsZ(), pool=[], possible=new Set();
 fixed(8,7,F=>{
  const h=walsh(F);
  if(h.some(x=>x%2===0||Math.abs(x)>7))throw Error("bad odd factor");
  pool.push({F:[...F],h});
 });
 for(const a of [-7,-5,-3,-1,1,3,5,7])for(const b of [-7,-5,-3,-1,1,3,5,7])possible.add(a*b);
 const xs=[];fixed(8,13,X=>xs.push([...X]));
 const stats={};
 for(const [key,orbitSize] of Object.entries(orbit.info)){
  const Z=[...key].map(Number), marks=[0,0,0,0,0], separate=[0,0];
  const example=[];
  for(const X of xs){
   const XZ=con(X,Z), R=I(8).map(i=>32-10*Z[i]-XZ[i]);
   if(R.some(x=>x<0))continue;
   marks[0]++;
   const H=walsh(R);
   if(H.some(v=>!possible.has(v)))continue;
   marks[1]++;
   let hit=false;
   for(const {F,h} of pool){
    const Ghat=[];
    for(let i=0;i<8;i++){
     if(H[i]%h[i]!==0||Math.abs(H[i]/h[i])>7)break;
     Ghat.push(H[i]/h[i]);
    }
    if(Ghat.length!==8)continue;
    const Gs=walsh(Ghat);
    if(Gs.some(x=>x<0||x%8!==0))continue;
    const G=Gs.map(x=>x/8);
    marks[2]++;
    const [congruence,positivity]=genuineRows(F,G,X,Z,R);
    separate[0]+=congruence;separate[1]+=positivity;
    if((congruence||positivity)&&example.length<1)example.push({X,Z,F,G,R,congruence,positivity});
    if(congruence&&positivity){marks[3]++;hit=true;}
   }
   if(hit)marks[4]++;
  }
  stats[key]={orbitSize,marks,separate,example};
 }
 return {distance:distanceProof(),orbit,xUniverse:xs.length,fUniverse:pool.length,stats};
}
function codeOrbitKey(P){
 const nontrivial=[];
 for(let m=1;m<(1<<P.length);m++)if(weight(m)%2===0&&xor(P.filter((_,i)=>m&(1<<i)))===0)nontrivial.push(m);
 if(nontrivial.length!==7)throw Error("wrong actual relation dimension");
 let best=null, bases=0;
 for(const a of nontrivial)for(const b of nontrivial)if(a!==b)for(const c of nontrivial)if(c!==a&&c!==b&&c!==(a^b)){
  const hist=Array(8).fill(0);
  for(let i=0;i<P.length;i++){const m=1<<i,s=+(!!(a&m))+2*+(!!(b&m))+4*+(!!(c&m));hist[s]++;}
  // Reverse is immaterial, but agrees with the canonical least color string of the public scheme.
  const key=hist.join("");if(best===null||key<best)best=key;bases++;
 }
 if(bases!==168)throw Error("incorrect basis count");
 return best;
}
function slotCheck(C,D,q){
 const h=I(32).map(u=>8-8*Number(C.includes(u))-2*Number(C.includes(u^q)));
 const witness=[], singles=[];
 for(let u=0;u<32;u++)for(let v=u;v<32;v++){
  const y=u===v?[u]:[u,v], cap=sum(y.map(a=>h[a])), hist=[0,0,0];
  for(const d of D){const c=y.reduce((s,z)=>s+Number(C.includes(z^d)),0);hist[c]+=d===q?3:4;}
  if(sum(hist)<13)throw Error("least mass fill undefined");
  const min=Math.max(0,13-hist[0])+Math.max(0,13-hist[0]-hist[1]);
  if(min>cap){
   const ev={y,min,cap,hist,gap:min-cap};
   if(y.length===1)singles.push(ev);
   witness.push(ev);
  }
 }
 witness.sort((a,b)=>a.y.length-b.y.length||b.gap-a.gap||a.y[0]-b.y[0]||(a.y[1]??0)-(b.y[1]??0));
 return {first:witness[0],N:witness.length,one:singles.length};
}
function plane(){
 const basis=[0,1,2,4,8,16], other=I(32).filter(x=>!basis.includes(x));
 const orbits={};let completions=0;
 combos(other,3,ex=>{
  completions++;const C=basis.concat(ex), key=codeOrbitKey(C), entry=orbits[key]??={C,n:0};
  orbits[key]=entry;entry.n++;
 });
 let records=0, excluded=0, single=0, smallest=100;
 for(const p of Object.values(orbits)){
  const C=p.C, diffs=new Uint8Array(32);for(const x of C)for(const y of C)diffs[x^y]=1;
  p.D=I(32).filter(v=>!diffs[v]);p.rank=span(p.D);
  if(p.rank<5){excluded++;continue;}
  p.checks=[];
  for(const q of p.D){
   const e=slotCheck(C,p.D,q);p.checks.push({q,...e});
   if(!e.first)throw Error("no honest plane witness");
   records++;single+=e.one>0;smallest=Math.min(smallest,e.first.gap);
  }
 }
 // True half carrier after an actual plane, if C's affine rank is 4.
 const half={xAndqOutside:9*2>16,capMass:8*16,planeSaturatesMass:8*9,insideOrdinary:8*16-8*9,FGmass:7*7};
 return {completions,orbits,records,excluded,single,smallest,half};
}
function upstreamS(){
 // Ordinary factor in one two-label coset of the real H-sized carrier.
 const z=[];
 for(let a=0;a<=7;a++)for(let b=0;b<=7;b++)if(a*b+(7-a)*(7-b)===13)z.push([a,b]);
 return {disjointSmass:18,mixedWmass:23,rankAtMost5Zcap:4*Math.floor(64/23),rank6FibreCap:Math.floor(128/23),rank6Z:[4,5],requiredFactorMass:128-23*5,passes:z};
}
const t=Date.now(), S=upstreamS(),m=Date.now(),F=simplex(),n=Date.now(),P=plane();
const table={
 "11111112":[0,0,0,0,0],"00012222":[8714,307,96,0,0],"00021222":[658,24,0,0,0],
 "00111222":[6138,119,32,0,0],"00121212":[1540,28,64,0,0],"01111122":[7147,210,272,0,0]
};
if(Object.keys(F.stats).length!==6||Object.entries(table).some(([k,v])=>F.stats[k]?.marks.join()!==v.join())||
   F.stats["00012222"].separate.join()!=="48,0"||F.stats["01111122"].separate.join()!=="0,16"||
   F.distance.triple!==0||S.passes.length||P.completions!==2600||P.records!==27||Object.keys(P.orbits).length!==6||P.half.insideOrdinary<=P.half.FGmass)throw Error("finite audit mismatch");
const result={upstreamS:S,simplex:F,plane:P,timing:{S:m-t,simplex:n-m,plane:Date.now()-n,total:Date.now()-t}};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;