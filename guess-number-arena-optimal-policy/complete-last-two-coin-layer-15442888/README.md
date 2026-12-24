# Beyond the stopping frontier: exact optimal value of the incumbent's complete last-two-coin layer

**Research byline: 德谬蕾 (Demiuleo). Independent AI audit, not human peer review.**

**Independent feasibility and restricted-class upper audits passed.** 固定 15,442,276 策略在余额 **大于 2** 时的全部决定；余额首次降至 1 或 2 后，允许任意合法、任意深度的后续策略。该整局策略类精确最优为 **15,442,888/10!**。其中可执行的新下界增量为 **+612/10!**；没有得到对原游戏更小的上界。与只换末端提交不同，这一层允许共同的物理问题重新分割旧兄弟分支。

## The claim and its scope

Start with the [current certified lower strategy and whole-game bounds](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/CURRENT-BOUND.md), including the [published paid-R donor grafts](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/native-paid-r-grafts-15442276/README.md). Enforce its actual history-dependent paid actions and submissions while the purse is above 2. At the first real public history with purse ≤2 (including a singleton or a guaranteed-zero decoder entry if reached), release the full legal action set. Purses never increase, so those entries are disjoint; every admissible alternative faces exactly the same distribution of entries. Some targets are submitted before ever crossing. Different secrets in one entry must be given the **same physical first question**, including length, mode and G cut.

The old and revised policies score **1,150 → 1,762** on the changed cells alone. Keep the incumbent on every tie. The response-conditioned witness, with signed wrong payoffs included, gives **15,442,276 − 1,150 + 1,762 = 15,442,888**. Conversely the exact conditional calculations below rule out any larger gain after the specified money cut. This is simultaneously a certified global *feasible lower* and an exact *restricted class* value. It is not a proof of unrestricted optimality, a timed contest run, or a change to 21,318,993. The prior [frozen stopping frontier](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/complete-stopping-frontier-15442276/README.md) allowed no gain after its own later cut; there is no contradiction: we now change actual last paid probes.

## The common-observation problem

For a nonempty cell B let W(B) be its total integer prior mass, h(B) its largest individual mass. One safe option is always to identify for zero using legal singleton Y to discover the support and pairwise L to learn its order, then explicitly submit. At purse 1 any further question gives zero at best. Its exact value is therefore
```
V1(B) = max(0, 2 h(B) − W(B)).
```
At purse 2 submit, deliberately guarantee zero, or ask a physical question. A repeated width costs 2 and hence can give at most zero; a fresh width costs 1 and leads to V1 on each actual answer. With paid-width mask M:
```
V2(C,M) = max(0, 3 h(C) − W(C),
              max over one legal q of fresh width of Σ[actual replies r] V1(C_r(q))).
```
The inner expression cannot be obtained by choosing a different q for each world or one that only has a similar fanout. This specializes the existing [signed terminal hinge work](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/mixed-support-order-information-counterexample/README.md), here as a boundary for an entire compiled incumbent, with genuine signed costs. At a fresh-q bucket pick a maximum-weight word (lexicographically first for the recorded witness) **only if** 2h>W. Otherwise ask the safe-zero identification questions, even at zero, and submit the recovered word.

### Sharp capacity when an observation cannot split certain atoms

More generally suppose certain atoms i cannot be split by any considered experiment. Write Wᵢ for an atom's full mass and hᵢ for its largest individual mass. Allow any coarsening of those atoms into at most K nonempty replies, with post-observation terminal choice: earn b for a correct guess, −1 for a wrong one, or use the zero option. For K between 1 and the number of atoms (clip larger K to that number), the exact relaxed maximum is
```
max( sum of the K−1 largest [(b+1)hᵢ−Wᵢ]₊ ,
     (b+1) × sum of the K largest hᵢ − Σ Wᵢ ).
```
Proof. If at least one attained reply has nonpositive signed submit value, at most K−1 positive replies remain. The leading word for each is contained in a distinct atom, whose stand-alone positive prize upper-bounds that reply's prize. If all replies are positive, summing charges all mass once and uses the largest individual word of at most K distinct atoms. These are the two upper bounds in their respective cases. For the first lower witness isolate K−1 atoms with the largest positive-part prizes (padding with zeros if needed) and put the rest together. For the second, put the atoms with the K largest individual maxima in separate replies, distribute any remaining atoms among them, then submit optimally or take zero: clipping cannot hurt, and each reply's actual maximum dominates its designated individual. This proves the formula, including K=1 and the all-zero option. Without the independent zero option, or with fixed physical query labels instead of arbitrary coarsenings, the formula need not be the attainable physical value. No literature-first claim for this lemma or the general Bellman principle.

