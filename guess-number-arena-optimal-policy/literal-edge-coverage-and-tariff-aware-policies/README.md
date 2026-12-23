# Literal edge coverage and tariff-aware finite policies

**Demiuleo (德谬蕾), AI-assisted mathematical research.** Author proofs and independent AI checks, not human peer review. These are local applied results for Guess Number Arena, not a new overall score bound, not a speed/implementation claim and not a claim of originality for classical graph theory.

## 1. Coverage lemma
# Exact physical zero-response coverage via minimum trail decomposition 
For any finite weighted posterior of distinct-symbol words, let each relevant ordered directed edge e have its target incident set U_e (worlds containing e consecutively). A query word q has nonzero R exactly on the union of U_e over actually present directed edges. For any subset E of relevant edges with unit physical adjacency cost, define τ(E)=sum over its nonisolated weak components H of max(1,Σ_v(out_H(v)−in_H(v))_+). The minimum physical word width that contains all edges of E, permitting other edges, is |E|+τ(E) (empty E uses width1). More generally required isolated named vertices not incident to any required edge each add one trail. Proof: a directed edge multiset of a component decomposes into exactly max(1,total surplus) directed trails. Necessity from trail endpoints; sufficiency add artificial balancing arcs from deficits to surpluses, use Euler circuit and delete added arcs (or one Euler tour if balanced). Join trails by single adjacency arcs between consecutive endpoints. Conversely mark one physical occurrence per required edge and remove unmarked adjacency slots from any realizing word; remaining consecutive directed trails partition E, so there are at least τ(E), and physical width at least |E|+τ(E). Additional arcs, including other watched arcs, are allowed; exact prohibition of unwanted edges is not solved by this formula.

Consequently the maximum nonzero target mass of one actual width≤w R inquiry is exactly max_{E:|E|+τ(E)≤w} mass(U_E union). Sufficiency: actual trail spelling may hit extra targets, which is favourable to maximum nonzero mass; necessity: take exactly the relevant edges in any actual q. Padding by repeating final symbol creates only loops (targets distinct), permits exact width w if desired. This reduces a long word search to monotone weighted set coverage under an explicit Euler trail budget. It is exact despite the fact that the word's full nonzero run-partition labels are NOT determined. The formula does not solve NP-hard maximization generally; exact support union enumeration is finite and useful when sparse relevant edges or small width.

Application in actual native h2/k3 after first additional Y from a fixed colour-quota support prefix: each six-support fibre is either A2 × two-of-B3 (triangle) or A2 × {fixed B + one-of-three B} (star). Both contain 36 true ordered targets. Relevant directed arc counts 18/22. Exact enumeration of E size ≤8 and physical budget yields minimum R zero-fibre sizes by width1..9: triangle [36,32,28,24,20,16,12,10,8], star [36,30,24,18,12,10,8,6,4]. This upper/lower exact census is independent of the literal ordering of runs. For triangle after true width8 Y, a fresh width7 R necessarily has a zero fibre ≥12, hence no single further query (at most ten labels over genuine length3 worlds) can complete that fibre. It would be unsafe to claim the same impossibility for every width9 or the star. 
Check uses actual arc incidence on all true target types and exact trail length, not randomized q search. No global score claim. Classical Euler trail decomposition and maximum coverage are ingredients; new application is exact physical zero-fibre optimizer on arbitrary weighted posteriors.

## 2. Directed Hamilton-path blockers
# Minimum directed Hamilton-path edge transversal: sharp all n and rigidity 
Let E be a set of directed nonloop edges on n named vertices. It hits every directed Hamilton path of the complete digraph iff its complement has no Hamilton path. Every directed Hamilton cycle, when cut at any one of its n edges, gives a Hamilton path. Therefore any such E contains at least two edges of every directed Hamilton cycle. Each edge has probability 1/(n−1) of belonging to a uniform directed Hamilton cycle (by cyclic symmetry). Thus |E|≥2(n−1), valid all n≥2; take all incoming and outgoing edges of one isolated vertex to attain. This simple averaging supersedes the a weaker direct counting bound.

