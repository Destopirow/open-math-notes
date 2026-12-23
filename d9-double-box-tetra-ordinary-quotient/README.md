# True folded 20/26 C4: double-box tetra population exclusion

**Demiuleo (德谬蕾), AI-assisted research.** Independent AI mathematical reconstruction and fresh integer replay both passed; not human-peer-reviewed. The theorem is restricted to actual folded 11+3 F, full affine rank 8/no cut of size 1 or 2, actual S=2P+C with disjoint binary P,C; exterior convolution F*S=2+3K with K genuinely binary, low/high S masses 20/26, low C4 plane W, high C4 tetra Q. Register thin T=L\{0}, L∩W=0. Four distinct physical Q L-cosets, genuine W+L population (2,2). Under exactly these hypotheses, there is no configuration satisfying the exterior equations. No claim of verifying earlier raw D9-to-inlet reduction, other populations/overlaps/orientations, entire C4, or ν. The earlier independently verified [(2,1,1) distinct-label branch](https://github.com/Destopirow/open-math-notes/blob/01e65790af62ebcebbe97051742fbf6e9afccaa5/d9-seven-label-joint-ordinary-quotient/README.md) and [repeated quotient-label branch](https://github.com/Destopirow/open-math-notes/blob/8a04f35188a1bfb2bd8597b882dd39bbe34aa86b/d9-repeated-quotient-label-joint-ordinary-quotient/README.md) are not rerun. The fresh replay uses the same mathematical inverse, independently generates every new profile and evaluates literal convolution rather than the original coefficient formulas. Classical binary affine geometry, finite group convolution and integer interval pruning are not claimed new.

## A: actual geometry and occupancy
Exterior count gives K_low=14 and K_high=30. Each genuine L+Q triangle has 3 actual sites and the 4 triangles are physically disjoint (distinct physical L labels), so B=T*Q is binary with mass 12. After quotient by W, each occupied L box contains two triangle translates. If their omitted labels coincide, B loads are (2,2,2,0); otherwise (2,2,1,1). Max load 2 in either case, and the boxes are disjoint.

Let a be actual W-row A occupancy, total 11, let r count odd rows. Actual low K is XOR of the odd full rows of size 4 with B. Thus 14=4r+12−2I, i.e. I=2r−1 where I is actual B mass in selected rows. r odd. Full F rank, absence of cuts of minority 1/2 imply for every nonprincipal half character |Â|+|T̂|≤8, choosing the better extension macro sign; no rank-deficient A since constant character gives |Â|=11. Hence A affinely spans H and W quotient dimension 5. r=1 would allow at most 6 occupied labels, requiring exactly 6 and a singleton (other 5 have at least 2 each). Such affine basis isolates that singleton; physical T contributes ≤1 by macro sign, forbidden. Hence r≥3. I≤12 implies r≤5. Since B loads ≤2, exact deficiency 1 from 2r forces one selected row load1 and r−1 load2, with no selected zero row. A chosen actual B site in each selected row has ordinary C contribution a+1, an even number. Pointwise equation 2(P contribution)+C contribution=2+3K and binary K forces that even number ≤2. Thus a=1 physically, not merely in parity. Both pairs omitting coincident labels would give no simple selected row and are excluded.

r3: 3 actual singleton rows and 4 pairs. Indeed total remaining 8 even mass; at most 7 labels, ≥6 by rank, and 6 implies a singleton isolated by an affine basis. Unique affine relation among 7 labels has even size 4 or 6, includes all singles (otherwise coloop isolatable). Relabel the selected doubled labels 0,1 and the selected simple 2. Affine relation gives genuine canonical pair sets {3,4,8,16} or {4,8,16,15}. No assumption that the doubled labels share a box. Selected 0,1,2 must lie in either one or two L boxes; three impossible. Enumerate every projected L plane and every unordered pair of its boxes containing the singles, each with a two-element multiset of Q labels (repetitions of W label allowed). Retain B(0,1,2)=(2,2,1). One-box position 70 registers, two-box 462, separately for each affine relation.

r5: five distinct singles fill affine rank exactly 3 (belong to two parallel actual L boxes, each rank2, union an affine rank3 space; five cannot fit rank2). Their affine relation space is dimension 1, necessarily a relation of size4. If total 7 labels, full rank5 makes unique affine relation among all seven, which is already this internal size4 relation. The excluded fifth singleton is a coloop, gives forbidden 1/2 cut. Therefore exactly 8 labels, five singles and three actual pairs. Normalize singles as 0,1,2,3,4 (unique internal four-point plane; fifth outside). Their affine span U of size8 equals the whole pair of L boxes, so L⊂U. Quotient by U, the three pair labels must span dimension2. If one is internal, it lies in {5,6,7}, and the two others form independent exterior basis, choose as 8,16. If none internal and two share a quotient class, choose one as 8 and independent third as16, repeated one 8 xor d, d∈U\{0}. If all three quotient classes distinct nonzero, choose first two as 8,16, third 24 xor d with arbitrary d∈U. These are all 3+7+8 canonical lists, allowing nonphysical extras safely. Frame transformations can fix U pointwise and choose exterior basis freely. No violation of affine registration: shift A and high Q/P simultaneously, preserving physical low convolution up to joint shift and high convolution (over characteristic two); keep T and low C/P fixed. All quotient transforms lift linearly fixing a chosen W-coordinate basis. Enumerate 7 L planes in U and actual multiset Q labels inside its two boxes; four singleton loads 2 and one1, simple label unspecified. Exactly 78 registers. Thus 18×78 cases. This is coverage by representatives, not a claim of orbit disjointness (some redundant cases harmless).

## A: exact ordinary exterior equations
On H/W (32 labels), ordinary A occupancy a_j=0/1/2, T has exactly 3 labels, Q is an ordinary multiplicity vector. A*W has physical constant row load a_j; B is actual binary. Total ordinary P contribution needed in each low row equals R_j=4+B_j for a=0, 8−2B_j for a=1, B_j for a=2: derive by summing (2+3K−C)/2 on its 4 sites. Real projected p=P_low (mass8) and q=P_high (mass11) satisfy A*p+T*q=R. Safe p cap 4, p0=0, p_j≤min floor(R_{j+z}/a_z); safe q cap 4−Q_j and q_j≤min_{t∈T}R_{j+t}. These use ordinary disjoint masks, including repeated Q labels. T=1_L−δ0 gives exact inverse −δ0+1_L/3; hence 3q=1_L*(R−A*p)−3(R−A*p), q integer. High ordinary C load X=A*Q+4T, high true K vector k bounded 0..4 and parity k_j≡X_j mod2. High equation yields Y=2A*(3q)+6T*p+3X−24=9k. Thus Y lies [9e,36−9e], Y≡9e (mod18), e=X_j mod2. All expressions refer to the SAME physical p,q; no independent phases. Low inverse automatically guarantees q total11 when p total8 (or by summing the low equation). Necessary projected conditions only; no assertion that a projected solution lifts. Emptiness suffices.

## B: fresh independent integer replay
The standalone reproducible code below has no imports and independently uses XOR convolution of literal vectors, all pairs of cosets in entire 32 quotient filtered by singleton occupancy. R5 uses 7 L planes and all such pairs, the singleton geometry forces the pair inside U. Evaluates affine row map (sum p,3q,Y) at 0 and 32 coordinate vectors rather than symbolic author coefficient formulas. Domain propagation checks existence of each row residue in a containing interval, tests each candidate value with others at current extrema and immediately updates row extrema after reduction. Only necessary restrictions used; branch over smallest nontrivial domain, check all exact rows at leaves. No node/time/search cap. All integer values small enough for exact JS integers. Exhaustive result:

- R3 relation4: 532 profiles, 19,956 nodes, 0 survivors.
- R3 relation6: 532 profiles, 13,676 nodes, 0 survivors.
- R5: 18 lists ×78 =1404 profiles, 21,454 nodes, 0 survivors (per-list output below).
- Total 2468 profiles, 55,086 nodes, 0 survivors, no UNKNOWN. Author aggregate agrees exactly. Independent B covers relaxed necessary outer integer search; central physical constraints not needed because all outer candidates absent.

## Extension and limitations
Odd selected-row saturation applies to any actual binary B with projected load cap M and true selected intersection I=Mr−1: every selected row has load M except one M−1 (when M≥2), and meeting an ordinary unit B site plus even pointwise cap forces true singleton A, rather than merely parity. For M>2, other occupancy configurations and affine geometry need new proof; do not apply the current 18-list carrier classification or low/high price constants outside this actual case. The relation-coloop contradiction is useful whenever many actual singleton labels lie in a low-rank affine subspace and the total relation space is small. Minimal next check for another population: rederive literal B row counts and actual affine relation constraints before solving; not transfer the same price or caps blindly. No UNKNOWN in the r=3 and r=5 scopes; raw-to-inlet coverage, populations (3,1),(4), true Q-L overlap, L∩W≠0, any reversed low/high geometry and public ν remain outside.

## Independent reproducible code (Node.js)

```javascript
const n=32,range=Array.from({length:n},(_,i)=>i);
function conv(a,b){return range.map(i=>a.reduce((s,v,j)=>s+v*b[i^j],0))}
function mult(q){let a=Array(n).fill(0);for(let j of q)a[j]++;return a}
function* profiles(singles,max){for(let a=1;a<max;a++)for(let b=a+1;b<max;b++){let c=a^b;if(c<=b)continue;let L=[0,a,b,c],T=[a,b,c];let boxes=range.filter(z=>L.every(l=>(l^z)>=z));for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){let x=boxes[i],y=boxes[j];if(!singles.every(z=>L.includes(z^x)||L.includes(z^y)))continue;let U=L.map(l=>l^x),V=L.map(l=>l^y);for(let i1=0;i1<4;i1++)for(let i2=i1;i2<4;i2++)for(let j1=0;j1<4;j1++)for(let j2=j1;j2<4;j2++){let Q=[U[i1],U[i2],V[j1],V[j2]],B=conv(mult(T),mult(Q));if(singles.length==3?B[0]==2&&B[1]==2&&B[2]==1:singles.filter(z=>B[z]==2).length==4&&singles.filter(z=>B[z]==1).length==1)yield {L,T,Q,B}}}}}
function solve(S,P,{L,T,Q,B}){
 let A=mult([...S,...P,...P]),t=mult(T),qmask=mult(Q),R=A.map((a,i)=>a==0?4+B[i]:a==1?8-2*B[i]:B[i]),X=conv(A,qmask).map((v,i)=>v+4*t[i]);
 let ph=range.map(i=>i==0?0:Math.min(4,...range.filter(j=>A[j]).map(j=>Math.floor(R[i^j]/A[j]))));
 let qh=range.map(i=>Math.min(4-qmask[i],...T.map(j=>R[i^j])));
 let evaluate=p=>{let u=conv(A,p).map((v,i)=>R[i]-v),q=u.map((v,i)=>L.reduce((s,j)=>s+u[i^j],0)-3*v),Y=conv(A,q).map((v,i)=>2*v+6*conv(t,p)[i]+3*X[i]-24);return [p.reduce((a,b)=>a+b,0),...q,...Y]};
 let base=evaluate(mult([])),cols=range.map(i=>evaluate(mult([i])).map((v,j)=>v-base[j]));
 let rows=base.map((v,j)=>{let lo=j==0?8:j<=32?0:9*(X[j-33]%2),hi=j==0?8:j<=32?3*qh[j-1]:36-9*(X[j-33]%2),m=j==0?1:j<=32?3:18;return {c:cols.map(col=>col[j]),lo:lo-v,hi:hi-v,m}});
 let nodes=0;function dfs(dom){nodes++;let changed=true;while(changed){changed=false;for(let row of rows){let {c,lo,hi,m}=row;let bounds=dom.map((d,i)=>c[i]>=0?[c[i]*d[0],c[i]*d.at(-1)]:[c[i]*d.at(-1),c[i]*d[0]]);let mn=bounds.reduce((s,b)=>s+b[0],0),mx=bounds.reduce((s,b)=>s+b[1],0);let ok=(a,b)=>lo+Math.ceil((Math.max(lo,a)-lo)/m)*m<=Math.min(hi,b);if(!ok(mn,mx))return false;for(let i=0;i<n;i++)if(c[i]&&dom[i].length>1){let ds=dom[i].filter(v=>ok(mn-bounds[i][0]+c[i]*v,mx-bounds[i][1]+c[i]*v));if(!ds.length)return false;if(ds.length<dom[i].length){changed=true;dom[i]=ds;let a=c[i]*ds[0],b=c[i]*ds.at(-1),newb=[Math.min(a,b),Math.max(a,b)];mn+=newb[0]-bounds[i][0];mx+=newb[1]-bounds[i][1];bounds[i]=newb}}}}
 let i=-1;for(let j=0;j<n;j++)if(dom[j].length>1&&(i<0||dom[j].length<dom[i].length))i=j;if(i<0){let p=dom.map(d=>d[0]),v=evaluate(p);if(rows.every((r,j)=>v[j]-base[j]>=r.lo&&v[j]-base[j]<=r.hi&&(v[j]-base[j]-r.lo)%r.m==0))return p;throw Error("leaf inconsistency")}for(let v of dom[i]){let d=dom.slice();d[i]=[v];let a=dfs(d);if(a)return a}return false}
 let p=dfs(ph.map(h=>Array.from({length:h+1},(_,i)=>i)));return {nodes,p}
}
let cases=[[ [0,1,2], [3,4,8,16],32],[[0,1,2],[4,8,16,15],32]];for(let d=5;d<8;d++)cases.push([[0,1,2,3,4],[d,8,16],8]);for(let d=1;d<8;d++)cases.push([[0,1,2,3,4],[8,8^d,16],8]);for(let d=0;d<8;d++)cases.push([[0,1,2,3,4],[8,16,24^d],8]);
let result=[];for(let [S,P,max] of cases){let count=0,nodes=0,survivors=[];for(let profile of profiles(S,max)){count++;let a=solve(S,P,profile);nodes+=a.nodes;if(a.p)survivors.push({profile,p:a.p})}let row={S,P,count,nodes,survivors};result.push(row);console.log(JSON.stringify(row))}
```

## Full independent output (JSON array)

```json
[
  {
    "S": [
      0,
      1,
      2
    ],
    "P": [
      3,
      4,
      8,
      16
    ],
    "count": 532,
    "nodes": 19956,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2
    ],
    "P": [
      4,
      8,
      16,
      15
    ],
    "count": 532,
    "nodes": 13676,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      5,
      8,
      16
    ],
    "count": 78,
    "nodes": 296,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      6,
      8,
      16
    ],
    "count": 78,
    "nodes": 312,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      7,
      8,
      16
    ],
    "count": 78,
    "nodes": 312,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      9,
      16
    ],
    "count": 78,
    "nodes": 1108,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      10,
      16
    ],
    "count": 78,
    "nodes": 1100,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      11,
      16
    ],
    "count": 78,
    "nodes": 1084,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      12,
      16
    ],
    "count": 78,
    "nodes": 991,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      13,
      16
    ],
    "count": 78,
    "nodes": 991,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      14,
      16
    ],
    "count": 78,
    "nodes": 991,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      15,
      16
    ],
    "count": 78,
    "nodes": 991,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      24
    ],
    "count": 78,
    "nodes": 1599,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      25
    ],
    "count": 78,
    "nodes": 1613,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      26
    ],
    "count": 78,
    "nodes": 1627,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      27
    ],
    "count": 78,
    "nodes": 1635,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      28
    ],
    "count": 78,
    "nodes": 4250,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      29
    ],
    "count": 78,
    "nodes": 826,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      30
    ],
    "count": 78,
    "nodes": 878,
    "survivors": []
  },
  {
    "S": [
      0,
      1,
      2,
      3,
      4
    ],
    "P": [
      8,
      16,
      31
    ],
    "count": 78,
    "nodes": 850,
    "survivors": []
  }
]
```
