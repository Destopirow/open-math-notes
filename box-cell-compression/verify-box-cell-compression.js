'use strict';
const start=Date.now();
function ck(x,m='assertion'){if(!x)throw Error(m)}
const range=n=>Array.from({length:n},(_,i)=>i), incl=(a,b)=>(a&b)===a,
      pop=x=>{let s=0;for(;x;x&=x-1)s++;return s;};
const key=x=>x.join(','),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function product(sets){let P=[[]];for(const S of sets)P=P.flatMap(p=>S.map(s=>p.concat(s)));return P;}
const sub=m=>range(m+1).slice(1).filter(x=>incl(x,m));
const syms=m=>sub(m).filter(s=>pop(s)===1);
function covers(D,B){
  const A=D.map(syms);
  function go(j,ids){
    if(!ids.length)return false;
    if(j===D.length)return true;
    return A[j].every(s=>go(j+1,ids.filter(i=>B[i][j]&s)));
  }
  return go(0,range(B.length));
}
const allcells=A=>product(A.map(sub));
const faces=(A,B)=>allcells(A).filter(D=>covers(D,B));
const degree=D=>D.reduce((s,x)=>s+pop(x)-1,0);
function rank(rows){
  const M=new Map();for(let x of rows)while(x){const t=x&-x;if(M.has(t))x^=M.get(t);else{M.set(t,x);break;}}
  return M.size;
}
function betti(C){
  if(!C.length)return [];
  const n=Math.max(...C.map(degree)),P=range(n+1).map(d=>C.filter(D=>degree(D)===d)),
        keys=P.map(v=>new Map(v.map((D,i)=>[key(D),i]))),R=[0];
  for(let d=1;d<=n;++d)R.push(rank(P[d].map(D=>{
    let s=0n;for(let i=0;i<D.length;++i)if(pop(D[i])>=2)for(const z of syms(D[i])){
      const E=D.slice();E[i]^=z;const j=keys[d-1].get(key(E));ck(j!==undefined);s^=1n<<BigInt(j);
    }return s;})));
  R.push(0);const h=P.map((p,d)=>p.length-R[d]-R[d+1]);
  while(h.length&&!h[h.length-1])h.pop();return h;
}
function minCover(D,B){let I=range(B.length);for(const i of I.slice()){
  const J=I.filter(j=>j!==i);if(covers(D,J.map(j=>B[j])))I=J;
}return I;}
let seed=0x5af50931;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed^(seed>>>16))>>>0)%n}
let family=0,cellsChecked=0,hallTests=0;
for(let trial=0;trial<88;++trial){
  const q=2+rnd(2),n=2+rnd(3),b=1+rnd(5),A=range(n).map(()=> (1<<q)-1);
  const B=range(b).map(()=>A.map(x=>1+rnd(x)));
  if(trial%2===0)B.forEach(row=>row[1]=row[0]);
  for(const D of faces(A,B)){
    const I=minCover(D,B),act=range(D.length).filter(j=>I.some(i=>!incl(D[j],B[i][j])));
    ck(act.length<I.length);cellsChecked++;
    const G=new Map();for(const j of act){
      const k=key(I.map(i=>B[i][j]));if(!G.has(k))G.set(k,[]);G.get(k).push(j);
    }
    for(const P of G.values())for(const mask of range(1<<P.length).slice(1)){
      const u=P.reduce((x,j,t)=>(mask>>t&1)? x|D[j]:x,0);
      ck(pop(u)>pop(mask),'strict Hall for identical active signatures');hallTests++;
    }
  }family++;
}
let copyFamilies=0,baseCells=0,downsets=0,bettiChecks=0,paletteChecks=0;
for(let trial=0;trial<43;++trial){
  const q=2+trial%2,b=1+rnd(5),reuse=Math.min(b,q)+1,A=range(reuse).map(()=> (1<<q)-1);
  const B=range(b).map(()=>range(reuse).fill(1+rnd(A[0]))),B0=B.map(z=>z.slice(0,-1)),
        C=faces(A,B),C0=faces(A.slice(0,-1),B0);
  ck(eq(betti(C),betti(C0)),'clone deletion Betti');bettiChecks++;
  for(const D of C0){
    const c=syms(A[0]).find(s=>covers(D.concat(s),B));ck(c,'no uniform extension');baseCells++;
    for(const E of allcells(D))for(const F of sub(A[0]))if(covers(E.concat(F),B)){
      ck(covers(E.concat(F|c),B));downsets++;
    }
  }
  copyFamilies++;
}
// A dominated label collapse in random two- to three-variable ternary systems.
for(let trial=0;trial<37;++trial){
  const n=2+rnd(2),A=range(n).fill(7),B=range(3).map(()=>A.map(x=>1+rnd(x)));
  for(let j=0;j<n;++j){
    const M=syms(7).map(a=>B.reduce((bits,row,i)=>(row[j]&a)?bits|1<<i:bits,0));
    const a=range(3).find(a=>range(3).some(c=>c!==a&&incl(M[a],M[c])));if(a===undefined)continue;
    const c=range(3).find(c=>c!==a&&incl(M[a],M[c]));
    const AA=A.slice();AA[j]^=1<<a;
    const C=faces(A,B),D=faces(AA,B);
    ck(eq(betti(C),betti(D)));
    for(const X of C)if(X[j]&(1<<a)){
      const Y=X.slice();Y[j]|=1<<c;ck(covers(Y,B));paletteChecks++;
    }
    break;
  }
}
let sharp=0,ternary=0;
for(let b=2;b<=7;++b){
  const m=(1<<b)-1,A=range(b-1).fill(m),
        B0=range(b).map(i=>range(b-1).fill(m^(1<<i))),B=B0.map((z,i)=>z.concat(m^(1<<i)));
  ck(covers(A,B0));ck(syms(m).every(s=>!covers(A.concat(s),B)),'proper sharp cutoff');
  if(b<=3){const h=betti(faces(range(b).fill(m),B));ck((h[b-2]||0)>(b===2?1:0));}
  sharp++;
}
for(let b=2;b<=5;++b){
  const n=2*(b-1),B=range(b).map(i=>range(n).map(j=>{const s=j>>1;return s>i?7:s===i?3:5;}));
  for(let bits=0;bits<1<<(b-1);++bits){
    const C=range(n).map(j=> ((bits>>(j>>1))&1)===(j%2)?7:1);
    ck(covers(C,B));for(let i=0;i<n;++i)if(C[i]===1)for(const s of [2,4]){
      const D=C.slice();D[i]|=s;ck(!covers(D,B),'not maximal ternary choice');
    }
    ternary++;
  }
}
let starFamilies=0,starFaces=0;
for(let trial=0;trial<51;++trial){
  const q=2+rnd(2),n=1+rnd(3),m=(1<<q)-1,
        L=range(n).map(()=>1+rnd(m|1<<q)),C=[m].concat(L);
  const B=syms(m).map(c=>[c].concat(L.map(l=>l&~c))).filter(r=>r.every(Boolean));
  if(!B.length)continue;
  const K=faces(C,B), core=sub(m).filter(T=>L.every(l=>l&~T)).map(x=>[x]);
  ck(eq(betti(K),betti(core)),'star Hom core Betti');starFamilies++;
  for(const [T] of core){
    const a=L.map(l=>syms(l&~T)[0]);ck(covers([T].concat(a),B));starFaces++;
  }
}
// 6-vertex RP2, fundamental cycle coordinates at the tree rooted at vertex 1.
const tris=[[1,2,3],[1,2,4],[1,3,5],[1,4,6],[1,5,6],[2,3,6],[2,4,5],[2,5,6],[3,4,5],[3,4,6]],
      edge=range(5).flatMap(i=>range(5).slice(i+1).map(j=>[i+2,j+2])),
      BM=edge.map(([a,b])=>tris.map(([x,y,z])=>BigInt((a===y&&b===z?1:0)-(a===x&&b===z?1:0)+(a===x&&b===y?1:0))));