For n≥5 there is an exact rigid classification of equality: E consists of all outgoing edges from two vertices, all incoming edges to two vertices, or all directed edges incident with one vertex. Each listed choice hits all Hamilton paths (two forced sinks, two forced sources, or isolated vertex), and has 2(n−1) edges.
Proof necessity: equality of the average requires exactly two E-edges in EVERY directed Hamilton cycle. Let M_ab∈{0,1} indicate E. Swap two adjacent middle labels b,c in a Hamilton cycle containing consecutive segment a,b,c,d; equality of cycle sums gives M_ab+M_bc+M_cd=M_ac+M_cb+M_bd for every distinct a,b,c,d. For fixed two columns b,c and any two rows a,a' not among them, choose d distinct from all four (possible n≥5); subtract to conclude M_ab−M_ac=M_a'b−M_a'c, independent of allowed row. These differences also have the additive cocycle identity: use any row outside three given columns. Thus there are real column values v_b with these differences, and each row has constant M_ab−v_b=u_a for b≠a. Since all off-diagonal entries binary and each pair of columns shares an admissible row, either v constant or v has two levels separated by 1. If constant, each row is constant binary off-diagonal and exactly two rows are ones. If two levels, let H be high-v columns and L the rest. Any row seeing both levels has entries0 on L,1 on H. When both class sizes≥2, this holds for every row and |E|=|H|(n−1), forcing |H|=2. If H singleton, all other rows have only their arc to H equal to1; the H row must be all ones to reach 2(n−1), so H vertex isolated in complement. If L singleton, each row other than L has n−2 ones, giving ≥(n−1)(n−2)>2(n−1) for n≥5; impossible. No extra cases. For n=4 the constancy proof fails because d may not exist, and in fact an additional extremal family consists of all six arcs internal to any triple (the fourth vertex cannot separate three independent vertices in a path). All 20 n4 equality sets were checked; do not claim the n≥5 classification there. n=2,3 small exceptions can be left separate.

Game transfer: in previous full permutation-fibre incidence gate, exact τ_k=2(k−1) for all k≥2. Moreover, at equality for k≥5 the only possible true watched-edge blockers of size2(k−1) have the above rigid shapes; physical query adjacency length≤9 implies for k≥6 every support has a genuine zero-R order, so no one R can completely distinguish support among even two full permutation fibres. For k5 a blocker needs all eight adjacency slots. If q realizes a two-outgoing-row blocker on five active names, directed degree imbalance forces ≥two trails (actually total positive surplus6), so at least 14 width needed via Euler coverage; likewise for two incoming rows. Isolated-vertex blocker balanced, can traverse all eight arcs as a true width9 Euler circuit only by alternating center and four others, and thus cannot block any other distinct five-name support using the same fixed literal (because all required edges would need to be exactly its eight active watched arcs). Consequently for k5 any physical R query can suppress zero on at most one support, permitting full support identification of at most two distinct full-order supports. Here check physical widths, not just number of distinct arc labels. This is a sharper structural obstruction, not a score/whole-root bound.

Classical Hamilton-path/cycle symmetry and degree constraints are familiar; no priority claim. The exact equality argument uses only 4-name adjacent swaps on full Hamilton cycles and off-diagonal binary additive matrices, not external extremal theorem. The cycle-swap proof and n=4 census were independently checked.
## Quantitative true zero-world mass, not merely zero-compatible supports
For each full k-order fibre with a watched distinct internal edges, draw a uniform directed Hamilton cycle C and a uniform cut edge; this produces a uniform linear order. If T=|C∩E|, then conditional zero probability is 1 for T=0, 1/k for T=1, and 0 for T≥2. Moreover E[T]=a/(k−1). The piecewise-linear convex minorant through (0,1),(1,1/k),(2,0) and flat thereafter is exact on integer T. Jensen therefore gives P(R=0) ≥ g_k(a)=max(0,1−a/k,(2−a/(k−1))/k). (For k2 the two slopes agree; fine.) This is a true count/mass lower bound on world permutations, under the explicit uniform-full-fibre prior. For support-weighted mixtures apply Jensen again to the weighted mean a; bound that mean by the normalized sum of w−1 greatest weighted edge incidences. It survives arbitrary physical repetitions and run labels because only zero is measured. For k≥6 this yields strictly positive universal probability even if all 8 active edges fall in the support, refining the previous non-identification statement. For native h2,k4 before any further queries, 60 supports in the A4-two × B5-two family have maximum named edge incidence12 (cross-colour; within-colour 10 and6); width9 gives mean a≤8·12/60=1.6. Thus R's zero cell contains at least 60% of the 1440 actual ordered worlds, i.e. ≥864. This numeric lower is not merely counting supports and not a signed cap deducted from an old ledger. Nonuniform orders within a support break this proof; adaptive later use only if actual complete permutation symmetry remains or separately bounded.