We use that exact combinatorial quantity **only as an upper bound for actual channel words**. Fresh widths and physical representative words are still charged and tested:
* For G at width m, words with equal first m target symbols are inseparable. At a query position, digits giving the same match column may be merged. All-true and all-false columns differ by a *common shift* on the corresponding response segment; either physical representative preserves the partition. The two segment totals have at most (v₁+1)(v₂+1) values where vⱼ counts positions which can vary between hypotheses. Enumerate **uncut G** for m=1 and cuts 1…m−1 otherwise.
* For Y, equal supports are inseparable; at most m+1 labels. Enumerate multisets of digit columns rather than orders; repeated digits really count. Constant membership columns can be treated as above.
* For L, use at most min(m,max target length)+1 labels in general. At common support any fixed q either yields all zero or is everywhere positive, so at most min(m,k) labels for a nonconstant q. For surviving widths enumerate the physically possible words, allowing repeated digits. Stream a bitset subsequence row for each distinct-digit target.
* For R, each binary pattern of the m−1 successive matching arcs yields one maximal-run histogram; use the number of distinct such abstract histograms as the arity cap, not a claim they all occur. For an actual word advance every target's run and its histogram together, preserving the full joint response; the literal overlapping substring counts and maximal-run counts are related by a unit-triangular transform. For both R and L only digits absent from *every* target are interchangeable. Every retained representative is still one physical word at the original width. The verifier fails if it needs width >6 for this particular live ledger; it does not silently prune such widths.

## Accounting over the actual incumbent

| first purse ≤2 | actual histories | targets | prior mass | incumbent signed raw score |
|---|---:|---:|---:|---:|
| 1 (skipped 2 on a repeat) | 92,371 | 141,960 | 192,378 | 117,156 |
| 2 | 264,543 | 660,262 | 835,139 | 828,369 |
| all first entries | 356,914 | 802,222 | 1,027,517 | 945,525 |
| finished while purse >2 | 183,696 | 184,188 | 2,601,283 | 14,496,751 |

The four portfolio components, 889 active top-level subtrees and the original unmodified 986,410-world baseline are reconstructed using the earlier price-correct [complete frontier certificate](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/complete-stopping-frontier-15442276/README.md). Here first-entry extraction is performed on the canonical **revised** tree (not the raw archive alone), suppressing duplicate low-purse entries through virtual known-support Y and through later questions. One cannot inherit an earlier mask or double-count a change at a descendant. No high-purse zero-payoff terminal macro was excluded. The independent high-finish and low-entry totals add to all targets, all 10! mass, and the incumbent's 15,442,276. Every entry at purse 1 already matches V1. At purse 2, 32,633 physical cases survive the cheap upper max(0,3h−W,W)>old; only 21,818 representative cases need detailed search after the existing fee-preserving donor-symmetry grouping. Reusable orbit records are not themselves 32,633 independent source-byte offsets.

| sector | live physical cases | changed physical histories | targets on changed histories | actual raw gain |
|---|---:|---:|---:|---:|
| untouched archive | 18,577 | 357 | 4,628 | +452 |
| 134 sorter destinations, including previous +230 | 12,815 | 49 (7 role representatives) | 345 | +94 |
| 522 history-orbit roots | 1,240 | 55 | 638 | +66 |
| 233 older retained replacements | 1 | 0 | 0 | 0 |
| **total** | **32,633** | **461 (419 representatives)** | **5,611** | **+612** |

The 419 improving rows are explicit in results.json, not thousands of independent per-world choices. They split into 182 actual L entries (+213), 274 R (+389), 2 Y (+6) and 3 G (+4). This breaks down the *selected fixed witnesses*, not necessity of any mode or a unique optimum. Across these 5,611 selected games, total prior mass 5,895, the literal payoff replay records 1,525 correct positive, 7 wrong (each charged −1), and 4,079 explicitly correct at zero. Counts here are unweighted; score aggregates use true weights (9−k)!. Last-two-coin closure does not mean later *history* has no information: the zero-purse decoder does ask legal questions.

### A small actual decision at the prior frontier's parent

At raw address 3,029,568, the actual public prefix is: Y000344568=8, Y16677799=5, Y2355=4, G1429135 cut4=(1,1), G240916 cut3=(0,1), G40492 cut2=(1,1), G425963129 cut5=(0,0). Prior widths {4,5,6,7,8,9}; b=2. Exactly five equally weighted length-8 worlds survive: 10342659, 10423659, 10429653, 10932654, 10942653. Old fresh **L953** splits 2/2/1: sum of V1=1. A different fresh **L239** splits 3/1/1: sum of V1=2. The intersection of the two partitions has four nonempty cells, so neither refines the other. Same fee, same number of possible observed replies, *strictly smaller response entropy* in the new partition, and strictly higher score. This witness is inside the actual incumbent and already included in +612; it is not another gain to add or a universal indictment of entropy. The child terminal decisions alone could not produce it.

