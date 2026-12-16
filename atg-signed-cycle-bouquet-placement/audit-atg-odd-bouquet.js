"use strict";
// Independent exact incidence/flattening diagnostic. Node.js or Bun; no imports.
function mod(x,p){return (x%p+p)%p;}
function group(factors) {
  const tuples=[[]];
  for(const z of factors){
    const l=tuples.splice(0);for(const a of l)for(let y=0;y<z;y++)tuples.push([...a,y]);
  }
  const map=new Map(tuples.map((t,i)=>[t.join(","),i]));
  const add=tuples.map(a=>tuples.map(b=>map.get(a.map((x,j)=>mod(x+b[j],factors[j])).join(","))));
  const neg=tuples.map(a=>map.get(a.map((x,j)=>mod(-x,factors[j])).join(",")));
  return {q:tuples.length,t:tuples.filter((_,i)=>add[i][i]===0).length,add,neg};
}
function signedFlows(L,A) {
  const M=L.reduce((a,b)=>a+b,0),cycleMaps=[];
  let offset=0;
  for(let i=0;i<L.length;i++) {
    // All incidences, not propagated cycle parameters. Every signature is unbalanced.
    const N=L[i], signs=Array(N).fill(1); signs[i%N]=-1;
    if(N>=5 && i%2){signs[(i+1)%N]=-1;signs[(i+2)%N]=-1;}
    const inc=Array.from({length:N},()=>[]);
    for(let e=0;e<N;e++){
      // Varied orientation by reversing alternating edges (swaps signs coherently in columns).
      const d=(i+e)%2?-1:1;
      inc[e].push([e,d]);inc[(e+1)%N].push([e,-d*signs[e]]);
    }
    const values=Array(N).fill(0),admissible=[];
    function vertex(v) {
      let w=0;
      for(const [e,sgn] of inc[v])w=A.add[w][sgn===1?values[e]:A.neg[values[e]]];
      return w;
    }
    function visit(e){
      if(e===N) {
        for(let v=1;v<N;v++)if(vertex(v)!==0)return;
        admissible.push([vertex(0),values.slice()]);return;
      }
      for(let x=0;x<A.q;x++){values[e]=x;visit(e+1);}
    }
    visit(0);cycleMaps.push({admissible,ids:[...Array(N)].map((_,j)=>offset+j)});offset+=N;
  }
  const C=[];
  function tuple(j,charge,path) {
    if(j===cycleMaps.length){if(charge===0)C.push(path);return;}
    for(const [x,p] of cycleMaps[j].admissible)tuple(j+1,A.add[charge][x],path.concat(p));
  }
  tuple(0,0,[]);return {C,M,ids:cycleMaps.map(c=>c.ids)};
}
function cutRank(C,S,p) {
  const out=[],inside=new Set(S);
  for(let j=0;j<C[0].length;j++)if(!inside.has(j))out.push(j);
  const rows=new Map(),cols=new Map(),members=[];
  for(const f of C) {
    const x=S.map(j=>f[j]).join(","), y=out.map(j=>f[j]).join(",");
    if(!rows.has(x))rows.set(x,rows.size);
    if(!cols.has(y))cols.set(y,cols.size);
    members.push([rows.get(x),cols.get(y)]);
  }
  const a=Array.from({length:rows.size},()=>Array(cols.size).fill(0));
  for(const [x,y] of members)a[x][y]=1;
  let r=0;
  for(let j=0;j<cols.size&&r<rows.size;j++){
    const s=a.findIndex((v,i)=>i>=r&&v[j]);if(s===-1)continue;
    [a[r],a[s]]=[a[s],a[r]];
    let inv=1;while(mod(inv*a[r][j],p)!==1)inv++;
    for(let i=r+1;i<a.length;i++){
      const n=mod(inv*a[i][j],p);if(!n)continue;
      for(let d=j;d<cols.size;d++)a[i][d]=mod(a[i][d]-n*a[r][d],p);
    } 
    r++;
  }
  return r;
}
function check(L,factors) {
  const A=group(factors),{C,M,ids}=signedFlows(L,A),n=L.length;
  if(C.length!==A.q**(n-1)*A.t)throw Error("literal incidence cardinality");
  let cutCases=0;
  function rank(S) {
    const sides=new Set(S), c=ids.map(I=>I.filter(i=>sides.has(i)).length);
    const s=c.filter((x,i)=>0<x&&x<L[i]).length;
    const a=+(c.some((x,i)=>x===L[i])),b=+(c.some(x=>x===0));
    const expected=A.t**s*(A.q/A.t)**(s-1+a+b);
    const r2=cutRank(C,S,2), r3=cutRank(C,S,3);
    if(r2!==r3||r3!==expected)throw Error("signed cut formula");
    cutCases++;return r2;
  }
  const bestProduct=new Map(),bestPeak=new Map();
  function dp(c) {
    const key=c.join(","), filled=c.reduce((a,b)=>a+b,0);
    if(!filled)return [1n,1];
    if(bestProduct.has(key))return [bestProduct.get(key),bestPeak.get(key)];
    const rr=(filled===M)?1:rank(ids.flatMap((I,i)=>I.slice(0,c[i])));
    let cost=null,peak=Infinity;
    for(let j=0;j<n;j++)if(c[j]){
      const prev=c.slice();prev[j]--;
      const [v,z]=dp(prev),cur=BigInt(rr)*v;
      if(cost===null||cur<cost)cost=cur;
      peak=Math.min(peak,Math.max(rr,z));
    }
    bestProduct.set(key,cost);bestPeak.set(key,peak);return [cost,peak];
  }
  const [prod,peak]=dp(L.slice()),top=L.slice().sort((x,y)=>y-x);
  const expect=BigInt(A.q)**BigInt(M-n)*BigInt(A.q/A.t)**BigInt(M-top[0]-top[1]+1);
  const expectPeak=n>=3?A.q**2/A.t:A.q;
  if(prod!==expect||peak!==expectPeak)throw Error("layout optimum");
  function score(order) {
    const measure=order.slice(0,-1).map((_,i)=>rank(order.slice(0,i+1)));
    return [String(measure.reduce((z,r)=>z*BigInt(r),1n)),Math.max(...measure)];
  }
  let special={};
  if(L.join(",")==="3,5,7" && factors.join(",")==="4") {
    const optimal=score([...ids[1],...ids[0],...ids[2]]);
    const wrongEnds=score([...ids[0],...ids[2],...ids[1]]);
    const sameEnds=score([0,3,8,1,4,9,10,5,11,6,12,7,13,14,2]);
    // The rank test alone is not a test of the two lower inequalities. Check them pointwise.
    const order=[0,3,8,1,4,9,10,5,11,6,12,7,13,14,2],protectedIDs=new Set([0,2]);
    let bothNone=0;
    for(let p=1;p<order.length;p++){
      const S=new Set(order.slice(0,p)),counts=ids.map(I=>I.filter(e=>S.has(e)).length);
      const a=+(counts.some((z,i)=>z===L[i])),b=+(counts.some(z=>z===0));
      const split=counts.map((z,i)=>+(z>0&&z<L[i]));
      if(!a&&!b)bothNone++;
      const protectedSplit=split.reduce((z,v,i)=>z+(protectedIDs.has(i)?v:0),0);
      if(protectedSplit<2-a-b)throw Error("same endpoint protected count");
    }
    if(!bothNone||optimal.join(",")!=="268435456,8"||wrongEnds.join(",")!=="4294967296,8")
      throw Error("missing peak/sum distinction");
    special={optimal,wrongEnds,sameEnds,bothNone};
  }
  console.log(JSON.stringify({L,factors,q:A.q,t:A.t,flows:C.length,cutCases,prod:String(prod),peak,...special}));
}
check([3,5,7],[4]);
check([3,5,7],[2,2]);
check([3,5,7],[3]);
check([3,4],[4]);
check([3,3],[1]);
