# Weighted affine relation-code orbit normal forms and the remaining (3,1)/(4) tetra populations

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The general affine orbit lemma and the two finite exclusions have received independent AI proof reconstruction and exhaustive integer replay. Not human-peer-reviewed. The finite theorem is limited to folded A11/T3 in the actual F=14 split, full affine rank 8, no affine cut of minority 1 or2, exterior F*S=2+3K for binary K, disjoint actual P,C, S=2P+C low/high masses20/26, low C=W plane, high tetra Q, L∩W=0 and 4 distinct physical L-cosets of Q. Prior inlet reduction and other geometries out of scope. Under these exact hypotheses both remaining populations (3,1) and (4) modulo W+L are impossible. Combining with previously verified other populations, the full stated inlet is excluded. This does not determine the public ν(9). The same literal notation as [the preceding double-box theorem](https://github.com/Destopirow/open-math-notes/blob/4205607a7e48475cd8595905aeec19665c50247f/d9-double-box-tetra-ordinary-quotient/README.md) is used.

Weighted affine orbit lemma: augmented columns (1,x_i) define a surjective linear map from F2^m to F2^{d+1} for an affine spanning set; kernel C lies in even parity hyperplane and lacks weight2 since columns distinct. Conversely quotient F2^m/C has the correct dimension and coordinate-sum descends to a nonzero functional taking value1 on the coordinate classes. These are distinct (absence of weight2), they span the quotient linearly, and hence affinely span the functional-one hyperplane. Two codes differing by a permutation preserving actual weights give induced linear isomorphisms respecting coordinate sum, hence affine weighted equivalence; converse immediate. For dim2 choose any basis, columns have four possible 2-bit types; same census by weights and a common GL(2,2) action (all permutations of three nonzero column types) is both necessary and sufficient. Actual quotient geometric roles must be carried by the same affine map; no independent orientation. This is standard represented-matroid/linear-relation reasoning, not a priority claim.

Actual B=T*Q binary with mass12 by disjoint physical cosets, though projected B is ordinary mass with repetitions and load at most4 per W row. Counting low K via XOR gives 14=4r+12−2I, r odd and I=2r−1≤12, r≤5. Projected A full affine rank5 by nonprincipal character |Â|+|T̂|≤8: choose extension macro sign maximizing imbalance and note total14/no cut of minority≤2. A affine rank deficiency would yield |Â|=11. Any singleton coloop creates affine separator with a singleton side, giving |Â|=9 and |T̂|≥1 (T3), impossible. r=1 gives at most6 labels (total11); rank5 would force exactly6 labels as affine basis, odd row necessarily singleton, contradiction. r3 gives at most7; if only6 all isolated and at least one singleton by total mass, contradiction. Thus exactly7 with 3 singleton,4 pair. r5 gives at most8, at least one singleton, and excluded6. At7 labels (five odd, two even, mass min9) extra2 yields either four singleton, one triple, two pairs or five singleton, one pair, one quad. At8 labels (five odd, three even, mass min11) exactly five singleton/three pairs. For 7 points relation dimension1, weight4/6 by even nonzero and no weight2, contains all singletons (otherwise coloop). For8 dimension2, all three nonzero relations even at least4, all singletons in nonzero relation column. This census does not need assumption of every odd row meeting B.

Independent B uses an alternative exhaustive enumeration: fix any affine basis {0,1,2,4,8,16} of F2^5, add one or two of the remaining 26 points, and give all weight permutations for the above four cases. Compute relation word for each extra point by its XOR of basis vectors, plus 0 exactly when needed to make even parity. These relations independent by their distinct extra-coordinate pivots. Filter singleton coloop and canonicalize by weight/column census as proved. Thus does not generate normal forms by author's solving omitted columns. Then all 155 L planes, all ordinary Q multisets in the actual (3,1)/(4) occupied L boxes; filter nonprincipal character and exact intersection I. All transforms align A and Q, and T/C/P low stay in physical origin coordinate: common affine shift in A and high Q/P leaves xor low equations appropriately shifted and high unchanged. Larger projected multiset family may include nonphysical lifts safely; no missing actual family.

At A-row occupancy a=3, any true B site (a+1 even) would force K=0 and ordinary C load4>2 by pointwise exterior equation. So B row mass0. At a=4, every site must meet B or the even ordinary load4 violates exterior equality. Thus B mass4. Other rows retained even if not actual lifts. Summing exterior pointwise yields ordinary low R=(8+3*((a odd)?4−B:B)−4a−B)/2. Projected physical P masses8/11 and disjointness give p0=0, p≤4, q≤4−Qbar multiplicity; nonnegative convolution gives tighter min floors R/A and min R over T. From A*p+T*q=R, use T=1_L−δ0 (L order4), inverse −δ0+1_L/3. Therefore 3q=1_L*(R−A*p)−3(R−A*p). True high X=A*Qbar+4T; sum high exterior gives Y=2A*(3q)+6T*p+3X−24=9k, k∈[0,4], parity k≡X mod2. Constraints on Y are exact integer bounds/multiples shifted by9 parity (mod18), and 3q divisible3. Both share one p. Necessary outer system; emptiness suffices, survival not physical. The uncapped complete independent replay below provides the finite certificate.

## Independent B PASS
The independent sparse literal convolution replay completed without a search cap. Fixed-basis extra-point exhaustive census found 18 shapes (7 one-dimensional and 11 two-dimensional relation-code orbits); all 155 planes. For (3,1): 5368 profiles, 42,230 nodes; for (4): 510 profiles, 510 nodes. No survivor, no cap/UNKNOWN. Profile counts match author exactly; node difference from 44,762 is expected with distinct registered affine representatives and immediately updated domain extrema. The reproducible independent implementation and per-representative output are below; the original dense-convolution attempt was discontinued without a result and the optimized sparse literal convolution then completed. General orbit tool independently verified; no claim of novelty of represented matroid/kernel equivalence. Together with earlier scoped independent [(2,1,1) distinct-W](https://github.com/Destopirow/open-math-notes/blob/01e65790af62ebcebbe97051742fbf6e9afccaa5/d9-seven-label-joint-ordinary-quotient/README.md), [(2,1,1) repeated-W](https://github.com/Destopirow/open-math-notes/blob/8a04f35188a1bfb2bd8597b882dd39bbe34aa86b/d9-repeated-quotient-label-joint-ordinary-quotient/README.md), and the double-box (2,2) and prior analytic distinct boxes scope, the specified folded four-distinct physical Q-L labels, L∩W=0 and low-plane/high-tetra population census closes; the analytical (1,1,1,1) check is given next. No wider C4/ν conclusion.

## Direct fourth-population check
For population (1,1,1,1) modulo W+L, the four Q projections are in different projected L boxes. Each T translate contributes only 0 or1 per projected address, and the boxes are disjoint, so B row loads ≤1. Hence I≤r, inconsistent with I=2r−1 and r≥3 (previous rank/no-thinner proof). This directly independently establishes that remaining analytic scope. Together the five partitions of4 are exhausted under exactly the given inlet (2,1,1 split into same versus distinct W repeated label). No conclusion about Q-L overlap, L∩W≠0, reversal or unrelated ν.

## Independent reproducible implementation (Node.js)

```js
const n=32,idx=Array.from({length:n},(_,i)=>i);
const basis=[0,1,2,4,8,16], extra=idx.filter(x=>!basis.includes(x));
const parity=x=>{let p=0;while(x){p^=1;x&=x-1}return p};
const conv=(a,b)=>{let c=Array(n).fill(0),as=idx.filter(i=>a[i]),bs=idx.filter(i=>b[i]);for(let i of as)for(let j of bs)c[i^j]+=a[i]*b[j];return c};
const mult=q=>{let a=Array(n).fill(0);q.forEach(x=>a[x]++);return a};
function* weightAssignments(w,used=[],remaining=w){if(!remaining.length){yield used;return}for(let v of new Set(remaining)){let k=remaining.indexOf(v);yield* weightAssignments(w,[...used,v],[...remaining.slice(0,k),...remaining.slice(k+1)])}}
function rel(x,pos){let r=1<<pos;for(let j=1;j<6;j++)if(x&basis[j])r|=1<<j;if(parity(r))r|=1;return r}
function census(){let out=new Map();for(let w0 of [[1,1,1,2,2,2,2],[1,1,1,1,2,2,3],[1,1,1,1,1,2,4],[1,1,1,1,1,2,2,2]]){let k=w0.length-6;for(let x of extra)for(let y of k===1?[null]:extra.filter(y=>y>x)){let pts=[...basis,x,...(y===null?[]:[y])],r1=rel(x,6),r2=y===null?0:rel(y,7);for(let w of weightAssignments(w0)){let cols=pts.map((_,i)=>((r1>>i)&1)+2*((r2>>i)&1));if(w.some((v,i)=>v===1&&cols[i]===0))continue;
let key;if(k===1)key=w0.join("")+"|"+w.filter((_,i)=>cols[i]).sort().join("");else{let a=[1,2,3].map(c=>[1,2].map(v=>w.filter((v0,i)=>v===v0&&cols[i]===c).length).join(":")).sort();key=w0.join("")+"|"+a.join("|")+"|"+w.filter((v,i)=>v===2&&!cols[i]).length}
if(!out.has(key)){let A=Array(n).fill(0);pts.forEach((x,i)=>A[x]=w[i]);out.set(key,{pts,w,cols,A})}}}}return [...out.values()]}
const planes=[];for(let a=1;a<n;a++)for(let b=a+1;b<n;b++)if((a^b)>b)planes.push([0,a,b,a^b]);
function* multisets(a,k,start=0,pre=[]){if(!k){yield pre;return}for(let i=start;i<a.length;i++)yield* multisets(a,k-1,i,[...pre,a[i]])}
function* profiles(A,pop){let r=A.filter(x=>x%2).length;let ah=idx.map(h=>A.reduce((s,v,z)=>s+(parity(h&z)?-v:v),0));for(let L of planes){let T=L.slice(1);if(idx.slice(1).some(h=>Math.abs(ah[h])+Math.abs(T.reduce((s,z)=>s+(parity(h&z)?-1:1),0))>8))continue;
let boxes=idx.filter(z=>L.every(l=>(l^z)>=z)).map(z=>L.map(l=>l^z));for(let [i,U] of boxes.entries())for(let Q0 of multisets(U,pop)){let qs=pop===4?[Q0]:boxes.flatMap((V,j)=>i===j?[]:V.map(z=>[...Q0,z]));for(let Q of qs){let B=Array(n).fill(0);for(let t of T)for(let q of Q)B[t^q]++;if(A.reduce((s,v,z)=>s+(v%2?B[z]:0),0)!==2*r-1)continue;if(A.some((v,z)=>v===3&&B[z]||v===4&&B[z]!==4))continue;yield {L,T,Q,B}}}
}}
function solve(A,{L,T,Q,B}){
 let qm=mult(Q),tm=mult(T),R=A.map((a,i)=>(8+3*(a%2?4-B[i]:B[i])-4*a-B[i])/2),X=conv(A,qm).map((v,i)=>v+4*tm[i]);if(R.some(x=>x<0||!Number.isInteger(x)))throw Error("R");
 let ph=idx.map(i=>i===0?0:Math.min(4,...idx.filter(j=>A[j]).map(j=>Math.floor(R[i^j]/A[j])))),qh=idx.map(i=>Math.min(4-qm[i],...T.map(j=>R[i^j])));
 let evaluate=p=>{let u=conv(A,p).map((v,i)=>R[i]-v),q=u.map((v,i)=>L.reduce((s,j)=>s+u[i^j],0)-3*v),tp=conv(tm,p),Y=conv(A,q).map((v,i)=>2*v+6*tp[i]+3*X[i]-24);return [p.reduce((a,b)=>a+b,0),...q,...Y]};
 let base=evaluate(mult([])),columns=idx.map(i=>evaluate(mult([i])).map((v,j)=>v-base[j]));let rows=base.map((v,j)=>{let lo=j===0?8:j<=32?0:9*(X[j-33]%2),hi=j===0?8:j<=32?3*qh[j-1]:36-9*(X[j-33]%2),m=j===0?1:j<=32?3:18;return {c:columns.map(col=>col[j]),lo:lo-v,hi:hi-v,m}});
 let nodes=0;function dfs(dom){nodes++;let changed=true;while(changed){changed=false;for(let {c,lo,hi,m} of rows){let bs=dom.map((d,i)=>{let a=c[i]*d[0],b=c[i]*d.at(-1);return [Math.min(a,b),Math.max(a,b)]}),mn=bs.reduce((s,b)=>s+b[0],0),mx=bs.reduce((s,b)=>s+b[1],0),ok=(a,b)=>lo+Math.ceil((Math.max(lo,a)-lo)/m)*m<=Math.min(hi,b);if(!ok(mn,mx))return false;
for(let i=0;i<n;i++)if(c[i]&&dom[i].length>1){let ds=dom[i].filter(v=>ok(mn-bs[i][0]+c[i]*v,mx-bs[i][1]+c[i]*v));if(!ds.length)return false;if(ds.length<dom[i].length){changed=true;dom[i]=ds;let a=c[i]*ds[0],b=c[i]*ds.at(-1),nb=[Math.min(a,b),Math.max(a,b)];mn+=nb[0]-bs[i][0];mx+=nb[1]-bs[i][1];bs[i]=nb}}
}}
let i=idx.filter(j=>dom[j].length>1).sort((a,b)=>dom[a].length-dom[b].length)[0];if(i===undefined){let p=dom.map(d=>d[0]),v=evaluate(p);if(!rows.every((r,j)=>v[j]-base[j]>=r.lo&&v[j]-base[j]<=r.hi&&(v[j]-base[j]-r.lo)%r.m===0))throw Error("leaf");return p}for(let v of dom[i]){let ds=dom.slice();ds[i]=[v];let p=dfs(ds);if(p)return p}return false};
 if(ph.some(v=>v<0)||qh.some(v=>v<0))return {nodes:1,p:false};let p=dfs(ph.map(v=>Array.from({length:v+1},(_,i)=>i)));return {nodes,p}}
let result=[],survivors=[];for(let {pts,w,cols,A} of census())for(let pop of [3,4]){let count=0,nodes=0;for(let profile of profiles(A,pop)){count++;let a=solve(A,profile);nodes+=a.nodes;if(a.p)survivors.push({pts,w,pop,profile,p:a.p})}result.push({pts,w,cols,pop,count,nodes});}
const totals=[3,4].map(pop=>({pop,count:result.filter(x=>x.pop===pop).reduce((s,x)=>s+x.count,0),nodes:result.filter(x=>x.pop===pop).reduce((s,x)=>s+x.nodes,0)}));console.log(JSON.stringify({planeCount:planes.length,shapeCount:result.length/2,totals,survivors,result},null,2));
```

## Independent full per-representative replay

```json
[
{"pts":[0,1,2,4,8,16,3],"w":[1,1,1,2,2,2,2],"cols":[1,1,1,0,0,0,1],"pop":3,"count":564,"nodes":5881},
{"pts":[0,1,2,4,8,16,3],"w":[1,1,1,2,2,2,2],"cols":[1,1,1,0,0,0,1],"pop":4,"count":24,"nodes":24},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,2,2,2,2],"cols":[1,1,1,1,1,0,1],"pop":3,"count":2256,"nodes":31538},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,2,2,2,2],"cols":[1,1,1,1,1,0,1],"pop":4,"count":96,"nodes":96},
{"pts":[0,1,2,4,8,16,3],"w":[1,1,1,2,2,3,1],"cols":[1,1,1,0,0,0,1],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3],"w":[1,1,1,2,2,3,1],"cols":[1,1,1,0,0,0,1],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,2,2,3],"cols":[1,1,1,1,1,0,1],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,2,2,3],"cols":[1,1,1,1,1,0,1],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,2,3,2],"cols":[1,1,1,1,1,0,1],"pop":3,"count":124,"nodes":1450},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,2,3,2],"cols":[1,1,1,1,1,0,1],"pop":4,"count":40,"nodes":40},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,1,2,4],"cols":[1,1,1,1,1,0,1],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,1,2,4],"cols":[1,1,1,1,1,0,1],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,1,4,2],"cols":[1,1,1,1,1,0,1],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,15],"w":[1,1,1,1,1,4,2],"cols":[1,1,1,1,1,0,1],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,5],"w":[1,1,1,1,2,2,1,2],"cols":[3,3,1,2,0,0,1,2],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,5],"w":[1,1,1,1,2,2,1,2],"cols":[3,3,1,2,0,0,1,2],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[1,1,1,1,1,2,2,2],"cols":[3,1,1,2,2,0,1,2],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[1,1,1,1,1,2,2,2],"cols":[3,1,1,2,2,0,1,2],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[1,1,1,1,2,2,1,2],"cols":[3,1,1,2,2,0,1,2],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[1,1,1,1,2,2,1,2],"cols":[3,1,1,2,2,0,1,2],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[2,1,1,1,1,2,1,2],"cols":[3,1,1,2,2,0,1,2],"pop":3,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,12],"w":[2,1,1,1,1,2,1,2],"cols":[3,1,1,2,2,0,1,2],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,28],"w":[1,1,1,1,1,2,2,2],"cols":[1,1,1,2,2,2,1,2],"pop":3,"count":240,"nodes":240},
{"pts":[0,1,2,4,8,16,3,28],"w":[1,1,1,1,1,2,2,2],"cols":[1,1,1,2,2,2,1,2],"pop":4,"count":60,"nodes":60},
{"pts":[0,1,2,4,8,16,3,28],"w":[1,1,1,1,2,2,1,2],"cols":[1,1,1,2,2,2,1,2],"pop":3,"count":500,"nodes":500},
{"pts":[0,1,2,4,8,16,3,28],"w":[1,1,1,1,2,2,1,2],"cols":[1,1,1,2,2,2,1,2],"pop":4,"count":0,"nodes":0},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,1,1,1,2,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":3,"count":320,"nodes":320},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,1,1,1,2,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":4,"count":80,"nodes":80},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,1,1,2,2,1,2],"cols":[3,3,1,2,2,2,1,2],"pop":3,"count":684,"nodes":1300},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,1,1,2,2,1,2],"cols":[3,3,1,2,2,2,1,2],"pop":4,"count":40,"nodes":40},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,2,1,1,1,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":3,"count":240,"nodes":312},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,1,2,1,1,1,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":4,"count":60,"nodes":60},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,2,1,1,1,1,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":3,"count":280,"nodes":529},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,2,1,1,1,1,2,2],"cols":[3,3,1,2,2,2,1,2],"pop":4,"count":70,"nodes":70},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,2,2,1,1,1,2,1],"cols":[3,3,1,2,2,2,1,2],"pop":3,"count":160,"nodes":160},
{"pts":[0,1,2,4,8,16,3,29],"w":[1,2,2,1,1,1,2,1],"cols":[3,3,1,2,2,2,1,2],"pop":4,"count":40,"nodes":40}
]
```