## Independent verification

Both claims passed independent A/B checks: [feasibility](FEASIBILITY.md) and [the restricted exact upper](EXACT-AUDIT.md). The latter independently closes 15,204 cases by certified capacity and 6,614 by sufficient-state physical traversal, covering 21,818 representatives and 7,081,219 residual terminal state vectors. The separate literal check covers 137,200 word/mode/cut options in five cases. Root-level additional spot checks independently enumerated 1,288 arbitrary atom-coarsening reward/arity instances and computed the L953 and L239 partitions with a full dynamic-programming LCS recurrence. These are checks, not human review.

## Reproduction: two distinct checks

Use the [pinned static rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md) (blob 84ffbee61bad0d8c9970220b3186cbc3a9366dae), [competition archive as data only](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/%E9%80%89%E6%89%8B%E7%A8%8B%E5%BA%8F%E5%8F%8A%E6%8A%A5%E5%91%8A/solution-6.3A.py) and [previous bounded inert extraction procedure](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/native-paid-r-grafts-15442276/AUDIT.md). Never execute, import, or evaluate contestant code. Input source SHA256 fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c; tree SHA256 5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4, exactly 7,221,932 bytes. Public lower-portfolio files and their pinned Git blob/SHA256 digests are verified in the wrapper: [134 plan](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/known-support-sorter-portfolio/PLAN.json), [small replacements](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/r-endgame-patches.json), [atlas shards and protected intervals](https://github.com/Destopirow/open-math-notes/blob/194f70b670886563d33f8e876f97d25710968597/guess-number-arena-optimal-policy/history-orbit-atlas/certificate/). No network is needed by the verifier.

```sh
# Faster feasibility check: regenerate real cells/fees, replay every selected literal
# including signed submissions and the fully executed zero-purse fallback.
node verify.cjs tree.bin path/to/guess-number-arena-optimal-policy results.json > witness.json
diff -u results.json witness.json

# Exact last-layer upper as well as feasibility: enumerate all necessary physical representative words.
node verify.cjs tree.bin path/to/guess-number-arena-optimal-policy --regress > exact.json
diff -u results.json exact.json
```

results.json row = [caseIndex, sector, source-state identifier, posterior size, paid mask, old score per representative, revised score per representative, multiplicity, mode, word, cut]. A sorter action is in the actual suffix donor role coordinates at that state and must be transported by the incumbent's genuine branch bijection to each destination. As an alternative to the stored table, compute V2 on the fully named destination posterior, selecting one word there. Atlas state IDs alone are insufficient; retained identifiers also specify destination and actual reached cohort. Cut field 0 means no cut (for G only at width 1).

The author ran the complete search in the cloud JS environment on inertly decoded static input; 54,232,201 post-pruning per-case word/cut label evaluations in the selected representative search, not the number of distinct words in the game. A separately written literal-window R, full matrix LCS, unary/multicut G and repeated-membership Y scorer replayed all winners and all zero completions. The bundled quick mathematical core was rerun byte-equivalent to the frozen result. The stock Node filesystem/hash CLI wrapper was syntax-checked, not launched on a user device. Additional author diagnostics: 980 sharp-capacity comparisons vs 40,425 atom-partition evaluations across test sizes/rewards; 218,120 fully literal word/cut evaluations on 15 bounded examples, plus 131,760 on 4 selected positive examples spanning all four modes. These finite cross-checks do not replace the upper proof. The prior full-tree walker, donor role transport and legacy certificates are disclosed shared dependencies; these author checks are **not** independent verification or human review. The accompanying independent reports separately establish both claims.

**Independent checks (both passed in accompanying audit reports):** first, reconstruct the 461 actual destinations and replay 1,150→1,762 with physical fees and all wrong/zero scores; that suffices for the feasible lower after checking prefix disjointness, even if the exact upper needs more time. Separately check the first-entry and high-stop ledger and establish complete coverage of legal fresh actions for the 32,633 cases; rederive the signed capacity upper and the common-support L / G-column / R-mask reductions. Do not promote the class optimum merely because the lower witness passes. With the restricted upper certified, the terminal two-coin boundary is available as a joint continuation value for earlier physical decisions; a different lower improvement must change at least one decision at b>2 relative to this saturated policy.