function det(A){
  A=A.map(a=>a.slice());let sign=1n,p=1n,n=A.length;
  for(let j=0;j<n-1;++j){
    let t=j;while(t<n&&!A[t][j])t++;if(t===n)return 0n;
    if(t!==j){[A[t],A[j]]=[A[j],A[t]];sign=-sign;}
    for(let i=j+1;i<n;++i)for(let k=j+1;k<n;++k){const v=A[i][k]*A[j][j]-A[i][j]*A[j][k];ck(v%p===0n);A[i][k]=v/p;}
    for(let i=j+1;i<n;++i)A[i][j]=0n;p=A[j][j];
  }return sign*A[n-1][n-1];
}
const detRP=det(BM);ck(detRP===2n||detRP===-2n);
const bits=v=>v.reduce((z,a)=>z|1<<(a-1),0),
      rp=[...new Set(tris.flatMap(t=>sub(bits(t))))].sort((a,b)=>a-b),cone=rp.concat([64],rp.map(a=>a|64));
const nc=(a,b)=>!incl(a,b)&&!incl(b,a);
const starLeaves=rp.flatMap((x,i)=>rp.slice(i+1).filter(y=>nc(x,y)).map(y=>[x,y]));
ck(rp.length===31&&starLeaves.length===375);
const stages=[[1,2,4,8,16,32],rp,cone].map(x=>new Set(x));
let chains=0;
function listchains(V,f,p=[],a=0){
  if(p.length)f(p);
  for(let i=a;i<V.length;++i)if(p.every(x=>!nc(x,V[i]))) listchains(V,f,p.concat(V[i]),i+1);
}
const V=cone.sort((x,y)=>x-y),P=V.flatMap((v,i)=>V.slice(i+1).filter(w=>nc(v,w)).map(w=>[v,w]));
const chainCounts=[];
let old=new Set();
for(const stage of stages){
  // The outside dummy on a selector leaves it inactive, otherwise that singleton is forbidden.
  const allowed=V.filter(v=>stage.has(v)),core=new Set();
  listchains(allowed,C=>{ck(C.every(v=>stage.has(v))&&P.every(([a,b])=>!C.includes(a)||!C.includes(b)));core.add(key(C));chains++;});
  ck([...old].every(k=>core.has(k)));old=core;chainCounts.push(core.size);
}
console.log(JSON.stringify({family,cellsChecked,hallTests,copyFamilies,baseCells,downsets,bettiChecks,paletteChecks,sharp,ternary,starFamilies,starFaces,detRP:detRP.toString(),RPpalette:rp.length,RPleaves:starLeaves.length,persistenceFaces:chainCounts,chains,ms:Date.now()-start}));
