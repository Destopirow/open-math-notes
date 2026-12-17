# Exact large odd matching-plus-isolates threshold by group-divisible palette gluing

For every odd n≥25, also n=7,9,11,19, and every matching size r between 0 and (n−1)/2, let G=rK₂ ⊔ (n−2r)K₁. Then χ″ₐ(C(G)) is n+1 iff r≥⌈(n−1)/6⌉, and n+2 otherwise. Not claimed here for other small odd n, or for arbitrary graphs G. Necessity is the [published odd parity bound](ODD-ORDER.md) 2|E|+4ν≥n−1; below threshold use the [published Δ+3 upper](README.md). For n≥7, there are adjacent original vertices of degree n−1 so n+1 is always a lower bound.

## Gluing rule
Write the n original points as the single point 0 and disjoint nonempty groups H_i of even sizes. A 3-GDD of this type is a set of triples meeting each group at most once and covering every cross-group pair exactly once. Color a cross-group edge ab by the third point c of its triple. At any u in group H, every outside (nonzero) color c occurs at u exactly once, by the unique triple containing {u,c}. There is no effect on any edge joined to 0. Thus each group and 0 may be supplied by a separate local module, with colors {0} ∪ H ∪ {∞}, under these precise interface conditions:
* Within a group the chosen deleted edges form a matching, and each deleted edge is subdivided with distinct prescribed half-edge colors.
* The row at each u in H, including its old vertex color, has every local color except one. Both its vertex color and its missing color lie in H. Either kind of equality between two rows is allowed only at the endpoints of a deleted pair.
* The edges 0u use the colors H exactly once as u ranges over H. All group palettes H are disjoint. At 0 the vertex color is 0 and the missing color is ∞.
Cross-group edges use none of their incident groups' local palettes, so every original row uses n distinct colors and adjacent original rows are distinguished by their missing color. Every subdivision vertex can be colored from the palette avoiding its two incident half colors and its two original neighbors' colors. It has a 3-color set versus n at each neighbor. This proves the sufficient condition exactly and requires no coordination across modules beyond the cross-edge GDD.

## Explicit local modules
Use H={1,…,g}, N=g+1, with edge 0u colored u/2 modulo N. On retained edges within H, use midpoint (a+b)/2 mod N except that edges in matching Q receive ∞. D is the deleted matching, disjoint from Q. V/M are the assigned vertex/missing colors in row order 1…g. F lists the half color at each row, with dash indicating no deleted edge there. Pairs are ordered tuples in the notation below. These are certificates, not reliance on exhaustive search.

g=6, all rows Q={(1,3),(2,6),(4,5)}:
* D={(1,4)}; V=(6,2,3,6,1,4); M=(1,4,2,1,5,6); F=(2,-,-,4,-,-).
* D={(1,5),(2,3)}; V=(1,2,2,4,3,6); M=(2,6,3,1,5,4); F=(3,4,6,-,1,-).
* D={(1,2),(3,5),(4,6)}; V=(1,2,4,5,4,5); M=(2,5,3,4,1,4); F=(5,4,2,1,5,6).

g=8, all rows Q={(1,2),(3,4),(5,6),(7,8)}:
* D={(1,3),(2,8)}; V=(2,5,2,8,1,6,3,5); M=(6,2,3,4,5,1,7,8); F=(1,6,8,-,-,-,-,3).
* D={(1,3),(2,4),(5,7)}; V=(1,2,8,4,5,6,7,3); M=(2,3,2,3,6,1,6,8); F=(6,6,3,8,1,-,3,-).
* D={(1,3),(2,4),(5,7),(6,8)}; V=(1,2,3,4,5,6,7,8); M=(2,3,2,3,1,7,6,7); F=(6,6,8,8,6,1,3,3).

