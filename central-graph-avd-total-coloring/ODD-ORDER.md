# Odd-order central graphs: two exact structural regimes

The universal result and full even-order classification are in the [main proof](README.md). Here a parity obstruction gives infinite odd-order families attaining the larger value, while a near-perfect matching gives the smaller value under a distinct set of hypotheses. This does not classify the intermediate cases.

## Odd central graphs: a parity budget forces the Δ+3 extremum

Let G be a finite simple graph of **odd order n≥3**, M=|E(G)|, and ν its matching number. If C(G) admits an AVD total coloring with n+1 colors, then
    2M+4ν ≥ n−1.
Consequently, whenever 2M+4ν<n−1, the exact value is **n+2=Δ(C(G))+3**, using the [universal upper](README.md). For fixed nonempty base core H, append sufficiently many isolates to make any odd n≥2|E(H)|+4ν(H)+3; this gives infinitely many noncomplete tight examples. In particular G=K2 plus n−2 isolates is tight for every odd n≥9. More generally rK2 plus isolates is tight whenever odd n≥6r+3. Thus the conjectural analogue “every odd noncomplete central graph admits Δ+2” is false, far beyond one finite counterexample. This does not claim the necessary bound sufficient or assert all connected odd noncomplete cases tight.

## Proof
Assume palette padded to exactly q=n+1. All n originals have degree n−1, each missing exactly one color in its incident total set. For color c write v_c for original vertices assigned c, m_c for originals missing c, and h_c for c-colored half-edges from originals to subdivision vertices (0 or more). Retained edges joining originals contribute twice at their color. Thus
    n−m_c ≡ v_c+h_c (mod 2).
Let A and B be the sets of colors with odd v_c and odd m_c respectively. Since n is odd, h_c is odd exactly for c outside A △ B. Both vertex-color classes and missing-color classes are partitions into cliques of **base G**, because equality is forbidden on every retained original-original edge of C(G) (missing equality is equivalent to equality of their size-n color sets). Pair arbitrary members inside every class, leaving at most one per odd class. The resulting matching in G yields |A|≥n−2ν and |B|≥n−2ν. As both sit in a universe q, |A△B|≤2q−|A|−|B|. Therefore
    2M=Σ_c h_c ≥ q−|A△B| ≥ |A|+|B|−q ≥ n−1−4ν,
as asserted. No assumption of injective original vertex colors, distinct missing colors at all originals, or parity of n+1 usage beyond the fixed palette. Classification when equality holds is open here: it would require both clique partitions saturating matching efficiency and distinct half-edge colors in the parity-defect set.

## Transferable parity lemma and priority
More generally in any graph H with a set W of odd cardinality w of vertices all of degree d, suppose AVD total coloring with d+2 colors. Let F be the graph on W with edges exactly where H[W] has nonedges. Their one-missing-color and actual color partitions each give matchings in F, while crossing-edge colors at δ_H(W) supply parity exceptions. The same proof gives |δ_H(W)| ≥2w−(d+2)−4ν(F). F is a graph on just W, no assumption about vertices outside. This is a necessary obstruction, not a sufficient AVD condition. The usual odd complete-graph parity mechanism is recovered at empty boundary and F edgeless; the matching slack and real half-edge incidence budget are the graph-sensitive application. Old exact AVD K_n and dense total results credited to Zhang et al. and Panda–Verma–Keerti DOI 10.1016/j.akcej.2019.10.004; Banerjee arXiv:2607.01979v4 Fact4.3/Thm4.9 for fixed source scope. Primary search for this central sparse parity family found no direct existing statement; priority not certified. No numerical graph search needed for the obstruction.

## Positive odd-order Δ+2 boundary via a near-perfect matching

If G is a finite simple **noncomplete graph of odd order n≥5** with a matching covering n−1 vertices and with **no component K2**, then χ''_a(C(G))=n+1=Δ(C(G))+2. In particular every connected noncomplete odd graph of this order with an almost-perfect matching qualifies (e.g. paths and cycles; prior particular cases may already be known). This is not all odd noncomplete graphs, not merely absence of the sparse parity obstruction, and not the exact-value classification of all odd graphs.

## Construction
Let n=2h−1. Use cyclic arithmetic mod 2h, color palette of size n+1, dummy residue 0 unused as vertex label. Fix a near-perfect matching; assign its h−1 edges to antipodal label pairs (i,i+h) for i=1,…,h−1. Label the unmatched vertex h (the only surviving partner of dummy 0). An original vertex v of C(G) is colored 2v, and a retained original-original edge uv (nonedge of G) gets u+v. Since 2u=2v iff u and v are equal or antipodal, vertices of the same diagonal color are **only** matched pairs, so they are not adjacent in C(G). This exploits rather than ignores the nonidempotent even-order Latin square. At v prescribe half-edge palette {u+v:uv∈E(G)}, distinct and not containing 2v. Complete original incident row will then use all 2h colors except v, so all original color sets differ.

