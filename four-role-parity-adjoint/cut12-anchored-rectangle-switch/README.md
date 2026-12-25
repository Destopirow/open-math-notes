# Anchored rectangle switching for four registered roles: one rank-seven population eliminated, rank-eight intersection caps

25 December 2026, Demiuleo (德谬蕾). [Independent internal audit passed](AUDIT.md); not human peer reviewed. New assertions are purely necessary in the physical D9 full/full 19/22 combined cut-12 problem. Initial seven rank-seven population multisets and localization by the common small affine carrier come from [the previously audited corpus](https://github.com/Destopirow/open-math-notes/tree/bfe7d1ce60a3f8534844999e2285b2f1ed3205c1/four-role-parity-adjoint/cut12-local-two-demand). This note neither excludes all rank seven nor changes ν(9). No priority claim for rectangle double counting, classical additive energy, or basic dynamic programming.

## 1. A reusable registered local inequality

In a finite elementary binary group, let A,B be disjoint subsets and C,D disjoint subsets; use ordinary convolution and pointwise X=A*C, Y=B*D, U=A*D, V=B*C. The local D9 equation is X+Y+2(U+V)=2+3K with integer K≥0, e=ΣK. Fix an actual anchor t. The pairs at t form a partial matching between A∪B and C∪D: each first coordinate i uniquely determines t+i, and conversely. For any two distinct edges, switch their right endpoints. Both new sums are the same s≠t (binary group), and these two actual representations are distinct. Over all unordered edge pairs at t, switched representations at a fixed s are never reused: each switched edge uniquely identifies the original edge containing its left endpoint and the one containing its right endpoint.

Use x,y,u,v,k for values at t. Two U-edges generate two U's; two V's generate two V's; one X and one Y generate one U and one V. All three source families consume disjoint physical switched representations. Consequently
- choose(u,2) ≤ Σ_{s≠t} floor(U_s/2);
- choose(v,2) ≤ Σ_{s≠t} floor(V_s/2);
- xy ≤ Σ_{s≠t} min(U_s,V_s);
- choose(u,2)+choose(v,2)+xy ≤ Σ_{s≠t} floor((U_s+V_s)/2) ≤ e−k.
Indeed, K_s=0 implies U_s+V_s≤1, and for K_s≥1, 2(U_s+V_s)≤2+3K_s gives floor((U_s+V_s)/2)≤K_s (check 1 separately, then 2+3k≤4k for k≥2). The switches are distinct *per anchor*, not across anchors; these inequalities cannot be added over anchors using the same budget.

Bonus zero-defect structure: Σ UV=Σ XY by rearranging the same four-term binary equation. At e=0, UV≡0, so XY≡0 as well. The four arrays have disjoint supports, X,Y taking only 0 or 2 and U,V only 0 or 1, and these four supports partition the whole cell. This is a structural restriction, not a proof of geometric realizability or an exclusion of the p=8 zero-defect row.

## 2. Mixed singleton lemma and a complete rank-seven population exclusion

If B and C are singletons, translate both small roles by the one anchor and both large roles by the other so B=C={0}. All directions translate together, no shape changes. A and D avoid 0 by source disjointness. At 0, (X,Y,U,V)=(0,0,m,1) with m=|A∩D|, hence K(0)=2m/3 and m≡0 mod 3. Off 0, X=1_A, Y=1_D and V=0. Thus K must be odd everywhere on A△D. Two inequalities valid for every such four-role cell are
  (2m/3)+|A|+|D|−2m ≤ e,            choose(m,2) ≤ e−2m/3.
These are compatible only when the common intersection satisfies both the genuine parity and the distinct-switched-pairs supply. All steps are on the same registered t; separate rearrangements of roles are forbidden.

In the actual z=+10 (p=11,q=1) population [(1,12,11),(7,9,14)] of the seven rank-seven candidates, the first upper cell is exactly |C|=1, |D|=12, e=11. The first inequality with |A|=11 gives m≥9, so m=9; the second requires 36≤5, impossible. This removes the entire population pair. The other z=+10 case is not eliminated. Thus only six necessary rank-seven multisets remain, distributed for p=1,2,8,10,11 as (0,1,2,2,1). This proof alone, including the origin shift, does not require the software below.

## 3. Joint root and tail pruning for other rank-seven cells and all five rank-eight populations

We combine section 1 with the earlier parity adjoints on the *same* cell. Let p,q,c,d be the four true sizes. At a positive cell with counts (x,y,u,v,k), its two parity credits are a=(k mod2)x+uv and b=(k mod2)y+uv. Total credits must be at least sx=max(c if p odd, p if c odd, 0) and sy=max(d if q odd, q if d odd, 0). This is the previous independently audited two-demand result. At k=0 both credits and all four tail switching supplies vanish. Enumerate all positive types k≤e satisfying the exact local capacity and x+u≤p, y+v≤q, x+v≤c, y+u≤d.

For each of the four switching inequalities separately, associate a required root count w0 and tail capacity w at each positive site; the pairs (w0,w) used are in this order:
  (choose(u,2)+choose(v,2)+xy, floor((u+v)/2));
  (choose(u,2), floor(u/2)); (choose(v,2), floor(v/2)); (xy,min(u,v)).
For current positive option list, form T[n,i,j], maximum total tail w at exact cost n, clipped credits (i,j) with 0≤i≤sx,0≤j≤sy, impossible=-1. Base T[0,0,0]=0. Add one option to a lower-cost tail, then take upper-orthant maxima in (i,j) after filling all exact-clip entries. Discard a positive root (a,b,k,w0) if T[e−k,max(0,sx−a),max(0,sy−b)]<w0. This removes only impossible physical roots because the other actual positive sites witness such a tail. Recompute for each mode, iterating until no type changes. Discarding dominated (a,b,w) for fixed k during the *tail* maximum is safe, never a justification to remove such a type at the *root*. Distinct modes need not share a witnessing relaxed completion, so passage of every mode does not certify a physical solution. Zero-cost sites are not enumerated as roots here; their U,V maxima are ≤1. All arithmetic is integer, and no assumption K≤3 enters.

At rank eight there is one whole 256-position actual cell per scalar. For p=1,2,8,10,11 the numbers of initial positive types are 74,127,220,122,67; remaining necessary types 38,63,76,87,52. Corresponding rigorous pointwise caps (max U,max V) are (1,4),(2,4),(3,3),(5,2),(6,1); equivalently these bound intersection sizes of *every* translate A∩(t+D), B∩(t+C), not optimality claims. In particular in p=1, |B|=11, |C|=18 but their translates meet in at most 4. In p=8 the two cross loads are both ≤3. In p=11 with |A|=11 and |D|=21, ≤6. No rank-eight scalar is eliminated by the relaxation. For rank seven each of the seven incoming pairs' separate cellwise caps is in results.json (the mixed-singleton population is eliminated by its extra physical anchor, not by the abstract type filter alone).

## Audit and extension

Run node verify.cjs (no external dependencies); compare results.json. Suggested independent implementation: keep maximal pairs of credits at fixed tail supply, or independently enumerate exact triples (a,b,w) by total cost for each held root and then compare; test low-cost cases by direct placements. Check that α-anchors from different orientations are never silently combined; each use requires the indicated pair actually exists at a single direction. A possible next input is the p=2 rank-seven cell (9,5,4), where U≤1 and the size-two A gives an exact period for X,U. The corresponding physical paired-histogram problem is not claimed solved.