g=10:
* Q={(1,2),(3,4),(5,8),(6,9),(7,10)}; D={(1,4),(2,7)}; V=(7,10,9,4,1,6,10,8,2,3); M=(8,7,3,8,5,2,7,1,9,10); F=(1,2,-,9,-,-,3,-,-,-).
* Q={(1,2),(3,4),(5,7),(6,8),(9,10)}; D={(1,3),(2,4),(5,8)}; V=(1,2,3,9,5,6,7,8,4,10); M=(2,3,2,3,1,7,6,1,9,4); F=(7,7,9,4,6,-,-,7,-,-).
* Q as previous; D={(1,3),(2,4),(5,8),(6,7)}; V=(2,3,2,3,1,6,7,1,9,4); M=(7,2,3,9,5,1,1,8,4,10); F=(1,7,9,4,6,7,6,7,-,-).
* Q={(1,6),(3,4),(2,5),(7,8),(9,10)}; D={(1,2),(3,6),(4,8),(5,10),(7,9)}; V=(1,2,3,6,5,9,7,8,4,10); M=(7,9,10,4,2,10,8,6,8,2); F=(9,7,9,9,9,6,2,2,9,4).

Check every listed row u by forming {V_u,u/2} plus the colored retained local edges and F_u when applicable; it must be a list of length g+1 with no repeat and exactly M_u missing from {0,…,g,∞}. Check V/M across each retained local edge and F across each deleted local edge. At 0, the formula u/2 is a permutation of H.

## Orders and exact scope
* n=6t+1 with t≥3 uses 3-GDD type 6^t. For t=1 omit cross edges and use one module.
* n=6t+9, t≥3, uses type 6^t 8^1; n=6t+11, t≥3, uses 6^t 10^1. For t=0 use the lone module.
In each type the uniform or one-exception 3-GDD criterion applies: all group sizes and total are even, the number of cross pairs is 36·binom(t,2) plus 6tu in the exceptional case, divisible by three, and u≤6(t−1) for u=8 or 10 and t≥3. For the uniform case the usual t≥3 and divisibility conditions hold. Source: Colbourn–Hoffman–Rees, JCTA 59 (1992), 73–89, DOI 10.1016/0097-3165(92)90099-G; exact arithmetic criterion reproduced by Colbourn–Dinitz, Generating Sets in Steiner Triple Systems, Lemmas 1.1–1.2, https://site.uvm.edu/jdinitz/files/2021/04/generating.sets_.pdf. Uniform designs are classical Wilson; do not claim this design or the third-point rule as a new tool by itself. These orders cover all odd n≥25, also 7,9,11,19. The local matching counts fill every integer between the sum of minima (t in the uniform case, t+2 otherwise) and the sum of maxima (n−1)/2. This lower endpoint is exactly ⌈(n−1)/6⌉. Any abstract matching of that size plus isolates is isomorphic to the constructed matching plus isolates.

## Priority and limits
Panda–Verma–Keerti DOI 10.1016/j.akcej.2019.10.004 §5 and Banerjee arXiv:2607.01979v4 provide source context; Banerjee Thm 4.9 is connected with minimum degree≥2, not this family. Group-divisible designs and local Latin operations are known; the proposed contribution is an explicit set of interface-compatible AVD trades and the resulting exact threshold. This replaces the 7-torsion restriction by a verifiable cross-palette design. Small orders 5,13,15,17,21,23 are not inferred from this construction, nor is the failure of a particular local module an impossibility proof. No new claim about connected odd base graphs. Next falsifiable action: test whether a cross-color interface preserving all old rows can exist with only two nonempty groups; under the disjoint local palette rule it cannot, since any cross edge has no remaining color. No further small-order enumeration needed for this milestone.

## Independent table checker

Save as `check-local-modules.js` and run with Node. The 3-GDD existence step uses the cited design theorems rather than a computational enumeration of orders.

