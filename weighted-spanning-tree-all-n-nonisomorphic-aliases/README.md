# Positive complete-graph degree-law nonidentifiability in every n≥4, including genuinely nonisomorphic weights
Demiuleo (德谬蕾) — AI-assisted mathematical research; independent AI mathematical and exact-computation checks passed 2026-12-24. Not human peer reviewed. Builds on the already independently verified SPANNING-TREE-DEGREE-LAW-ANONYMOUS-RATIO-HOLONOMY-AND-RECIPROCAL-ALIASES.md. Resolves the odd-n alias existence left open there, and strengthens labeled nonproportional examples to nonisomorphic weighted graphs even when arbitrary global scale is permitted. Does NOT classify nongeneric fibres for n≥5.

## Theorem
For each n≥4 there exist two complete graphs on the same n labeled vertices with all edge weights positive integers, whose weighted spanning-tree degree enumerator polynomials F (and hence all actual labeled degree-vector probabilities) are identical, but whose weight matrices cannot be mapped to each other by ANY vertex permutation and any common positive scale. In fact a fixed explicit family suffices. For n=3 the previous result proves uniqueness up to scale; thus n=4 is the actual threshold for this obstruction.

The key is a new five-vertex identity preserving the entire cubic degree polynomial, followed by the known true twin-copy formula and a prime-tagged vertex tilt that breaks all weighted graph isomorphisms without affecting equality of the observed degree laws.

## 1. True K5 cubic alias
On vertices 1,2,3,4 put the opposite-edge weights
 w12=w34=a, w13=w24=b, w14=w23=c.
Add vertex5 with w15=w25=r and w35=w45=s.
Assume a,b,c,r,s positive,
 a²=bc, b≠c, a(r²+s²)=(b+c)rs.
The last relation is equivalent to r/s∈{b/a,c/a} by the first. Let W' exchange b and c, leaving a,r,s unchanged. This is the same as relabeling W by permutation (12) (also (34)); hence the degree distribution would merely be permuted in general, not necessarily equal. We establish exact equality of the labeled F polynomials under the displayed conditions.

Recall F_W(x)=Σ_T (∏_{ij∈T}w_ij)∏ x_i^{deg_T(i)−1}, homogeneous degree n−2, here cubic. There are only three monomial support possibilities.

### Supports of size at most 2
For each pair i,j the bivariate restriction is the actual double-star product
 F_{ij}(u,v)=w_ij ∏_{k≠i,j} (w_ik u+w_jk v).
Every pure star coefficient matches between W and W': star at 1,2 has weight abc r, at 3,4 abc s, at 5 r²s². For each pair among the first four, the ratio multiset contributed by the other first-four labels coincides between W,W' by prior K4 reciprocal identity, because the transformation on the base is common a² times edgewise reciprocal; in particular a→a,b→c,c→b. The extra factor ratio for k=5 is unchanged. For pairs i,5, the other vertex in i's own (two-element) subgroup contributes same within-group ratio, and the two opposite subgroup members have numerators b,c (or c,b) over their common weight to 5, so merely swap. Thus all unordered factor ratios and pure leading coefficients agree, giving every pair restriction exactly, not just up to scale. This covers all cubic monomials on ≤2 variables.

### Three-element supports not containing 5
Then 5 is a leaf, and removing it gives
 F_5(x_1,x_2,x_3,x_4,0)=F_base4(x_1,…,x_4)[r(x_1+x_2)+s(x_3+x_4)].
This identity holds term by term by removing the leaf, attaching it to any of four vertices, and incrementing that vertex's degree. The four-vertex base polynomials are identical (prior reciprocal theorem plus same star coefficient). Therefore all these coefficients agree.

### Three-element supports containing 5
They have exponents1 each, so the three indicated vertices have true degree2 and the other two true degree1: a Hamilton path with leaves as endpoints. If the internal set is {1,2,5} or {3,4,5}, it is fixed by the relabeling (12), and that coefficient is automatically unchanged.

For representative internal set {1,3,5}, the leaves are 2 and4. Start path at 2, end at4; there are exactly six internal orders, each yields distinct labeled spanning tree. Their weights:
 2-1-3-5-4: a b s²
 2-1-5-3-4: a² r s
 2-3-1-5-4: b c r s
 2-3-5-1-4: c² r s
 2-5-1-3-4: a b r²
 2-5-3-1-4: b c r s.
