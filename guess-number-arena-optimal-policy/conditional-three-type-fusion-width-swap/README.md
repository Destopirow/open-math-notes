# Type-conditioned omission and label-dependent width padding: actual three-type L fusion (independently verified)

This is a genuinely different physical root and a conditional decoder that exploits the native own-length exclusion without gifting hidden length. It combines three count classes, a middle-type membership bit and a high-type order bit. It also demonstrates exact *label-dependent* padding and width-swap transport. No unrestricted bound changed.

## 1. Actual conditional three-type decoder

Physical root **Y045678899=4** width9 b9, B={0,4,5,6,7}, markers D={8,9}, outside C={1,2,3}. Thus m=|B∩S| and t=|D∩S| obey m+2t=4, t=0,1,2. Ask actual **Y123=p** width3 fresh, b8. Then target length k=p+m+t=p+4−t. Do not presume t known. In hypothetical high type t0, k_h=p+4∈{4,5,6,7} lies in B, so forbidden from this type's target. For this actual common p history, form A=B\{k_h} of four names and query its mountain word q=A increasing then last three in reverse, width7 fresh→b7. This is permitted irrespective of hidden type:
- t2 (m0): L=0.
- t1 (m2): at most one B name omitted, so actual A count1 or2. Mountain q contains both orders of every two names; L exactly1 or2. Hence L=1 **iff k_h actually present** in this middle type. This is an additional true membership bit, not a hidden target length revelation.
- t0 (m4): A is exactly four present B names, mountain min3, reply3 or4; support-neutral 2:1 order split by prior mountain theorem.
Thus a single real q, indexed by already observed p only, distinguishes three support/length classes and additionally reads either middle membership or high order. Conditional omission of the high type's forbidden name is valid despite that name being possibly present in middle; the middle count remains positive and ≤2. Width7 instead of uniform five-name mountain width9 (which would repeat root width9, cost2), and same fresh fee as count Y888999 width6. This generalizes the prior binary parity ladder to three-way conditional type inference.

Actual all-native root Y...=4: 21734 worlds, raw410400. All true p=0..3. Exact L-label/length/support class counts in AUTHOR-REPLAY-RESULTS.json; no external hidden observation. Conditioned on p and t, k now genuinely determined, so own digit k is actually known absent and can safely be used as padding subsequently.

## 2. Exact label-dependent Y padding and same-width refinement

A general exact criterion: on any true posterior, append Y-word v to a real Y-word u. Their partitions are identical **iff** additional count Y(v) is constant within each realized Y(u)=y fibre (a function g(y)) and y+g(y) is injective on realized y. Necessity follows from equality of partitions: within each old cell new label constant, and distinct old cells stay distinct. Sufficiency immediate; both true labels mutually decodable. This extends constant/affine padding to arbitrary proved label-dependent shifts; no extra observation needed. Different resulting width still must be priced and future mask recomputed.

Here baseline Y888999=3t length6 can be lifted to fresh width7 while retaining its exact three-type partition, not merely equal fee. If p=0, append digit1 (actual Y123=0 ⇒ absent). If p>0, append k_mid=p+3∈{4,5,6}; its presence is fixed **by the three-type label**:
- t0: B four names excluding k_h=p+4, so k_mid is present;
- t1: true k=k_mid ⇒ forbidden;
- t2: B empty.
Thus padded baseline Y888999[k_mid] has labels1,3,6 (for t0,1,2) when p>0, and0,3,6 when p0. Exact injective map, not a uniform constant. The physical L q width7 strictly refines this same-width Y count in all actual histories. Any legal padded-Y continuation can be emulated at identical balance and paid width set by coarsening L labels. The new L measurement itself allows pointwise baseline emulation; recomputed mixed policies below need not be pointwise better.

## 3. Physical width swap construction for previously generated width6 baseline