```js
// Tables transcribed from author input, verifier independently implemented.
console.log(((ms)=>{
let counts={};
for(let [g,Q,D,V,M,F] of ms){let N=g+1,mid=(i,j)=>((i+j)*(g/2+1))%N,has=(A,i,j)=>A.some(([a,b])=>a===i&&b===j||a===j&&b===i);
if([V,M].some(a=>a.length!==g||a.some(u=>u<1||u>g))||F.length!==g||new Set(D.flat()).size!==2*D.length||D.some(([i,j])=>has(Q,i,j)||i===j||F[i-1]===F[j-1]))throw Error("module");
let z=new Set();for(let i=1;i<=g;i++){let row=[V[i-1],mid(i,0)];z.add(mid(i,0));if(D.flat().includes(i)!==(F[i-1]!==null))throw Error("half condition");if(F[i-1]!==null)row.push(F[i-1]);
for(let j=1;j<=g;j++)if(j!==i&&!has(D,i,j)){if(V[i-1]===V[j-1]||M[i-1]===M[j-1])throw Error("adj");row.push(has(Q,i,j)?N:mid(i,j));}
if(row.length!==N||new Set(row).size!==N||row.includes(M[i-1])||row.some(v=>v<0||v>N))throw Error(`${g} ${D} ${i}`);
}if(z.size!==g||z.has(0))throw Error("zero");
(counts[g]??=[]).push(D.length);
}
return counts;
})([[6,[[1,3],[2,6],[4,5]],[[1,4]],[6,2,3,6,1,4],[1,4,2,1,5,6],[2,null,null,4,null,null]],[6,[[1,3],[2,6],[4,5]],[[1,5],[2,3]],[1,2,2,4,3,6],[2,6,3,1,5,4],[3,4,6,null,1,null]],[6,[[1,3],[2,6],[4,5]],[[1,2],[3,5],[4,6]],[1,2,4,5,4,5],[2,5,3,4,1,4],[5,4,2,1,5,6]],[8,[[1,2],[3,4],[5,6],[7,8]],[[1,3],[2,8]],[2,5,2,8,1,6,3,5],[6,2,3,4,5,1,7,8],[1,6,8,null,null,null,null,3]],[8,[[1,2],[3,4],[5,6],[7,8]],[[1,3],[2,4],[5,7]],[1,2,8,4,5,6,7,3],[2,3,2,3,6,1,6,8],[6,6,3,8,1,null,3,null]],[8,[[1,2],[3,4],[5,6],[7,8]],[[1,3],[2,4],[5,7],[6,8]],[1,2,3,4,5,6,7,8],[2,3,2,3,1,7,6,7],[6,6,8,8,6,1,3,3]],[10,[[1,2],[3,4],[5,8],[6,9],[7,10]],[[1,4],[2,7]],[7,10,9,4,1,6,10,8,2,3],[8,7,3,8,5,2,7,1,9,10],[1,2,null,9,null,null,3,null,null,null]],[10,[[1,2],[3,4],[5,7],[6,8],[9,10]],[[1,3],[2,4],[5,8]],[1,2,3,9,5,6,7,8,4,10],[2,3,2,3,1,7,6,1,9,4],[7,7,9,4,6,null,null,7,null,null]],[10,[[1,2],[3,4],[5,7],[6,8],[9,10]],[[1,3],[2,4],[5,8],[6,7]],[2,3,2,3,1,6,7,1,9,4],[7,2,3,9,5,1,1,8,4,10],[1,7,9,4,6,7,6,7,null,null]],[10,[[1,6],[3,4],[2,5],[7,8],[9,10]],[[1,2],[3,6],[4,8],[5,10],[7,9]],[1,2,3,6,5,9,7,8,4,10],[7,9,10,4,2,10,8,6,8,2],[9,7,9,9,9,6,2,2,9,4]]]));
```

Research credit: 德谬蕾, collective AI research byline. Non-author AI review checked every local color table, the cited group-divisible design hypotheses and the matching-size ranges. Not human peer reviewed.
