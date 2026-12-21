"use strict";
const I=n=>Array.from({length:n},(_,i)=>i);
const U=I(256), pop=Uint8Array.from(I(4096),v=>{let k=0;for(;v;v&=v-1)k++;return k});
const parity=(a,b)=>pop[a&b]&1, sum=a=>a.reduce((s,v)=>s+v,0);
function span(A){
 const V=[0], inV=new Uint8Array(4096);inV[0]=1;
 for(const a of A)if(!inV[a]){const n=V.length;for(let i=0;i<n;i++){const p=V[i]^a;V.push(p);inV[p]=1;}}
 return V;
}
function weights(n,s,f,lo=0){
 const a=Array(n).fill(0);
 function visit(i,left){if(i===n-1){if(left>=lo){a[i]=left;f(a);}return;}
  for(let v=lo;v<=left-(n-i-1)*lo;v++){a[i]=v;visit(i+1,left-v);}
 }visit(0,s);
}
function generators(r){
 const Z=I(1<<r), maps=[], A=[];
 function go(){
  if(A.length===r){maps.push(Z.map(z=>A.reduce((s,v,i)=>s^(z>>i&1?v:0),0)));return;}
  const V=new Set(span(A));for(const z of Z)if(!V.has(z)){A.push(z);go();A.pop();}
 }go();return maps;
}
function local4(){
 const Z=I(16), choices=[];
 const order=I(4), p=[];
 function rec(){if(p.length===4){choices.push(Z.map(z=>p.reduce((s,v,i)=>s^(z>>i&1?1<<v:0),0)));return;}
  for(const i of order)if(!p.includes(i)){p.push(i);rec();p.pop();}
 }rec();
 for(const i of order)for(const j of order)if(i!==j)choices.push(Z.map(z=>z^((z>>i&1)<<j)));
 return choices;
}
function compareCandidate(c,p,systematic){
 if(systematic&&[1,2,4,8].some(i=>c[p[i]]===0))return false;
 for(let i=1;i<c.length;i++)if(c[p[i]]!==c[i])return c[p[i]]<c[i];return false;
}
function validCols(c,n){
 let odd=false;
 for(let i=1;i<c.length;i++){
  const w=c.reduce((s,v,j)=>s+v*parity(i,j),0);
  if(w<3)return false;
  odd ||= w%2===1;
 }
 return odd&&sum(c)===n;
}
function characterIndex(c,n){
 const C=c.flatMap((v,i)=>Array(v).fill(i)), piv=[], free=[];
 let opts=new Map([[0,0]]);
 for(let j=0;j<C.length;j++){
  const z=C[j];
  if(opts.has(z)){free.push(j);continue;}
  const earlier=[...opts.entries()];for(const [v,w] of earlier)opts.set(v^z,w|(1<<j));
  piv.push(j);
 }
 const basis=free.map(j=>(1<<j)|opts.get(C[j])), W=U.map(i=>basis.reduce((s,v,j)=>s^(i>>j&1?v:0),0));
 if(basis.length!==8||C.length!==n||W.some(w=>C.reduce((s,k,j)=>s^(w>>j&1?k:0),0)!==0))throw Error("actual kernel dimension");
 const P=C.map((_,j)=>basis.reduce((s,v,i)=>s|(((v>>j)&1)<<i),0));
 if(P.includes(0)||new Set(P).size!==n||span(P).length!==256)throw Error("false physical sites");
 return {C,W,P};
}
function weightedExtras(c,extra,f){
 // Extras are weakly increasing on equal-code columns, an actual stabilizer permutation.
 const a=[], n=sum(c), C=c.flatMap((v,i)=>Array(v).fill(i));
 function visit(i,left){
  if(i===n){if(!left)f(a);return;}
  const min=i>0&&C[i]===C[i-1]?a[i-1]:0;
  let max=left;
  if(i<n-1&&C[i+1]===C[i]){let j=i+1;while(j<n&&C[j]===C[i])j++;max=Math.floor(left/(j-i));}
  for(let v=min;v<=max;v++){a[i]=v;visit(i+1,left-v);}
 }visit(0,extra);
}
function allowed(){
 const out=Array.from({length:3},()=>Array.from({length:29},()=>new Int16Array(4).fill(-1)));
 const ar=[1,3,5], masks=new Uint8Array(29);
 for(let ai=0;ai<3;ai++){
  const a=ar[ai];
  for(let f=-12;f<=12;f+=2)for(let q=-22;q<=22;q+=2){
   const num=(q+2*a)**2+f*f-37-3*a*a;
   if(num%6!==0)continue;const k=num/6;
   if(Math.abs(k)>12||k%2!==0)continue;
   const r=(f&2?2:0)+(q&2?1:0), row=out[ai][k+14];
   if(row[r]===-1||row[r]>f*f)row[r]=f*f;
   masks[k+14]|=1<<ai;
  }
 }
 masks[28]=4; // actual DC is not tested by the nontrivial square.
 return {out,masks,by:ar.map((a,i)=>[a,I(29).map(j=>j-14).filter(k=>k!==14&&(masks[k+14]>>i&1))])};
}
function colorTest(A){
 const f=[];
 for(let m=0;m<(1<<A);m++)if(pop[m&4095]+pop[m>>>12]===5){
  const pts=I(A).filter(i=>m>>i&1), rank=Math.log2(span(pts.map(i=>i^pts[0])).length);
  if(A===16&&rank!==4||A===8&&rank!==3)continue;
  const h=I(A).filter(i=>Math.abs(sum(pts.map(v=>1-2*parity(i,v))))===3);
  if(A===8&&h.length!==1||A===16&&(h.length!==5||span(h).length!==16||h.reduce((s,v)=>s^v,0)!==0))throw Error("false A5 high cosets");
  f.push({pts,h});
 }
 return {checked:f.length,hist:f.reduce((o,{h})=>(o[h.join(",")]=(o[h.join(",")]??0)+1,o),{})};
}
function intersections(V,type){
 const lead=new Uint16Array(256).fill(256), rows=[];
 for(let u=0;u<256;u++){
  if(lead[u]!==256)continue;
  let m=7;
  for(const v of V){lead[u^v]=u;m&=type[u^v];}
  if(!m||u===0&&!(m&4))return null;
  rows.push({u,m});
 }
 return {rows,lead};
}
function shortlist(V,R){
 const need=V.length===16?5:1, cand=R.rows.filter(o=>o.u&&(o.m&2)).map(o=>o.u),
  must=R.rows.filter(o=>o.u&&!(o.m&1)).map(o=>o.u);
 if(R.rows.filter(o=>o.m===2).length>need||cand.length<need)return null;
 return {need,cand,must,lead:R.lead};
}
function fullColorings(V,L,fn){
 const {need,cand,must,lead}=L, A=[];
 const set=new Set(cand);if(must.length>need||must.some(a=>!set.has(a)))return;
 function go(i){
  if(A.length===need){
   if(must.some(a=>!A.includes(a)))return;
   if(need===5&&(lead[A.reduce((s,v)=>s^v,0)]!==0||span(V.concat(A)).length!==256))return;
   fn(A);return;
  }
  for(let j=i;j<=cand.length-(need-A.length);j++){A.push(cand[j]);go(j+1);A.pop();}
 }go(0);
}
function xorEnergy(K,P,w,V,L,A,square){
 const mark=new Set(A), omega=P.reduce((s,v,i)=>s^(w[i]&1?v:0),0);
 const per=U.map(i=>i===0?null:square.out[L.lead[i]===0?2:mark.has(L.lead[i])?1:0][K[i]+14]);
 let min=Infinity, finite=0, below=0, arg=[];
 for(const u of U){
  let s=196;
  for(let i=1;i<256;i++){
   const k=(parity(u,i)?0:2)+(parity(u^omega,i)?0:1), p=per[i][k];
   if(p<0){s=Infinity;break;}s+=p;
  }
  if(s<Infinity){finite++;if(s<=3584)below++;if(s<min){min=s;arg=[];}if(s===min)arg.push(u);}
 }
 return {omega,min:Number.isFinite(min)?min:null,finite,below,arg};
}
function compile(K,P,w,V0,typ,square,stats,hits,c,z){
 const first=intersections(V0,typ);if(!first)return;
 stats.initialCoset++;
 const seen=new Set();
 function go(V,R){
  const key=[...V].sort((a,b)=>a-b).join(",");
  if(seen.has(key))return;seen.add(key);stats.visited++;
  if(V.length>=16){
   const L=shortlist(V,R);
   if(L){
    stats.countFeasible++;
    fullColorings(V,L,A=>{
     stats.patterns++;
     const energy=xorEnergy(K,P,w,V,L,A,square);
     if(energy.below)stats.energyOK++;
     hits.push({c:c.slice(),z:z.slice(),P:P.slice(),V:[...V].sort((a,b)=>a-b),A:A.slice(),K:K.slice(),energy});
    });
   }
   if(V.length===32)return;
  }
  for(const {u,m} of R.rows)if(u&&(m&4)){
   const T=V.concat(V.map(v=>v^u)), N=intersections(T,typ);
   if(N)go(T,N);
  }
 }
 go(V0,first);
}
function run(n,square){
 const r=n-8,Z=1<<r, maps=r===4?local4():generators(r), large=r===4;
 const stats={systematic:0,canonical:0,valid:0,weighted:0,forced:0,initialCoset:0,visited:0,countFeasible:0,patterns:0,energyOK:0},hits=[],axes=new Set([1,2,4,8]);
 weights(Z,large?8:n,orig=>{
  const c=large?orig.map((v,i)=>v+Number(axes.has(i))):orig;
  stats.systematic++;
  if(maps.some(p=>compareCandidate(c,p,large)))return;
  stats.canonical++;
  if(!validCols(c,n))return;
  stats.valid++;
  const {C,W,P}=characterIndex(c,n), base=W.map(w=>14-2*pop[w]), 
    histogram=Array(1<<r).fill(0);
  for(const v of C)histogram[v]++;
  weightedExtras(c,14-n,z=>{
   stats.weighted++;
   const w=z.map(v=>v+1), nz=I(n).filter(i=>z[i]!==0),
    K=base.map((k,i)=>k-2*sum(nz.map(j=>(W[i]>>j&1)*z[j])));
   const F=U.filter(i=>square.masks[K[i]+14]===4);
   const V0=span(F);
   if(V0.length>32||V0.some(i=>!(square.masks[K[i]+14]&4)))return;
   stats.forced++;
   const typ=Uint8Array.from(K,k=>square.masks[k+14]);
   compile(K,P,w,V0,typ,square,stats,hits,c,z);
  });
 });
 return {n,maps:maps.length,stats,hits};
}
const t=Date.now(), square=allowed(), report={9:null,10:null,11:null,12:null}, timings={};
const color={plane:colorTest(8),simplex:colorTest(16)};
for(let n=9;n<=12;n++){const q=Date.now();report[n]=run(n,square);timings[n]=Date.now()-q;}
const result={square:square.by,color,report,timings,elapsedMs:Date.now()-t};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;