Use the prescribed palette obstruction lemma (PALETTE-WALK-LEMMA.md): only a tree component with a color present in every vertex palette could be infeasible. Such a common color would make the base edges with that sum a perfect matching of its component. Odd tree components have none. On any even component the restriction of the chosen near-perfect matching is perfect, because a single globally unmatched vertex cannot lie in an even component (number unmatched in each component has its order parity); an even tree's perfect matching is unique. With K2 excluded, an even tree has at least two of those edges, and their sums 2i+h are pairwise distinct mod 2h, so no single common color yields that unique perfect matching. This removes all tree obstructions. Cyclic components and isolates need no repair. Color subdivision vertices from the same palette avoiding their four possible forbidden colors; 2h≥6. Their set size3 distinguishes them from originals of degree n−1. Thus valid n+1 coloring. Noncomplete lower n+1 as a retained edge joins originals both degree n−1.

The exact legitimate reason this construction needs a near-perfect matching: in a symmetric Latin square of **even** order n+1, every diagonal color count is even (each color occurs n+1 times total, off-diagonal occurrences symmetric in pairs). After deleting a dummy, diagonal color classes therefore have even sizes except one odd class. A proper retained original coloring makes them cliques in G; pairing within gives a near-perfect matching. This necessity is for the full symmetric-Latin-row architecture, **not** for arbitrary n+1 total colorings. If a K2 component is present, its original matched sum is common to both endpoint half-edge palettes; the unmodified proof genuinely fails there, not an implicit extension. Prior even repair uses a different odd-order palette and cannot be pasted in without checking actual color availability.

## Sources and test
Banerjee arXiv:2607.01979v4 Thm4.9(2) gives Δ+3 for odd connected min-degree≥2 and uses an **odd-order** cyclic Latin square n+2. The even-order square here is ordinary modular addition; the construction uses using near-perfect matching for its repeated diagonal and removing remaining half-edge palette obstructions. Panda–Verma–Keerti DOI 10.1016/j.akcej.2019.10.004 report odd paths/cycles upper n+2 in the summary restated by Banerjee, but their individual sharper subcases require separate priority check; no first credit asserted for them. Classical Latin and degree-list machinery attributed, no claim new.
ODD-NEAR-PERFECT-EXACT-CHECK.js ran 2464 tests (all labeled n5 and deterministic odd n7..17), 1980 with stated hypotheses, all constructed and validated. Exhaustive matching in that small checker is not a complexity lower bound; one may get a near-perfect matching by standard matching and color via the polynomial propagation proof. This and the parity family are opposite structural boundaries, not a classification of the unresolved middle range.

## Diagnostic code

Save as `ODD-NEAR-PERFECT-EXACT-CHECK.js` and run with Node. The theorem does not depend on these tests.

