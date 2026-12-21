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

const signs=U.map(v=>Int8Array.from(U,i=>parity(v,i)?-1:1));
function exactJets(){
 const map=new Map();
 for(const a of [-5,-3,-1,1,3,5])for(let f=-12;f<=12;f+=2)for(let q=-22;q<=22;q+=2){
  const k=((q+2*a)**2+f*f-37-3*a*a)/6;if(Math.abs(k)>12||k%2!==0)continue;
  const ellF=Number((f&3)===0),ellQ=Number((q&3)===0);
  const Fjet=((14-2*ellF-f)&7)>>2,Qjet=((22-2*ellQ-q)&7)>>2;
  const key=[a,k,ellF,ellQ].join(":"), o=map.get(key)??{v:Infinity,bits:0};
  o.v=Math.min(o.v,f*f); o.bits|=1<<(Fjet+2*Qjet);map.set(key,o);
 }
 return map;
}
const jets=exactJets(), masks=allowed().masks;
const JE=new Int8Array(6*29*4).fill(-1), JB=new Uint8Array(6*29*4);
const aaIndex=new Int8Array(11).fill(-1);
for(const [i,a] of [-5,-3,-1,1,3,5].entries())aaIndex[a+5]=i;
function jetId(a,k,p,r){return ((aaIndex[a+5]*29+k+14)<<2)+2*p+r;}
for(const [key,o] of jets){
 const [a,k,p,r]=key.split(":").map(Number), idx=jetId(a,k,p,r);
 JE[idx]=o.v;JB[idx]=o.bits;
}
// Energy entries may exceed 127; the only such value is 144, use a positive-bearing typed table.
const EM=new Int16Array(JE.length).fill(-1);
for(const [key,o] of jets){const [a,k,p,r]=key.split(":").map(Number);EM[jetId(a,k,p,r)]=o.v;}
function columnsSource(){
 const ts=[], map=local4(), stats=[0,0,0];
 weights(16,8,orig=>{
  const c=orig.map((v,i)=>v+Number(i===1||i===2||i===4||i===8));stats[0]++;
  if(map.some(p=>compareCandidate(c,p,true)))return;stats[1]++;
  if(!validCols(c,12))return;stats[2]++;
  const {C,W,P}=characterIndex(c,12);
  const B=I(8).map(i=>P.indexOf(1<<i));
  if(B.includes(-1)||new Set(B).size!==8)throw Error("actual free basis not located");
  ts.push({C,P,baseIdx:P.map((_,j)=>B.indexOf(j)),c,tau:C.reduce((a,b)=>a^b,0),base:W.map(v=>12-2*pop[v])});
 });return {ts,stats};
}
function gramRows(P){
 const r=Array(8).fill(0);
 for(const p of P)for(let i=0;i<8;i++)if(p>>i&1)r[i]^=p;
 return r;
}
function toggle(r,u){for(let i=0;i<8;i++)if(u>>i&1)r[i]^=u;}
function omegaRows(gram,u){const r=gram.slice();toggle(r,u);return r;}
function pairMoment(P){
 const u=P.reduce((s,v)=>s^v,0);return {u,M:omegaRows(gramRows(P),u)};
}
function mul(M,x){let s=0;for(let i=0;i<8;i++)if(x>>i&1)s^=M[i];return s;}
function matrixRank(A){
 const B=new Int16Array(8);let r=0;
 for(let a of A)while(a){const j=31-Math.clz32(a);if(B[j])a^=B[j];else{B[j]=a;r++;break;}}
 return r;
}
const anti=U.map(w=>{
 if(!w)return I(8).map(i=>1<<i);
 const b=w&-w;
 return I(8).map(i=>1<<i).filter(e=>e!==b).map(e=>e^(e&w?b:0));
});
function quotientRank(M,w){
 if(!w)return matrixRank(M);
 const B=anti[w];
 return matrixRank(B.map(t=>{
  const a=mul(M,t);let b=0;
  for(let i=0;i<B.length;i++)b|=parity(a,B[i])<<i;
  return b;
 }));
}
const feature=U.map(x=>{
 let b=BigInt(x),p=8;
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){
  if((x>>i&1)&&(x>>j&1))b|=1n<<BigInt(p);p++;
 }
 return b;
});
const combinations=I(16).map(bits=>[1,2,3].flatMap(h=>{
 const vals=I(4).filter(i=>bits>>i&1).map(z=>parity(z,h));
 return vals.length&&vals.every(v=>v===vals[0])?[[h,vals[0]]]:[];
}));
function residueSystem(A,K,w,u){
 const a=U.map(i=>sum(A.map(v=>signs[v][i]))), v=u^w;
 const pivot=Array(72).fill(0n), target=new Uint8Array(72);
 let rows=0, rk=0, first=null, allRows=0;
 for(let i=1;i<256;i++){
  const id=jetId(a[i],K[i],parity(u,i),parity(v,i)), mask=JB[id];
  if(!mask)throw Error("energy pass has empty character entry");
  allRows+=combinations[mask].length;
  if(first)continue;
  for(const [h,val] of combinations[mask]){
   rows++;let b=(h&1?feature[i]:0n)^(h&2?feature[i]<<36n:0n), d=val, born=false;
   for(let j=0;j<72&&b;j++)if(b&(1n<<BigInt(j))){
    if(pivot[j]){b^=pivot[j];d^=target[j];}
    else{pivot[j]=b;target[j]=d;born=true;rk++;break;}
   }
   if(!born&&!b&&d){first={character:i,rows,rk};break;}
  }
 }
 return {first,rk,rows,allRows};
}
function actualA(V,C){
 const W=U.filter(u=>V.every(t=>!parity(t,u)));
 if(C.length===1)return W.filter(u=>!parity(C[0],u)).concat(W.find(u=>parity(C[0],u)));
 const src=C.slice(0,4);
 return [0,...I(4).map(i=>W.find(u=>src.every((x,j)=>parity(x,u)===Number(i===j))))];
}
function checkA(V,L,C,A){
 const colors=new Set(C);
 if(new Set(A).size!==5||A.some(x=>x===undefined))throw Error("false reconstruction");
 if(U.some(i=>Math.abs(sum(A.map(v=>signs[v][i])))!==(L.lead[i]===0?5:colors.has(L.lead[i])?3:1)))throw Error("wrong reconstructed A signs");
}
function candidateEnergy(A,K,w,u){
 let s=196;const v=u^w;
 for(let i=1;i<256;i++){
  let a=0;for(const x of A)a+=signs[x][i];
  const p=EM[jetId(a,K[i],parity(u,i),parity(v,i))];
  if(p<0)return Infinity;
  s+=p;if(s>3584)return s;
 }
 return s;
}
function same(B,A){return B.length===A.length&&B.every((w,i)=>w===A[i]);}
function terminal(C0,q,w,K,V0,typ,M,omega,stats,hits){
 const root=intersections(V0,typ);if(!root)return;
 stats.initialCoset++;const seen=new Set();
 function go(V,R){
  const key=[...V].sort((a,b)=>a-b).join(",");
  if(seen.has(key))return;seen.add(key);stats.visited++;
  if(V.length>=16){
   const L=shortlist(V,R);
   if(L){
    stats.countFeasible++;
    fullColorings(V,L,high=>{
     stats.patterns++;
     const A=actualA(V,high);checkA(V,L,high,A);
     const o=pairMoment(A).M, diff=M.map((v,i)=>v^o[i]), us=[];
     for(const u of U){
      const cross=I(8).map(i=>(u>>i&1?omega:0)^(omega>>i&1?u:0));
      if(same(cross,diff))us.push(u);
     }
     if(!us.length)return;
     stats.omegaMatch++;const good=[];
     for(const u of us){const e=candidateEnergy(A,K,omega,u);if(e<=3584)good.push({u,e});}
     if(!good.length)return;
     stats.weakEnergy++;
     for(const {u,e} of good){
      stats.jetTest++;
      const B=residueSystem(A,K,omega,u);
      if(!B.first)stats.jetPass++;
      hits.push({seed:C0.c,q,w,P:C0.P.concat(q),A,V:[...V].sort((a,b)=>a-b),high:high.slice(),omega,u,e,B});
     }
    });
   }
   if(V.length===32)return;
  }
  for(const {u,m} of R.rows)if(u&&(m&4)){
   const T=V.concat(V.map(v=>v^u)), N=intersections(T,typ);
   if(N)go(T,N);
  }
 }
 go(V0,root);
}
function ledger(models){
 const stats={insertions:0,weighted:0,force:0,basicOmega:0,initialCoset:0,visited:0,countFeasible:0,patterns:0,omegaMatch:0,weakEnergy:0,jetTest:0,jetPass:0},hits=[],seen=new Uint8Array(256),vseq=new Uint16Array(32);
 for(const M0 of models){
  const {C,P,baseIdx,tau,base}=M0,H=gramRows(P), B0=P.reduce((s,v)=>s^v,0), Pset=new Set(P);
  const possible=U.filter(i=>i>0&&[6,8,10,-10,-12].includes(base[i]));
  for(let q=1;q<256;q++)if(!Pset.has(q)){
   stats.insertions++;
   const tau13=tau+16*(1-(pop[q]&1)), mask=signs[q];
   function process(w){
    stats.weighted++;
    let n=1;seen.fill(0);seen[0]=1;vseq[0]=0;
    const W=signs[w];
    for(const i of possible){
     const d=base[i]+mask[i]+W[i];
     if((d!==8&&d!==-12)||seen[i])continue;
     if(n>=32)return;
     for(let j=0;j<n;j++){
      const v=i^vseq[j];if(!(masks[base[v]+mask[v]+W[v]+14]&4))return;
      vseq[n+j]=v;seen[v]=1;
     }n*=2;
    }
    stats.force++;
    const omega=B0^q^w, grid=H.slice();toggle(grid,q);toggle(grid,w);
    const M=omegaRows(grid,omega), r=quotientRank(M,omega);
    if(r>4||!omega&&r!==2&&r!==4)return;
    stats.basicOmega++;
    const K=U.map(i=>base[i]+mask[i]+W[i]),typ=Uint8Array.from(K,k=>masks[k+14]);
    terminal(M0,q,w,K,Array.from(vseq.slice(0,n)),typ,M,omega,stats,hits);
   }
   process(q);
   for(let i=0;i<P.length;i++){
    const j=baseIdx[i], c=C[i]+16*Number(j>=0&&(q>>j&1));
    if(c===0||c===tau13)process(P[i]);
   }
  }
 }
 return {stats,hits};
}
function scopedControl(){
 const P=[1,2,4,8,12,10,9,16,32,64,128,247,7],A=[0,119,144,160,192], d=8, W=P.concat(d);
 const K=U.map(i=>sum(W.map(v=>signs[v][i]))), omega=pairMoment(W).u;
 return {omega,E:candidateEnergy(A,K,omega,7),residue:residueSystem(A,K,omega,7),omegaAgreement:pairMoment(W).M.map((v,i)=>v^pairMoment(A).M[i])};
}
function checkGramIdentity(){
 // Compare occurrence-count matrix with an explicit pair traversal, including duplicates.
 const examples=[[],[1,1],[1,2,4,8],[9,9,13,28,31,255],[3,15,12,7,9], [255,254,36,36,46,242,104,8]];
 for(const S of examples){
  const d=Array(8).fill(0), fast=pairMoment(S).M;
  for(let i=0;i<S.length;i++)for(let j=0;j<i;j++)for(let k=0;k<8;k++)d[k]^=(S[i]>>k&1?S[j]:0)^(S[j]>>k&1?S[i]:0);
  if(!same(d,fast))throw Error("physical pair moment mismatch");
 }
 return examples.length;
}
const time=Date.now(), C=columnsSource(),t1=Date.now();
if(C.stats.join()!=="490314,7317,3774")throw Error("model coverage");
const R=ledger(C.ts),t2=Date.now();
const result={compiler:C.stats,stats:R.stats,hits:R.hits,jetControl:scopedControl(),gramSamples:checkGramIdentity(),timings:{compiler:t1-time,core:t2-t1,total:t2-time}};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;