from pathlib import Path
import json
P=Path(__file__).resolve().parent;R=P/'records';s=json.loads((R/'summary.json').read_bytes());g=s['gains'];v=s['reserved'];t=s['taxRestricted'];a=s['globalBracket'];f=s['fixed'];n=s['remaining'];ed=s['edits'];cs=s['exact4']
md=lambda n,k:(P/n).write_text(k)
md('README.md',f'''# R26 · Two actual seven-coin opening decisions

Private reproducible candidate based on frozen R25. This is a result about the static Guess Number Arena, **not** a claim of a globally optimal strategy, a live submission or a replacement of public bookkeeping before independent review.

* **129 names, mass 144, M832.** Holding historical G8460030/cut6 has exact value **408 + X**, where X is unrestricted play on the actual 39-name M960 six-coin cell. Only X∈[134,142] is known, hence old root ∈[542,550]. R2654034 is worth **exactly 562 once fixed**, all 129 names correct. It exceeds even ideal repair of the historical question by at least 12, and beats the actually installed R25 score 534 by 28. Digit transposition 1↔2 transports this certificate to R1654034, a genuinely different named partition of identical value. No global seven-coin upper here.
* **133 names, mass 138, M800.** Historical G0261503/cut5 and a different width-seven G0861540/cut3 each have fixed-root optimum **583**. The physical six-digit G026154/cut2, which saves the length-seven first-use discount for later, demonstrably earns **{v}** (133 correct) against installed 581. Hold this very same six-digit first fixed, keep remaining funds at six but charge even the *first* later length-seven query the repeated-width tariff: optimum is ≤**{t}**, versus ≥{v} in the real stock. The discount is worth at least **{v-t}** here. Not a claim that every seven-digit first is ≤583, nor that {v} is the unrestricted optimum.
* **Other real cells.** On unchanged seven-coin parents the separately replayed six-coin sibling rewrites contribute +{g[1]}. They are distinct genuine reply sets; equal cardinality alone never identifies a state. R24 and R25 edits covered by an earlier rewrite are removed first. Seeding the 243/276-name ancestors below what was already installed earns nothing.
* **Direct four-coin shell.** Full native atlas and feasible-policy sweep of 31 classes / 36 physical occurrences (17 remaining 36-name entries plus all 19 entries of size 37; inherited total gap 860). Newly certified class IDs: {', '.join('J'+str(x) for x in cs)}. Direct four-coin reachable +{g[2]}, conditional upper −{s['fixedUpperDrop']}. Separately certified coarse ceilings remove {s['coarseUpperExtra']} of that upper without marking the affected classes closed. A finite donor-bank lower is not a closure. J9196 now attains 43 instead of 38 in **six** concrete occurrences: +30, not +5. J5284 exposed an out-of-range bug in an old independent checker: its nonuniform weight scan omitted named bit 36. The corrected program and another uint64 verifier recover the real cheap 100, not the invalid 98; full four-coin value 118.
* **Joint ledger.** True seven +{g[0]}, separate six +{g[1]}, four +{g[2]} → **[{a[0]:,}, {a[1]:,}]/10!**, against R25 [15,464,681,21,318,993]/10!. Conditional fixed four cut **[{f[0]:,}, {f[1]:,}]**, remaining {n[0]} histories / {n[1]} classes / gap {n[2]:,}. One prefix trie ({s['nodes']} nodes) checks all 986,410 names, mass 3,628,800, with {s['covered']:,} names in the measured cuts. The global upper is unchanged.

[Methods and ranges](METHOD.md) · [Cases and negatives](CASES.md) · [Reproducibility](REPRODUCE.md) · [Independent handoff](INDEPENDENT-HANDOFF.md) · [Prior sources](PRIOR.md) · [Next experiment](NEXT.md) · [中文摘要](ZH.md) · [Joint machine ledger](union26.json).
''')
md('CASES.md',f'''# Full ranges, diagnostics and negative results

On the 129-name red opener's ten real reply cells, conditional optima in literal tuple order are 112,92,20,116,83,10,15,79,20,15 (sum 562). On the old green cells they are X,79,83,43,111,46,46 (X+408). On both tested 133-name seven-digit openers **every** reply is closed; neither can exceed 583. For the shorter opener the nine witnessed values and actual next words are in records/reserveF-133.json. Double-charging its length-seven first use gives a coarse upper 561 and refined upper {t}; neither is claimed attained. State counts, unclipped raw ranges and integer ceilings are in the attached catalogues.

The seven scouts cover all legal spellings at widths one–three and selected longer words. The separately complete fresh green inventory spans 136,328,440 literal presentations across the four hosts; it is only one mode. For 129 every fresh green has at most eight outcomes; the selected red has ten. Rank alone does not prove red optimality. The local symmetry and column-translation reductions differ: two reds need not induce the same named partition to have the same value.

Installed predecessors for 129/133/243/276 were 534/581/866/1026. No whole-ancestor improvement on 243 or 276 is inferred from a partial child search. Empty output or no WINDOW-END from a large sibling means interrupted/incomplete, never a proof of impossibility.

| Actual edit | Native ID / size | Predecessor | New | Gain |
|---|---:|---:|---:|---:|
'''+''.join(f'| {k} | {j} | {o} | {w} | +{w-o} |\n' for k,j,o,w,ff in ed)+'''
The complete native atlas retains actual digits and action history for every entry. Quick and broad donor probes are finite feasible attempts; a search below the incumbent is never installed. Multiple occurrences are accounted distinctly:

| Class | Occurrences | Old sum | New sum | Old upper sum | Status |
|---|---:|---:|---:|---:|---|
'''+''.join(f"| J{j} | {row[0]} | {row[1]} | {row[2]} | {row[3]} | {'closed' if int(j) in cs else 'feasible lower only; upper retained'} |\n"for j,row in sorted(s['by4'].items(),key=lambda t:int(t[0])))+'''
Separately, records/coarse-four-uppers.json prices zero-gate literal fresh ceilings against the authenticated R19 separate paid/fresh bounds and, where available, the exact paid first. Only the improvement over any already-closed bound is deducted; upper-only changes do not replace an incumbent strategy or discharge a class. All 36 original sites are also independently routed by atlas-joint.py.

See records/four-survey.json for all 36 outcomes including unchanged or inferior finite candidates; records/front37-original-mismatch.txt preserves the old false bound as a regression, not as evidence. On completed sites the corrected independent fresh/fee upper and literal full-width histograms have receipts. The second independent DP in firm-front.cpp is based on uint64 target masks, full-weight subset sums and direct symmetric-difference fee transfers, not on a fixed panel count.
''')
md('ZH.md',f'''# R26 私冻接力摘要

129 名七币：新红问 R2654034 固定后严格为 562，旧绿问无论如何续打严格等于「408 + 尚未闭合的 39 名儿子」，故只在 542–550。历史实际装的是 534；只增记 28。交换原生数字 1、2 得到另一种不同的真实分割 R1654034，值也为 562。

133 名：已核的两个七位开局都恰为 583；六位 G026154/c2 实得 {v}，保留七位首次折扣。保持这个开局和余额不变，仅将以后七位第一次也按二币计价，即使重新优化全部续策也至多 {t}，所以该折扣至少值 {v-t}。这不是所有七位开局的上界，也没有宣称七币全局最优。

真七币增 {g[0]}、不被覆盖的六币兄弟增 {g[1]}、直接四币增 {g[2]}。联合扫描全部 986410 个原名，候选分子 [{a[0]},{a[1]}]（分母 10!）；固定四币 [{f[0]},{f[1]}]。36/37 名的所有 36 个真正入口都有物理前缀及可行实验，没有证据的未闭项保留旧上界；另有严格的分类型粗上界，但不冒充闭项。旧独立核验器第 37 位权重被四段九位表漏掉的问题有最小反例、修复和第三路核对。复核前不改公开索引。
''')
md('NEXT.md',f'''# Next genuine experiment

1. Can any seven-coin opener on 129 names, M832 beat 562? The two red conjugates have known fixed-root optima. A first-stage rank screen alone cannot answer. The 39-name state remains [134,142]; closing it changes the historical green benchmark by precisely the same amount, without endangering the separation.
2. The real 133-name six-digit opener has value ≥{v}, not proven equal. Test fresh alternatives on its actual reply cells, including continued access to the saved width. The corresponding taxed upper {t} is a ceiling on a *different* stock. Try certifying all old-width openers only if their individually distinct partitions and true subsequent stock are fully represented.
3. records/next-eight.json is full-population routing of four actual eight-coin ancestors: '''+', '.join(f"{x['n']} names / mass {x['W']}"for x in s['next8'])+'''. Their historical next action and every named answer cell are included. Recompute the complete installed lower on each original branch before proposing an eight-coin gain; the parent can subsume multiple previously installed edits.
4. Continue unresolved 36/37 entries from four-survey.json. Preserve the 37th-bit regression test for all nonuniform shells. J5284's feasible cheap 100 cannot be checked with four nine-bit slices. Retain incomplete fields and lower-only results distinctly.
''')
