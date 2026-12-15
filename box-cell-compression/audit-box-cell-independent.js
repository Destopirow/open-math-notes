'use strict';
// Exact independent replay of full product-cell feasibility and explicit star example.
const ok=(b,w)=>{if(!b)throw Error(w)}, seq=n=>Array.from({length:n},(_,i)=>i);
const prod=A=>A.reduce((r,S)=>r.flatMap(x=>S.map(y=>x.concat(y))),[[]]);
const sub=m=>seq(m+1).slice(1).filter(s=>(s&m)===s);
const one=m=>sub(m).filter(s=>!(s&(s-1)));
const pop=m=>one(m).length, incl=(a,b)=>(a&b)===a, key=x=>x.join('.');
const truth=C=>prod(C.map(one)).reduce((A,b)=>A|1<<b.reduce((a,s,j)=>a+(s===2?1<<j:0),0),0);
const bin=prod([sub(3),sub(3),sub(3)]),TT=bin.map(truth);
const union=(a,m)=>a.reduce((z,j,i)=>m&(1<<i)?z|TT[j]:z,0);
let covers=0,hall=0,fam=0;
function minTests(a){
  fam++;
  const k=a.length,N=1<<k,Z=seq(N).map(m=>union(a,m));
  for(let c=0;c<bin.length;c++)for(let m=1;m<N;m++){
    const D=TT[c];if(!incl(D,Z[m])||one(m).some(bit=>incl(D,Z[m^bit])))continue;
    const I=a.filter((_,i)=>m&(1<<i)).map(j=>bin[j]);
    const J=seq(3).filter(j=>I.some(B=>!incl(bin[c][j],B[j])));
    ok(J.length<I.length,'minimal cover active count');covers++;
    for(const S of sub((1<<J.length)-1)){
      const F=J.filter((_,s)=>S&(1<<s));
      if(F.some(j=>I.some(B=>B[j]!==B[F[0]])))continue;
      ok(pop(F.reduce((m,j)=>m|bin[c][j],0))>F.length,'strict active Hall');hall++;
    }
  }
}
function ff(a=[],i=0){
  if(a.length)minTests(a);if(a.length===3)return;
  for(let j=i;j<bin.length;j++)ff(a.concat(j),j+1);
}
ff();
// Lexicographic words, not the manuscript's recursive test through subsets of boxes.
const rot=s=>((s<<1)&7)|(s>>2);
function expand(B){
  const words=new Set();
  for(const z of B)for(const x of prod(z.map(one)))words.add(key(x));
  return X=>prod(X.map(one)).every(x=>words.has(key(x)));
}
let extensions=0,stages=0,collective=0;
for(let t=0;t<8;t++){
  const R=[1+t%7,1+(3*t+1)%7,1+(5*t+2)%7];
  const B=R.map((s,i)=>[s,rot(s),rot(rot(s)),[3,1,2][(i+t)%3],s]);
  const cell=prod([sub(7),sub(7),sub(7),sub(3)]);
  const Q=seq(8).map(a=>B.filter((_,i)=>a&(1<<i))), pass=Q.map(expand);
  for(let a=1;a<8;a++){
    stages++;
    const P=Q[a].map(x=>x.slice(0,-1)),base=expand(P);
    for(const D of cell)if(base(D)){
      const u=one(7).find(s=>pass[a](D.concat(s)));ok(u,'relabelled clone, no common extension');
      if(!P.some(z=>D.every((d,i)=>incl(d,z[i]))))collective++;
      for(let b=1;b<8;b++)if(incl(a,b)&&a!==b)ok(pass[b](D.concat(u)),'stage projection failed');
      extensions++;
    }
  }
}
// Laplace expansion using subsets of selected columns, not Bareiss or a mod-2 guess.
const facets=['123','124','135','146','156','236','245','256','345','346'];
const edges=seq(5).flatMap(i=>seq(5).slice(i+1).map(j=>String(i+2)+String(j+2)));
const allEdges=seq(6).flatMap(i=>seq(6).slice(i+1).map(j=>String(i+1)+String(j+1)));
ok(allEdges.every(e=>facets.filter(f=>Array.from(e).every(c=>f.includes(c))).length===2),'closed surface edge counts');
const M=facets.map(f=>edges.map(e=>BigInt((e===f[0]+f[1]?1:0)+(e===f[1]+f[2]?1:0)-(e===f[0]+f[2]?1:0))));
const n=edges.length,A=Array(1<<n).fill(0n);A[0]=1n;
for(let s=0;s<(1<<n)-1;s++){
  if(!A[s])continue;const i=pop(s);
  for(let j=0;j<n;j++)if(!(s&(1<<j))){
    const flips=pop(s>>(j+1));A[s|(1<<j)]+=A[s]*M[i][j]*(flips%2?-1n:1n);
  }
}
const det=A.at(-1);ok(det**2n===4n,'independent integral torsion');
const masks=facets.map(x=>Array.from(x,c=>1<<(Number(c)-1)).reduce((x,y)=>x|y,0));
const R=[...new Set(masks.flatMap(sub))].sort((a,b)=>a-b);
const cone=[...R,64,...R.map(x=>x|64)].sort((a,b)=>a-b);
const comp=(a,b)=>incl(a,b)||incl(b,a);
const asGraph=V=>V.reduce((s,x,i)=>s+V.slice(i+1).filter(y=>!comp(x,y)).length,0);
function countChains(V){
  const D=new Map();
  for(const x of V)D.set(x,1+V.filter(y=>y!==x&&incl(y,x)).reduce((z,y)=>z+D.get(y),0));
  return [...D.values()].reduce((s,z)=>s+z,0);
}
const F=[seq(6).map(i=>1<<i),R,cone].map(countChains);
ok(R.length===31&&asGraph(R)===375&&F.join(',')==='6,181,1145','fixed-host example');
console.log(JSON.stringify({exhaustiveBinaryFamilies:fam,inclusionMinimalCovers:covers,strictHallTests:hall,
  ternaryStages:stages,commonExtensions:extensions,collectivelyCoveredBaseCells:collective,
  exactRPdet:det.toString(),RPpalette:R.length,RPleaves:asGraph(R),stageFaceCounts:F}));
