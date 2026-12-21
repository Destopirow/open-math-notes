"use strict";
const I=n=>Array.from({length:n},(_,i)=>i);
const U=I(256), pop=Uint8Array.from(I(4096),v=>{let k=0;for(;v;v&=v-1)k++;return k});
const parity=(a,b)=>pop[a&b]&1, sum=a=>a.reduce((s,v)=>s+v,0);
function span(A){
 const V=[0], inV=new Uint8Array(16384);inV[0]=1;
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

const hw = Uint8Array.from(I(16384),v=>pop[v&4095]+pop[v>>12]);
function directWHT(a){const s=a.slice();for(let gap=1;gap<s.length;gap*=2)for(let i=0;i<s.length;i+=gap*2)for(let j=i;j<i+gap;j++){const v=s[j],w=s[j+gap];s[j]=v+w;s[j+gap]=v-w;}return s;}
function subcodes(){
 const allowed=new Set([3,4,5,8,11,12,13]);
 let previous=[[14]], table=[], all=[];
 for(let r=1;r<=5;r++){
  const maps=r<5?generators(r):null, out=new Map();let total=0;
  for(const p of previous){
   const q=Array(p.length).fill(0);
   function split(i){
    if(i<p.length){for(let z=0;z<=p[i];z++){q[i]=z;split(i+1);}return;}
    const v=directWHT(p.map((c,k)=>c-2*q[k]));
    if(v.some(w=>!allowed.has((14-w)/2)))return;
    total++;
    const P=p.map((c,k)=>c-q[k]).concat(q);
    let winner=P;
    if(maps)for(const m of maps){
     let a=1;while(a<m.length&&P[m[a]]===winner[a])a++;
     if(a<m.length&&P[m[a]]<winner[a])winner=m.map(i=>P[i]);
    }
    const key=winner.join(":");if(!out.has(key))out.set(key,winner);
   }split(0);
  }
  previous=[...out.values()];table.push([total,previous.length]);all[r]=previous;
 }
 return {table,all};
}
function reduceBasis(rows,N){
 const p=Array(N).fill(0);
 for(let v of rows)while(v){const bit=31-Math.clz32(v);if(p[bit])v^=p[bit];else{p[bit]=v;break;}}
 return p;
}
function quotient(c,r){
 const C=c.flatMap((v,i)=>Array(v).fill(i));
 const A=I(r).map(i=>C.reduce((s,v,j)=>s|(((v>>i)&1)<<j),0));
 const D=span(A), B=reduceBasis(A,14), piv=I(14).reduce((s,i)=>s|((B[i]?1:0)<<i),0); 
 const allow1=(1<<2)|(1<<5)|(1<<6)|(1<<7)|(1<<9)|(1<<10);
 const allow3=(1<<1)|(1<<4)|(1<<7)|(1<<8)|(1<<9)|(1<<11)|(1<<12);
 const type=new Uint8Array(16384), reps=[];
 for(let i=1;i<16384;i++)if(!(i&piv)){
  let a=3;
  for(const d of D){const b=1<<hw[i^d];a&=Number(!!(b&allow1))+2*Number(!!(b&allow3));if(!a)break;}
  if(a){reps.push(i);type[i]=a;}
 }
 return {C,A,reps,type};
}
function highSets(W,zt,r,visit){
 const m=r===4?5:1,cand=W.filter(x=>x&&(zt[x]&2)),must=W.filter(x=>x&&!(zt[x]&1));
 if(cand.length<m||W.filter(x=>zt[x]===2).length>m)return false;
 const s=[];
 function go(j){
  if(s.length===m){
   if(must.some(w=>!s.includes(w)))return;
   if(m===5&&(s.reduce((a,b)=>a^b,0)!==0||span(s).length!==16))return;
   visit(s);return;
  }
  for(let i=j;i<=cand.length-(m-s.length);i++){s.push(cand[i]);go(i+1);s.pop();}
 }go(0);
 return true;
}
function makeActual(C,r,W,A){
 const B=[];let S=[0], Z=new Set(S);
 for(const u of W)if(!Z.has(u)){B.push(u);S=S.concat(S.map(v=>v^u));Z=new Set(S);}
 if(B.length+r!==8)throw Error("wrong real E/D shape");
 const P=C.map((v,i)=>v+B.reduce((s,w,j)=>s|(((w>>i)&1)<<(r+j)),0));
 const T=A.map(w=>S.indexOf(w)<<r), V=I(1<<r), lead=U.map(i=>i&~((1<<r)-1));
 const Am=actualA(V,T);checkA(V,{lead},T,Am);
 return {P,Am,V,T,B};
}
function options(){
 const J=new Map();
 for(const a of [-5,-3,-1,1,3,5])for(let f=-12;f<=12;f+=2)for(let q=-22;q<=22;q+=2){
  const k=((q+2*a)**2+f*f-37-3*a*a)/6;if(Math.abs(k)>12||k%2!==0)continue;
  const p=Number((f&3)===0),r=Number((q&3)===0),i=jetId(a,k,p,r);
  const F=((14-2*p-f)&15)>>2,Q=((22-2*r-q)&15)>>2;
  const z=J.get(i)??{s:new Set(),r16:0,r8:0,min:Infinity};z.s.add(f*f); z.r16|=1<<(F+4*Q); z.r8|=1<<((F&1)+2*(Q&1));z.min=Math.min(z.min,f*f);J.set(i,z);
 }
 return J;
}
const localOpt=options();
function squareRows(K,A,omega,u){
 const a=U.map(i=>sum(A.map(v=>signs[v][i]))), v=u^omega, opt=[];
 let energy=196;opt.push({s:new Set([196]),min:196});
 for(let i=1;i<256;i++){
  const z=localOpt.get(jetId(a[i],K[i],parity(u,i),parity(v,i)));
  if(!z)return null;opt.push(z);energy+=z.min;
  if(energy>3584)return null;
 }
 return {opt,energy};
}
function polyM(deg){
 const terms=U.filter(i=>i>0&&hw[i]<=deg).sort((a,b)=>hw[a]-hw[b]||a-b);
 return {n:terms.length,rows:U.map(x=>terms.reduce((s,t,j)=>s|(((x&t)===t)?1n<<BigInt(j):0n),0n))};
}
const qm=polyM(2), bm=polyM(4);
function independentResidueSystem(opt,degree=2){
 const n=degree===2?72:396, pivot=Array(n).fill(0n), value=new Uint8Array(n), pairCount=degree===2?4:16;
 let rank=0, first=null, allRows=0;
 for(let i=1;i<256;i++){
  const Z=degree===2?opt[i].r8:opt[i].r16;
  if(!Z)throw Error("empty real residue options");
  for(let w=1;w<pairCount;w++){
   let found=0;
   for(let b=0;b<pairCount;b++)if(Z>>b&1)found|=1<<(hw[w&b]&1);
   if(found!==1&&found!==2)continue;
   allRows++;
   let a=degree===2?((w&1?qm.rows[i]:0n)^(w&2?qm.rows[i]<<36n:0n)):
      ((w&1?qm.rows[i]:0n)^(w&2?bm.rows[i]<<72n:0n)^(w&4?qm.rows[i]<<36n:0n)^(w&8?bm.rows[i]<<234n:0n));
   let v=Number(found===2), born=false;
   for(let j=0;j<n&&a;j++)if(a&(1n<<BigInt(j))){
    if(pivot[j]){a^=pivot[j];v^=value[j];}
    else{pivot[j]=a;value[j]=v;rank++;born=true;break;}
   }
   if(!born&&!a&&v&&!first)first={i,w,rank,allRows};
  }
 }
 return {first,rank,allRows};
}
function actualInverse(opts,energy){
 const sq=opts.map(o=>o.min), B=directWHT(sq);
 if(energy===3584){
  const bad=U.filter(t=>t&&(B[t]<0||B[t]%512!==0));
  return {energy,B8:[B[8],256],badAt8:bad.includes(8),bad:bad.map(t=>[t,B[t]])};
 }
 const extra=(3584-energy)/16, d=opts.map(o=>[...o.s].sort((a,b)=>a-b).map(v=>(v-o.min)/16));
 if(extra!==24||d.some(s=>s.some(v=>!Number.isInteger(v)||v<0)))throw Error("wrong true residual energy");
 if(B[0]!==3200||B[128]!==1152||[B[1],B[129]].sort((a,b)=>a-b).join()!=="128,2176"||
   I(16).some(j=>j!==0&&j!==8&&(B[16*j]!==384||B[16*j+1]!==-128)))throw Error("different actual tail frame/target spectra");
 const allowed=(t)=>I(49).map(i=>i-24).filter(v=>(B[t]+16*v)>=0&&(B[t]+16*v)%512===0);
 const sets={origin:[24],endpoint:allowed(128),others:allowed(16),affine:allowed(17),s1:allowed(1),s2:allowed(129)};
 const hypothetical=[];
 for(const a of sets.endpoint)for(let count=1;count<=2;count++)hypothetical.push({a,count,delta0:(24+a+14*8-32*count)/16});
 if(hypothetical.some(o=>o.delta0<=0))throw Error("not enough positivity to discard negative support");
 const m=(24+24+14*8)/16;
 const block0=d.slice(0,16);
 if(m!==10||block0.some(z=>z.some(v=>v!==0&&v!==4)))throw Error("true block0 options mismatch");
 // The genuine support deductions at T and its affine coset imply negative-sign parity on 128 and
 // the following full inverse projection; nothing is inferred from the mod16 affine system.
 const y=I(16).map(i=>i===0?24:i===8?-8:8), delta=directWHT(y).map(v=>v/16);
 if(delta.join()!=="8,0,0,0,0,0,0,0,2,2,2,2,2,2,2,2")throw Error("wrong projected true masses");
 const possibilities=[];
 for(const a of sets.s1)for(const b of sets.s2){const m=I(16).map(i=>i===0?a:i===8?b:8), w=directWHT(m).map(v=>v/16);
  if(w.every((v,i)=>Math.abs(v)<=delta[i]))possibilities.push({a,b,w});
 }
 if(possibilities.length!==2||possibilities.some(p=>p.a+p.b!==16||p.w[0]!==delta[0]))throw Error("wrong same-origin signed block bound");
 const low=I(16).filter(i=>!(i%2)&&d[i].includes(4));
 if(low.join()!=="2,4,8")throw Error("wrong actual low block");
 const high=[];
 for(let g=8;g<16;g++){
  const J=I(16).map(i=>g*16+i);
  if(J.some(i=>d[i].some(v=>v!==0&&v!==1&&v!==4)))throw Error("unexpected allowed d in high half");
  const a=J.filter(i=>d[i].includes(1));if(a.length!==2)throw Error("wrong exact positions");
  high.push(...a);
 }
 const trials=[];
 for(let j=0;j<low.length;j++)for(let k=j+1;k<low.length;k++){
  const A=U.map(i=>high.includes(i)?1:low[j]===i||low[k]===i?4:0);
  if(sum(A)!==24||A.some((v,i)=>!d[i].includes(v)))throw Error("not a real allowed increment option");
  const T=directWHT(A), num=B[30]+16*T[30];trials.push({pair:[low[j],low[k]],t30:[num,256],Td:T[30]});
 }
 return {energy,extra,B,opts:sets,hypothetical,delta,possibilities,low,high,trials};
}
function readActual(r,E,counters,rows,record,patternsByOmega){
 const {P,Am}=record, K=U.map(i=>sum(P.map(v=>signs[v][i]))), M=pairMoment(P), N=pairMoment(Am);
 patternsByOmega[Number(M.u!==0)]++;
 counters.A++;
 let hasX=false, hasE=false, has8=false;
 for(const u of U){
  const B=I(8).map(i=>(u>>i&1?M.u:0)^(M.u>>i&1?u:0));
  if(!M.M.every((v,i)=>v===(B[i]^N.M[i])))continue;
  hasX=true;const res=squareRows(K,Am,M.u,u);
  if(!res)continue;
  hasE=true;counters.energy++;
  const rec=independentResidueSystem(res.opt);
  if(rec.first)continue;
  has8=true;counters.mod8++;
  const inv=actualInverse(res.opt,res.energy);
  if(res.energy===3584){
   if(!inv.badAt8||inv.B8[0]!==384)throw Error("unexpected first inverse tap");
   counters.inverse8++;
   E.push({r,P,Am,u,omega:M.u,rank8:rec.rank,inv:{energy:inv.energy,B8:inv.B8,bad:inv.bad}});
  } else {
   const wide=independentResidueSystem(res.opt,4);
   if(wide.first||wide.rank!==278||inv.trials.some(q=>q.t30[0]!==-128))throw Error("unexpected genuine negative control");
   counters.last++;
   E.push({r,P,Am,u,omega:M.u,rank8:rec.rank,wide,inv});
  }
 }
 counters.omega+=hasX;
 counters.energyRecords+=hasE;
 counters.mod8Records+=has8;
}
function scan(codes){
 const report={},E=[];
 for(const r of [4,5]){
  const rows={D:0,permitted:0,partial:0,complete:0,distinct:0,amount:0,patterns:0},
  S={A:0,omega:0,energy:0,mod8:0,energyRecords:0,mod8Records:0,inverse8:0,last:0}, O=[0,0];
  const time=Date.now();
  for(const c of codes[r]){
   const {C,reps,type}=quotient(c,r);rows.D++;rows.permitted+=reps.length;
   const memo=new Set();
   function extend(W){
    const key=W.join(":");if(memo.has(key))return;
    memo.add(key);rows.partial++;
    if(W.length===1<<(8-r)){
     rows.complete++;
     const B=[];let Bset=[0],Z=new Set(Bset);
     for(const u of W)if(!Z.has(u)){B.push(u);Bset=Bset.concat(Bset.map(i=>i^u));Z=new Set(Bset);}
     const P=C.map((v,i)=>v+B.reduce((s,w,j)=>s|(((w>>i)&1)<<(r+j)),0));
     if(P.includes(0)||new Set(P).size!==14)return;
     rows.distinct++;
     if(highSets(W,type,r,A=>{rows.patterns++;readActual(r,E,S,rows,makeActual(C,r,W,A),O);}))rows.amount++;
     return;
    }
    const covered=new Set(W);
    for(const a of reps)if(!covered.has(a)){
     const T=W.map(v=>v^a);for(const q of T)covered.add(q);
     if(T.every(v=>type[v]))extend(W.concat(T).sort((a,b)=>a-b));
    }
   }extend([0]);
  }
  report[r]={rows,tests:S,omegaProfiles:O,ms:Date.now()-time};
 }
 return {report,evidence:E};
}
const start=Date.now(), C=subcodes(), t1=Date.now(), R=scan(C.all);
const result={Dcounts:C.table,report:R.report,evidence:R.evidence,timing:{subcodes:t1-start,total:Date.now()-start}};
if(typeof module!=="undefined"&&module.exports)process.stdout.write(JSON.stringify(result)+"\n");
return result;