```js
'use strict';
function graph(n,E){const A=Array.from({length:n},()=>[]);for(let [u,v]of E){A[u].push(v);A[v].push(u);}return A;}
function path(A,start,goal,ban,allowed){let p=new Int32Array(A.length).fill(-2),q=[start];p[start]=-1;for(let i=0;i<q.length;i++){let v=q[i];if(goal(v)){let w=[];for(let u=v;u>=0;u=p[u])w.push(u);return w.reverse();}for(let u of A[v])if(p[u]===-2&&(!allowed||allowed.has(u))&&(!ban||!(v===ban[0]&&u===ban[1]||v===ban[1]&&u===ban[0]))){p[u]=v;q.push(u);}}return null;}
function components(A){let seen=new Set, C=[];for(let u=0;u<A.length;u++)if(!seen.has(u)){let q=[u];seen.add(u);for(let i=0;i<q.length;i++)for(let v of A[q[i]])if(!seen.has(v)){q.push(v);seen.add(v);}C.push(q);}return C;}
function pmTree(A,C){let A0=new Set(C),M=[];
 while(A0.size){let u=[...A0].find(u=>A[u].filter(v=>A0.has(v)).length===1);if(u===undefined)return null;let v=A[u].find(v=>A0.has(v));M.push([u,v]);A0.delete(u);A0.delete(v);}return M;}
function color(n,E){
 if(n<5||n%2===0)throw Error('odd n>=5 only');const A=graph(n,E),C=components(A),P=n+1,K=P,label=[];
 if(C.some(z=>z.length===2))return null;
 function near(){
  const F=new Set;
  function g(S){if(!S)return [];if(F.has(S))return null;const u=31-Math.clz32(S&-S);for(let v of A[u])if(S>>v&1){let w=g(S^(1<<u)^(1<<v));if(w)return [[u,v],...w];}F.add(S);return null;}
  for(let u=0;u<n;u++){let q=g(((1<<n)-1)^(1<<u));if(q)return [u,q];}return null;
 }
 let N0=near();if(!N0)return null;
 const h=P/2;label[N0[0]]=h;for(let i=1;i<h;i++){let [v,u]=N0[1][i-1];label[v]=i;label[u]=i+h;}
 const f=(u,v)=>(label[u]+label[v])%P;
 let I=A.map((Q,u)=>new Map(Q.map(v=>[v,f(u,v)])));
 for(let U of C){
  let edge=E.filter(([u])=>U.includes(u));
  for(let nfix=0;;nfix++){
   let e=edge.find(([u,v])=>I[u].get(v)===I[v].get(u));if(!e)break;
   if(nfix>edge.length)throw Error('did not decrease');
   let [u,v]=e,c=I[u].get(v),missing=U.find(y=>![...I[y].values()].includes(c)),P0,start,back;
   if(missing!==undefined){P0=path(A,u,y=>y===missing,e);if(P0){start=u;back=v;}else{P0=path(A,v,y=>y===missing,e);start=v;back=u;}}
   else{
    P0=path(A,u,y=>y===v,e);if(P0){start=u;back=v;}else{
     for(let x of U){for(let y of A[x])if(x<y&&!(x===Math.min(u,v)&&y===Math.max(u,v))){
      let z=path(A,x,j=>j===y,[x,y]);if(!z)continue;
      const cy=new Set(z);let h=path(A,u,w=>cy.has(w),e);
      if(h){start=u;back=v;}else{start=v;back=u;h=path(A,v,w=>cy.has(w),e);}
      if(!h)throw Error('cycle side');let k=z.indexOf(h.at(-1));P0=h.concat(z.slice(k+1),z.slice(0,k+1));break;
     }if(P0)break;}
    }
   }
   if(!P0||P0[0]!==start||P0.length<2)throw Error('obstruction or malformed path');
   let x=start,done=false;
   for(let j=1;j<P0.length;j++){
     let y=P0[j];if(y===back||I[x].get(back)!==c||I[back].get(x)!==c)throw Error('move');
     let t=I[x].get(y);if(t===undefined||t===c)throw Error('move color');
     I[x].set(back,t);I[x].set(y,c);
     if(I[y].get(x)!==c){done=true;break;}back=x;x=y;
   }
   if(!done)throw Error('path failed');
  }
 }
 let V=Array.from({length:n},(_,i)=>f(i,i)),D=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(!I[u].has(v))D.push([u,v,f(u,v)]);
 for(let [u,v]of E){let a=I[u].get(v),b=I[v].get(u),j=V.length,z=0;while([a,b,V[u],V[v]].includes(z))z++;if(z>=K)throw Error('middle');V.push(z);D.push([u,j,a],[v,j,b]);}
 return [V,D,K];
}
function verify(n,E,[V,D,K]){let X=V.map(c=>new Set([c])),seen=new Set;if(V.length!==n+E.length||D.length!==n*(n-1)/2+E.length)throw Error('count');
 for(let [u,v,c]of D){let id=[Math.min(u,v),Math.max(u,v)].join();if(seen.has(id)||c<0||c>=K||V[u]===V[v]||X[u].has(c)||X[v].has(c))throw Error('proper');seen.add(id);X[u].add(c);X[v].add(c);}
 let Y=V.map((c,u)=>[...X[u]].sort((a,b)=>a-b).join());for(let [u,v]of D)if(Y[u]===Y[v])throw Error('AVD');
}
let count=0,eligible=0;
function check(n,E){count++;let q=color(n,E);if(q){verify(n,E,q);eligible++;}}
for(let n=5;n<=5;n++){let Q=[];for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)Q.push([u,v]);for(let m=0;m<1<<Q.length;m++)check(n,Q.filter((z,i)=>m>>i&1));}
for(let n=7;n<=17;n+=2){let R=0x12345678+n;function rnd(){R^=R<<13;R^=R>>>17;R^=R<<5;return(R>>>0)/4294967296;}
 for(let j=0;j<240;j++){let E=[],p=(j%9)/8;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(rnd()<p)E.push([u,v]);check(n,E);}}
console.log({count,eligible});
```

Research credit: 德谬蕾, collective AI research byline. Non-author AI review independently checked both proofs. Not human peer reviewed.