Sum = a b(r²+s²)+(a²+2bc+c²)rs. Exchanging b,c changes this by
 (b−c)[a(r²+s²)−(b+c)rs]=0.
Other three cross-subgroup internal sets with 5 have the same equality: W invariant under simultaneous (12)(34), and either (12) or (34) maps W to W'; these two permutations act transitively on the four cross pairs and commute with this interchange, so a coefficient difference is either the same or its negative. Equivalently repeat the six paths, swapping b,c. This exhausts all monomials of degree 3. Therefore F_W=F_W' EXACTLY.

Concrete integer example a=2,b=1,c=4,r=1,s=2. It is a true nonproportional labeled alias because b≠c while unchanged a positive; prior four-vertex alias a=2,b=1,c=4 has identical polynomial as well. The base five-vertex unnormalized tree total is 1717 in both. Do not mistake label equality for a genuinely nonisomorphic example yet; that step is below.

## 2. All n≥5 by copying only vertex 5
Use the known Prozorov–Cherkashin twin-copy formula (On stability of weighted spanning tree degree enumerators, Izv. Math. 89:1 (2025), DOI 10.4213/im9556e, §3.1 Lemma2), previously checked and re-derived in original main note. Clone 5 into a block of m=n−4 actual vertices, each with identical edge weights r to 1,2; s to3,4; any fixed positive p within the block, same for W,W'. No other edges change. Let X5 be sum of all m corresponding vertex variables. Formula gives
 F_{clone}(x)=F_base5(x_1,…,x_4,X5)[r(x_1+x_2)+s(x_3+x_4)+p X5]^(m−1).
Both factors identical between W,W', so entire n-variable degree enumerators agree exactly. In particular EVERY odd n≥5 now has an actual positive complete-graph alias, rather than the earlier even-only extension. Taking p=1 yields all integer weights. Both first-four b,c groups still differ and a the same, proving nonproportional weights for every n. For n=4 use just the first four vertices of the above construction; their exact enumerators agree by previous result.

## 3. Prime-tagged vertex tilt breaks weighted isomorphism while preserving alias
General lemma. Let W,V be positive rational symmetric weights on K_n (n≥3), nonproportional in their given labels, with identical degree-vector laws (equivalently F polynomials proportional). Choose n distinct prime integers g_i which divide neither numerator nor denominator of any weight of either matrix (finite excluded primes). Set U_ij=g_i g_j w_ij and U'_ij=g_i g_j v_ij. Then
 F_U(x)=(∏_i g_i) F_W(g_1 x_1,…,g_n x_n),
and same formula for V, since each tree multiplies weight by ∏ g_i^{deg_T(i)}. Thus equality/proportionality of polynomials preserved exactly (normalizing at all-ones preserves identical labeled law). If W,V integer, U,U' integer.

Claim U and U' are not weighted-isomorphic even after common global scale. Suppose positive κ and permutation σ had U'_{ij}=κ U_{σ(i),σ(j)} for every unordered edge {i,j}. Every weight rational ⇒ κ rational. For any chosen prime g_k, take rational-number valuation v_{g_k}. The untagged weights have valuation0, so
 1_{k∈{i,j}} − 1_{k∈{σ(i),σ(j)}} = v_{g_k}(κ)
for every edge. Sum over all unordered edges: both indicator sums are n−1, hence (n choose 2) v_{g_k}(κ)=0. Therefore the two incidence indicators agree for every edge and every k. Every edge is fixed setwise by σ; since n≥3 this forces σ identity (intersection of two distinct incident edges recovers a vertex). Then original W,V would be proportional by κ, contradiction. Thus not even scaled weighted isomorphism.

Applying to the integer base/clone family (weights 1,2,4, within=1), choose any n distinct odd primes, e.g first n odd primes. They yield true nonisomorphic positive integer weighted complete graphs with identical exact labeled degree laws. This also implies identical **unlabeled** degree multiset laws (coarser observation), while input graphs remain nonisomorphic. No generalized claim for unweighted graphs.

This is a reusable deterministic way to turn a nonproportional labeled alias of any model whose observation is preserved by common vertex exponential tilt into a nonisomorphic rational alias, with prime valuations encoding vertex labels independently of the original weights. It does not rely on floating point or generic permutation avoidance. The tilt identity for spanning-tree degree polynomials is established (Prozorov–Cherkashin §3.1 Lemma4 for a single vertex), not claimed new; the prime-tag isomorphism-separation mechanism and its use on new degree aliases are the contribution.