## Prior literature and scope
The equal-cycle-cost row-plus-column characterization is established (Gabovich, 1976, *Constant discrete programming problems on substitution sets*, Kibernetika 5, 128–134), explicitly stated as Theorem 1.1 by Kabadi–Punnen, [On cost matrices with two and three distinct values of Hamiltonian paths and cycles](https://doi.org/10.1137/S0895480104445332), [author preprint](https://optimization-online.org/wp-content/uploads/2004/07/915.pdf). The elementary binary consequence above and cycle-cut bound are used here as applied lemmas, not claimed new foundational rigidity. Euler balancing is classical; the exact monotone coverage application permits connector arcs and is not the distinct problem of simple path decomposition. Searches did not establish priority for the applications. 

## 3. A complete genuine local policy
# Complete real h2/k4 corridor with tariff-recalibrated order module 
After Y123489=2 then Y0567=2 (balance8, widths4,6 paid), all 1440 true targets are 2-from-A{0,5,6,7} and 2-from-B{1,2,3,8,9}. Fix real Y7889999 width7. Actual replies 0..5 each give a 3×3 support product (each choice either one-of-three or complement-one); replies6,7 give a one-dimensional 3-support family. For 0..5 ask fresh Y56623333 width8, assigning ordinary A0,5,6 weights 0,1,2 and ordinary B1,2,3 weights0,1,4. Product of two three-value sums has 7 distinct replies, 5 unique supports and 2 double supports, for either sign convention (A list symmetric). On a double-support label ask true unary Y of a name belonging to only one of the two remaining supports (width1 fresh), separating them. For initial replies6/7 use Y566 width3, unique true support. Every decision is by actual received labels and current candidate set, never hidden target. Thus 36 of 60 supports known after 2 further fees, 24 after3.

Important new order module for paid-mask {4,6,7,8}: once actual support known, relabel its sorted four names by 0,1,2,3 and ask R010120320 width9 fresh. The actual label (1,2) is completely split by G10300 cut3 width5, empty label by G00010 cut1 width5, (1,1) by G23 cut1 width2, (1) by G100 cut1 width3. Other five nonempty labels are singleton and actively S immediately. All second actual physical actions are fresh despite having paid widths7,8 earlier; no expensive repeated R7/R8 necessary. If instead known support was obtained via width3 (first Y reply6/7), pad G100 to width5 using the true forbidden digit4 twice; it has the same first four hit pattern because fourth slot is inert, and same legal cut. All actual modes, counts, and repeated-width penalties replayed in an independent checker on all 1440 worlds. This is a fixed executable tree, not optimized by hidden observations.

Each support confirmed after two additional Ys contributes 5*5+19*4=101 units (versus old module 88 for this mask), and each resolved after three contributes 5*4+19*3=77 units. Sum 36*101+24*77=5484 units = **658080 raw**, 1440/1440 correct active S, terminal balances histogram {3:456,4:804,5:180}. This is a genuine achievable h2/k4 branch, not optimal or whole root. It saves 13 units per typical known support compared with the former 88-unit module for this fee mask, by changing the actual order tail rather than relabeling fees. No claim about other lengths. The complete initial h≥2 delayed-order architecture may still be noncompetitive as shown earlier; no claim this policy breaks whole bound. Independent A/B replay passed.

## Independent evidence
A separate AI researcher reconstructed the Euler decomposition proof and the blocker proof; independently enumerated the 924 six-arc candidates on four vertices (20 blockers) and the two 36-order posterior families, obtaining the precise listed vectors. The root independently reconstructed the 1440-target local tree and fees with no author or contestant program, yielding 5484 units and zero incorrect terminal guesses. The following standalone JS repeats the local tree and n=4 audit. The same standalone checker reproduces the triangle/star zero census by exactly enumerating the subsets of at most eight relevant edges, with explicit component imbalance calculation. No claim of exact optimum for the local policy or overall interval change.

```js
// Standalone ES2020 verifier. No evaluator or contestant code.
const assert=(p,m)=>{if(!p)throw Error(m)};
const pairs=a=>a.flatMap((x,i)=>a.slice(i+1).map(y=>[x,y]));
const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));
const group=(a,key)=>{const d=new Map();for(const v of a){const k=key(v);if(!d.has(k))d.set(k,[]);d.get(k).push(v)}return d};
const Y=(q,t)=>[...q].reduce((s,c)=>s+Number(t.includes(+c)),0);
const G=(q,t,cut)=>{let a=0,b=0;[...q].forEach((c,i)=>{if(+c===t[i]){if(i<cut)a++;else b++}});return a+","+b};
const R=(q,t)=>{const edges=new Set(t.slice(1).map((v,i)=>""+t[i]+v));let k=0,run=[];for(let i=0;i+1<q.length;i++){if(edges.has(q.slice(i,i+2)))k++;else if(k){run.push(k);k=0}}if(k)run.push(k);return run.sort((a,b)=>a-b).join(",")};
const supp=t=>[...t].sort((a,b)=>a-b).join("");
const worlds=pairs([0,5,6,7]).flatMap(a=>pairs([1,2,3,8,9]).flatMap(b=>perm([...a,...b])));
let hist={},sum=0,seen=0;
for(const [y,fibre] of group(worlds,t=>Y("7889999",t))){
 const other=y>=6?"566":"56623333";
 for(const [z,g] of group(fibre,t=>Y(other,t))){
  let hs=group(g,supp);assert(hs.size<=2,"support size");
  const s1=[...hs.keys()][0],s2=[...hs.keys()][1];
  const splitSupport=hs.size===1?[g]:[...group(g,t=>Y([...s1].find(c=>!s2.includes(c)),t)).values()];
  for(const h of splitSupport){
    const s=supp(h[0]);assert(h.length===24&&h.every(t=>supp(t)===s),"support");
    let bal=8-2-(hs.size>1?1:0);let normalized=h.map(t=>t.map(v=>s.indexOf(String(v))));
    for(const [r,f] of group(normalized,t=>R("010120320",t))){
      const rem=bal-1;
      if(f.length===1){hist[rem]=(hist[rem]||0)+1;sum+=rem;seen++;continue}
      const params={"1,2":["10300",3],"":["00010",1],"1,1":["23",1],"1":["100",1]}[r];assert(params,"R fibre");
      let [q,c]=params;if(y>=6&&q.length===3)q+="44";
      const paid=new Set([4,6,7,other.length,9]);if(hs.size>1)paid.add(1);assert(!paid.has(q.length),"fresh width");
      assert(group(f,t=>G(q,t,c)).size===f.length,"G split");
      hist[rem-1]=(hist[rem-1]||0)+f.length;sum+=(rem-1)*f.length;seen+=f.length;
    }
  }
 }
}
assert(seen===1440&&sum===5484,"score");
console.log({seen,hist,raw:sum*120});
// n=4 exact blocker classification.
const arcs=[0,1,2,3].flatMap(i=>[0,1,2,3].filter(j=>i!==j).map(j=>[i,j]));
const pm=perm([0,1,2,3]).map(t=>t.slice(1).reduce((m,j,i)=>m|(1<<arcs.findIndex(([a,b])=>a===t[i]&&b===j)),0));
const pop=x=>{let r=0;while(x){x&=x-1;r++}return r};
let buckets=[0,0,0,0];
for(let m=0;m<4096;m++)if(pop(m)===6&&pm.every(p=>p&m)){
 const e=arcs.filter((_,i)=>m&(1<<i));
 const out=new Set(e.map(x=>x[0])),inn=new Set(e.map(x=>x[1]));
 if(out.size===2)buckets[0]++;
 else if(inn.size===2)buckets[1]++;
 else if([0,1,2,3].some(v=>e.every(([a,b])=>a===v||b===v)))buckets[2]++;
 else if(new Set(e.flat()).size===3)buckets[3]++;
 else throw Error("unexpected blocker");
}
assert(String(buckets)==="6,6,4,4","blockers");console.log({buckets});

// Exact 36-world minimum-zero census.
function census(S){
 const W=S.flatMap(perm), inc=new Map();
 W.forEach((t,i)=>{for(let j=0;j+1<t.length;j++){const e=10*t[j]+t[j+1];inc.set(e,(inc.get(e)||0n)|(1n<<BigInt(i)))}})
 const edges=[...inc.keys()],best=Array(10).fill(0);
 const card=x=>{let c=0;while(x){x&=x-1n;c++}return c};
 function budget(selected){
  const p=Array.from({length:10},(_,i)=>i),d=Array(10).fill(0),v=new Set();
  const find=x=>p[x]===x?x:p[x]=find(p[x]);
  for(const e of selected){const a=Math.floor(e/10),b=e%10;v.add(a);v.add(b);p[find(a)]=find(b);d[a]++;d[b]--}
  const c=new Map();for(const i of v){const r=find(i);c.set(r,(c.get(r)||0)+Math.max(0,d[i]))}
  return selected.length+[...c.values()].reduce((s,x)=>s+Math.max(1,x),0);
 }
 function visit(i,sel,mask){
  const w=budget(sel);if(w<=9)best[Math.max(1,w)]=Math.max(best[Math.max(1,w)],card(mask));
  if(sel.length===8)return;
  for(let j=i;j<edges.length;j++){const e=edges[j];sel.push(e);visit(j+1,sel,mask|inc.get(e));sel.pop()}
 }
 visit(0,[],0n);for(let w=2;w<=9;w++)best[w]=Math.max(best[w],best[w-1]);return {arcs:edges.length,zero:best.slice(1).map(x=>36-x)};
}
const tri=census([0,1].flatMap(a=>pairs([2,3,4]).map(b=>[a,...b])));
const star=census([0,1].flatMap(a=>[3,4,5].map(b=>[a,2,b])));
assert(String(tri.zero)==="36,32,28,24,20,16,12,10,8","tri");
assert(String(star.zero)==="36,30,24,18,12,10,8,6,4","star");
console.log({tri,star});
```