The actual baseline constructor originally used width6 for type count. It has paid{3,6,9} after prefix, versus mixed/padded baseline paid{3,7,9}; both b7. To compare with an actual same-width baseline without rerunning optimization, transport its frozen tree by swapping width names6↔7. General lemma (known palette-conjugacy idea): if physical action representatives can be transformed to swapped widths with exactly same observable labels, and initial paid mask mapped, then every actual subsequent path has identical fee and balance, by induction on actual width equality and mask update. Here use restricted effective query words length≤6 in constructor, including exact base e metadata at each question; all actual target lengths k known from p,type. When changing physical width6/7, pad effective Y or G suffix with true absent digit k (G cut unchanged; q effective cut originally legal), L by adjacent copy of first letter, R by trailing copy of last (inactive self-loop); these preserve literal replies on distinct targets. Other widths unchanged. This is a real pointwise transfer for this restricted menu only; cannot charge arbitrary width7 action as width6 (especially G reading seventh slot). Constructor physical effective length capped6, no silent shrink of longer queries. Old label-dependent padded Y baseline now genuinely same width as L, with transported tail. All native replay verifies **pointwise equality of width6 baseline and padded width7 baseline on every one of 986410 worlds**, not just aggregate score.

After actual conditioning on p and type, each baseline true support tree generated from true support masks (actual Y coefficients, no hidden support moves). Order heuristic as previous full-arm constructor: actual G/L/R partitions, exact signed stopping, beam search with all real fees, restricted effective words≤6. Mixed label further restricts support in t1 or order in t0; use same algorithm on true refined cell and compare with actual transported baseline subtree restricted to that cell. Choose better true signed replay. No claim of optimality over all actions.

## 4. Full actual root policies and literal replay

All p=0..3 strata complete, with legal zero fallback on unrepresented leaves. Both alternative baseline policies and mixed policy replayed over full 986410 native target words with true q labels, fees, and explicit S legality; own forbidden k and factorial raw prior. All nonzero restricted to actual Y045678899=4, outside root zero. Full result:
- physical width6 baseline: **737812**, 9023 positive,207 wrong,977180 zero.
- padded width7 baseline: **737812**, exactly same every target's score, same counts.
- conditional L width7 mixed: **938714**, 11523 positive,174 wrong,974713 zero.
Gain **200902**, legitimate same-fee and same-mask initial refinement, all wrong penalties included (33 fewer wrong terminal targets in chosen mixed tree).
Per p signed scores baseline→mixed: p0 310680→372360, p1 248280→320616, p2 134472→186996, p3 44380→58742. Per true class, raw count, actual L label and exact signed result in AUTHOR-REPLAY-RESULTS.json. This is a genuinely different actual root and cannot be added to prior Y0145633 three-arm policy. Full-game score weak, other root replies zero; no unrestricted improvement. High type long k7 still extremely weak (p3,t0 172→494) and no gift or claim of further large gain. Main practical gain is middle-type support bit and actual high type order bit using one conditional L.

## 5. Durable certificates and reproducibility

All files are in this directory:
SOLVER.js self-contained native generation and actual frozen branch construction for each input.p; P{0..3}-MANIFEST.json lists exact several txt chunk paths. Concatenate per manifest then JSON parse {p,Lq,N,rows,stats,base,mixed}. P0 one, P1 two, P2 eight, P3 eight chunks, persisted before next.
Each base key t corresponds marker count and physical Y888999 label3t; each mixed key l is actual mountain reply. Build root Y045678899, child4 Y123, child p then:
(i) baseline q Y888999, child3t=base[t];
(ii) padded baseline q Y888999+pad where pad=1 if p0 else p+3, child3t+1 if p>0 and t0 else3t, subtree swap(base[t], k=p+4−t) by §3, using metadata q.e effective word; preserve child labels. A representative swap implementation is in SOLVER.js, function swap(t,k).
(iii) mixed q is R.Lq for that p; child real l=R.mixed[l].
Empty or omitted branches legal zero recovery; no hidden parts or uncounted penalty. No need to rerun heuristic to audit. AUTHOR-REPLAY.js takes input {trees:[baseline6,paddedBaseline7,mixed]}, tests all three on literal native generator and validates per-world identical baseline scores, exact coarsening and padding label, emits AUTHOR-REPLAY-RESULTS.json. The author run checked all 986410 pointwise; independent B should use different literal labels/generator and can explicitly exercise legal zero recovery as earlier. A should verify conditional unknown-type exclusion and label-dependent padding iff; precise width swap restrictions; not generic arbitrary width transport. All file data attached to fixed policy shards, no contestant/evaluator code. Canonical unchanged.


Independent audit passed; see [AUDIT.md](AUDIT.md), [INDEPENDENT-REPLAY.js](INDEPENDENT-REPLAY.js), [independent results](INDEPENDENT-RESULTS.json). Canonical full-game bound remains [15442046,21318993]/10!.