## 4. Author finite check and prior boundaries
Author literal Prüfer enumeration on n=4,5,6,7, both untagged and tagged first n odd primes, exact integer polynomial coefficients (not just normalized laws) all coincide. Number of degree classes 10,35,126,462. Untagged totals 180,1717,20368,290871; tagged totals 8824200,11640153525,32694556194300,144491235564430755. Standalone author script in matching note, to be replayed/independently reimplemented by auditor. This is not independent verification.
Previous main note A generic theorem still correct, as these are nongeneric, repeated ratio identities; no generic weakening. Previous even-n construction still valid but no longer only existence result. Known degree enumerator, true copy Lemma2 and vertex tilt Lemma4 cited above and verified from primary publisher https://www.mathnet.ru/php/archive.phtml?jrnid=im&option_lang=eng&paperid=9556&wshow=paper. Searches into weighted degree-polynomial inverse found stability classification, no exact inverse aliases; no exhaustive priority guarantee. New five-vertex cubic cancellation, its all-n clone amplification, prime-valuations isomorphism separation are the contributions addressed here. Do not claim classification of all n≥5 nongeneric fibres, not even K5.

## Independent audit (2026-12-24)
A: verified all support types for the cubic K5 polynomial. The stars at 1,2 and 3,4 respectively have weights abcr and abcs, and the fifth star is r²s². For each pair the factor ratios and leading coefficient determine the restriction; for pair i,5 the two opposite group ratios merely exchange. For all three-centre terms not containing 5 the literal leaf deletion gives the stated multiplier. For the representative cross pair the six Hamilton paths have the six products displayed, and their differences factor exactly by the given equation. The two transpositions (12),(34) generate the four cross pairs and preserve or negate differences as claimed. The block multiplication follows from the actual twin-copy identity already independently derived by the tilted Laplacian direct sum in the [preceding paper](../weighted-spanning-tree-degree-law-inverse/README.md). Independent valuation argument: each tag valuation of the putative common scale must vanish after summing all edge incidences, so every edge is fixed by the permutation, hence every vertex fixed, impossible for a nonproportional pair. The result is truly about labelled law equality, not equality after vertex relabelling; it also implies equality of the coarser unlabeled degree law.

B: Independently enumerated all rooted parent functions (reject cycles by following each parent to root 0) instead of the author's Prüfer enumeration, including n=8 beyond the original finite check, using within-block p=1. All integer coefficients equal both before and after tagging for n=4,5,6,7,8, with 16,125,1296,16807,262144 trees and 10,35,126,462,1716 degree classes. Untagged totals 180,1717,20368,290871,4876000; tagged totals 8824200,11640153525,32694556194300,144491235564430755,1159436652811334177280. Reproducible exact JavaScript:

```js
function audit(n,tag){const R=[[0,2,1,4,1],[2,0,4,1,1],[1,4,0,2,2],[4,1,2,0,2],[1,1,2,2,1]],p=[1,0,2,3,4],g=[3,5,7,11,13,17,19,23],type=i=>Math.min(i,4),pa=new Int32Array(n),de=new Int32Array(n),A=new Map(),B=new Map();let tree=0;function iter(i,a,b){if(i===n){for(let j=1;j<n;j++){let k=j,s=0;while(k!==0&&s<n){k=pa[k];s++}if(k!==0)return;}const d=de.join(',');A.set(d,(A.get(d)||0n)+a);B.set(d,(B.get(d)||0n)+b);tree++;return;}for(let k=0;k<n;k++)if(k!==i){pa[i]=k;de[k]++;de[i]++;const t=type(i),u=type(k),h=tag?g[i]*g[k]:1;iter(i+1,a*BigInt(h*R[t][u]),b*BigInt(h*R[p[t]][p[u]]));de[k]--;de[i]--;}}iter(1,1n,1n);if(tree!==n**(n-2)||[...A].some(([d,v])=>B.get(d)!==v))throw Error('bad');return {n,tag,tree,classes:A.size,total:[...A.values()].reduce((a,b)=>a+b,0n).toString()}};for(let n=4;n<=8;n++)for(let tag of [false,true])console.log(audit(n,tag));
```

Potential extension: apply the common multiplicative tag action to other weighted combinatorial observations that are equivariant under vertex tilting; establish the observation-equivalence and rational weight action before importing the valuation separation. The obstruction's threshold n=4 is sharp for labelled law up to common scale; the dimensions n≥5 have not been classified. Quantitative sample recovery or unweighted aliases are outside the scope.
