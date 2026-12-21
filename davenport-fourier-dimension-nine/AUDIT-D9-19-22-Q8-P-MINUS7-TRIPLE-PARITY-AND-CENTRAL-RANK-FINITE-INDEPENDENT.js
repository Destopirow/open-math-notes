"use strict";
// Bounded independent projected tests for actual D9 Q8, p=-7, central ranks 5/6/7.
const must=(x,s)=>{if(!x)throw Error(s);};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const total=a=>a.reduce((x,y)=>x+y,0);
function sign(x){let s=1;for(;x;x&=x-1)s=-s;return s;}
function weak(n,m,visit){
  const A=Array(n).fill(0);
  function put(i,r){if(i===n-1){A[i]=r;visit(A.slice());return;}
    for(let v=r;v>=0;v--){A[i]=v;put(i+1,r-v);}
  }put(0,m);
}
function sorted(a){return a.slice().sort((x,y)=>x-y);}
function rank(a){
  const S=a.flatMap((v,i)=>v?[i]:[]);if(!S.length)return -1;
  const B=new Int8Array(8);let r=0;
  for(let u of S){u^=S[0];while(u){
    const j=31-Math.clz32(u);
    if(B[j])u^=B[j];else{B[j]=u;r++;break;}
  }}
  return r;
}
function make(n){
  const M=Array.from({length:n},(_,i)=>Int8Array.from({length:n},(_,j)=>sign(i&j)));
  const F=a=>M.map(m=>a.reduce((x,v,i)=>x+v*m[i],0));
  const conv=(u,v)=>{
    const R=Array(n).fill(0);
    for(let i=0;i<n;i++)if(u[i])for(let j=0;j<n;j++)if(v[j])R[i^j]+=u[i]*v[j];
    return R;
  };
  return {F,conv};
}
function audit(n){
  const W=256/n,r=8-Math.log2(n),minFRank=7-r,{F,conv}=make(n);
  const aRows=new Map,bCache=new Map,keep=[],badExample={};
  const stats={physicalA:0,passesA:0,physicalF:0,compatibleF:0,joinedAF:0,joinedAFQ:0,
    negativeK:0,nonDivisibleK:0,bothBadK:0,validExterior:0};
  weak(n,6,A=>{
    stats.physicalA++;
    const ah=F(A);
    if(ah.slice(1).some(x=>Math.abs(x)>2))return;
    if(n===8)must(Math.max(...A)<=2,"A cap follows actual Walsh gate");
    stats.passesA++;
    const key=ah.slice(1).reduce((z,x,i)=>z|(Number(x!==0)<<i),0);
    const rows=aRows.get(key)??[];rows.push({A,ah});aRows.set(key,rows);
  });
  // Reconstruct physical B=Q+2A from every signed square root in actual common dual coordinates.
  // Cache is only by B Fourier magnitudes. F is enumerated in physical space below.
  function possibleB(roots){
    const key=roots.join(",");
    if(bCache.has(key))return bCache.get(key);
    const r=[],h=[34];
    function gen(i){
      if(i===n){
        const x=F(h);if(x.some(v=>v<0||v%n!==0))return;
        const b=x.map(v=>v/n);must(total(b)===34,"literal Q+2 A mass");r.push({b,bh:h.slice()});return;
      }
      h[i]=roots[i-1];gen(i+1);h[i]=-roots[i-1];gen(i+1);
    }
    gen(1);bCache.set(key,r);return r;
  }
  weak(n,13,FoldedF=>{
    stats.physicalF++;
    if(rank(FoldedF)<minFRank)return;
    const fh=F(FoldedF), root=[];
    let key=0;
    for(let i=1;i<n;i++){
      const y=fh[i]**2;
      if(y===49){root.push(Math.sqrt(193-y));continue;}
      if(y===9||y===169){root.push(Math.sqrt(205-y));key|=1<<(i-1);continue;}
      return;
    }
    const aa=aRows.get(key);if(!aa)return;
    stats.compatibleF++;
    const B=possibleB(root),ff=conv(FoldedF,FoldedF);
    for(const {A,ah} of aa){
      stats.joinedAF++;
      const a2=conv(A,A);
      for(const {b,bh} of B){
        const Q=A.map((a,j)=>b[j]-2*a);
        if(Q.some(x=>x<0))continue;
        stats.joinedAFQ++;
        const qh=F(Q);
        must(total(Q)===22&&qh.every((q,i)=>q+2*ah[i]===bh[i]),"same true signed column for A F Q");
        must(fh.slice(1).every((x,j)=>x*x+bh[j+1]**2===193+3*ah[j+1]**2),"exact signed square equation");
        const aq=conv(A,Q),qq=conv(Q,Q);
        const cen=ff.map((f,i)=>f+a2[i]+4*aq[i]+qq[i]);
        must(cen.every((c,i)=>c===4*W+(i===0?37+6*26:0)),"direct true central K0=26 at atom");
        const S=A.map((a,i)=>a+2*Q[i]);must(total(S)===50,"true exterior S50");
        const raw=conv(FoldedF,S).map(v=>v-2*W),neg=raw.some(v=>v<0),bad=raw.some(v=>v%3!==0);
        must(total(raw)===3*46,"whole true exterior K1 mass46");
        if(neg)stats.negativeK++;
        if(bad)stats.nonDivisibleK++;
        if(neg&&bad)stats.bothBadK++;
        if(neg||bad){
          if(!badExample[Number(neg)+":"+Number(bad)])badExample[Number(neg)+":"+Number(bad)]={A,F:FoldedF,Q,raw};
          continue;
        }
        stats.validExterior++;
        keep.push({A,F:FoldedF,Q,S,K1:raw.map(v=>v/3),K0:Array.from({length:n},(_,i)=>i===0?26:0),ah,fh,qh});
      }
    }
  });
  return {n,W,r,minFRank,stats,keep,badExample};
}
function rank6Roles(R){
  const out=[];
  for(const z of R.keep){
    const {A,F,Q,K1,K0}=z;
    must(same(sorted(A),[1,1,1,3])&&same(sorted(F),[0,0,5,8])&&same(sorted(Q),[1,5,5,11])&&same(sorted(K1),[5,5,7,29]),"all four joint mass tuples");
    const i=F.indexOf(5),j=F.indexOf(8),a3=A.indexOf(3),q1=Q.indexOf(1),dif=i^j;
    must(dif!==0&&dif===(a3^q1)&&K0[dif]===0,"actual joint direction into true off-central zero");
    const pairBoxes=[];
    for(let t=0;t<4;t++)if(K1[t]===5){
      const a=t^i,b=t^j, parityCap=K1[t], singletonOverlap=(F[i]+F[j]-parityCap)/2;
      must(a!==b&&A[a]===1&&A[b]===1&&(a^b)===dif&&singletonOverlap===4,"two physical singleton translates in exactly the same exterior box");
      pairBoxes.push({t,FLabels:[i,j],ALabels:[a,b],difference:a^b,overlapAtLeast:singletonOverlap,
        sameRealCentralXor:"a+b",centralCapAfterDivideBy2:2});
    }
    must(pairBoxes.length===2,"two true exterior K1=5 boxes");
    out.push(pairBoxes);
  }
  return out;
}
function rank7Roles(R){
  const byType={},fine=[];
  for(const z of R.keep){
    const {A,F,Q,S,K1,K0}=z, i=A.indexOf(2), j=i^1;
    must(i>=0&&A[j]===4&&K0[1]===0,"actual A2/A4 and central off zero");
    let type=null, role;
    if(F.includes(13)){
      const f=F.indexOf(13);
      must(Q[i]===10&&Q[j]===12&&S[i]===22&&S[j]===28&&K1[f^i]===10&&K1[f^j]===36,"actual concentrated route, with exterior origin shift");
      type="F13:A2+Q10";
      role={a2:i,a4:j,F:f,K1Low:i^f,K1High:j^f,exteriorMasses:[10,36],sameAxisSectionCanMoveFToZero:true};
    }else{
      must(same(sorted(F),[5,8])&&[6,20].includes(Q[i]),"actual split role");
      const q=Q[i],other=Q[j];
      must(other===22-q&&S[i]===2+2*q&&S[j]===4+2*other,"same true physical A and Q labels");
      const a=F.indexOf(5),b=F.indexOf(8),lo=K1[a^i]<=K1[b^i]?a^i:b^i;
      if(q===20){
        must(other===2&&(i^j)===1&&K0[i^j]===0,"Q20 mixed/ordinary roles go to one true off-central box");
        type="F5+8:A2+Q20";
        role={a2:i,a4:j,F5:a,F8:b,Q20:i,Q2:j,offBox:i^j,exteriorMasses:sorted(K1),ordinaryAndMixedShareOffBox:true,centers:[4,1],Q20:20};
      }else{
        must(other===16&&K1[a^i]===34&&K1[a^j]===12,"A2+Q6 route retains actual low/high slot");
        type="F5+8:A2+Q6";
        role={a2:i,a4:j,F5:a,F8:b,low12:a^j,high34:a^i,unchangedOpen:true};
      }
    }
    byType[type]=(byType[type]??0)+1;fine.push({type,role});
  }
  must(same(byType,{"F5+8:A2+Q20":4,"F5+8:A2+Q6":4,"F13:A2+Q10":4})||
    (Object.keys(byType).length===3&&Object.values(byType).every(x=>x===4)),"12 true necessary margins in three groups");
  return {byType,fine};
}
function pop(u){let w=0;for(;u;u&=u-1)w++;return w;}
function cube(){
  // Minimal check of the actual Q20 zero-off-box capacity for nonplanar cases.
  const tetra=[0,1,2,4],a=new Set;
  for(const b of [3,5,6,7]){
    const p=tetra.concat(b), d=new Set;
    for(const x of p)for(const y of p)d.add(x^y);
    must(d.size===8,"five centers in the tetrahedral 3-space cover all physical differences");a.add(d.size);
  }
  const C=[0,1,2,4,8], forbid=new Set;
  for(const x of C)for(const y of C)if(x^y)forbid.add(x^y);
  must(forbid.size===10&&[...forbid].every(x=>pop(x)<=2),"exact physical affine basis difference set");
  let best=0;
  for(let m=0;m<65536;m++){
    const S=Array.from({length:16},(_,i)=>i).filter(i=>m>>i&1);
    if(S.every((x,i)=>S.slice(i+1).every(y=>!forbid.has(x^y))))best=Math.max(best,S.length);
  }
  must(best===2&&8*best<20,"A2+Q20 physical Q packing gate");
  return {planeUsedLabels:20,planeTotalLabels:32,withinTetraDifferences:[...a][0],
    withinTetraQCapacity:16,outsideTetraCubeCapacity:best*8,bestPerCube:best};
}
const R=[8,4,2].map(audit);
must(same(R.map(x=>[x.stats.passesA,x.stats.joinedAFQ,x.stats.validExterior]),[[84,448,0],[14,416,48],[3,20,12]]),"three exact finite tables");
console.log(JSON.stringify({tables:R,rank6CommonRoles:rank6Roles(R[1]),rank7CommonRoles:rank7Roles(R[2]),Q20Packing:cube()},null,2));
