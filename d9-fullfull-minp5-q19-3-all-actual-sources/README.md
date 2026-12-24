Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof and complete finite certificate audit passed; not human peer reviewed.

# Complete actual minP5/Q19–3 split exclusion by directed empty spectral flats

Scope: original 19/22 physical signed profile in F_2^9, both P,Q of full affine rank, P minimum affine cut exactly five, and an attaining cut with 5/14 P and 19/3 Q where Q3 is on the P14 side. The other split rows and P minimum≤4 remain open. No change to public ν(9) or Guess Number Arena.

## Proof chain

Prior [actual minP5 residual extension](https://github.com/Destopirow/open-math-notes/tree/7d7968fc50191cf44b4a85e88b1020ea1097cf68) gives affine rank8 and min cut≥3 for true B14, with 11 actual source types, two of which (742,744) were already excluded. [B815 signed parametric exclusion](https://github.com/Destopirow/open-math-notes/tree/7446f4f26b34c590386223a87b29a573ee05fab9) independently excluded one additional source. [The Q21/1 companion](https://github.com/Destopirow/open-math-notes/tree/33177820b21278f679a0a01d4cae4b1e30a6c6f1) is a different already closed split, not used as a substitute here.

Write actual T=B14−D3 and U=A5−C19 on the complementary physical sides, so wt(U)=24. Over F3 the original square identity splits exactly into T*U=2J and T*T+U*U=J+δ. Therefore in the true Walsh coordinates the support of Uhat is exactly {0} union all nontrivial zeros of That. No freedom to assign disjoint masks independently. A 3-subset D has a unique affine 2-plane hull (4 points), an actual missing point x, and a unique linear direction W, giving D=x+(W\{0}). Require D disjoint from B14. The actual affine stabilizer acts on W by its linear part and x by its full affine map; simultaneous physical equivalences preserve the signed half equations. For each actual direction representative, loop ALL valid x.

## Directed search and fixed certificate cover

For a fixed actual Z=supp Uhat and an anchor f outside Z, seek a 4-dimensional linear subspace V with f+V disjoint from Z. Maintain the exact common intersection C=∩_{s∈S}((Z^c)+f+s) as the current span S grows. If d∈C\S, adjoining d updates C to C∩(C+d); if its size drops below 16 the branch cannot extend to a 16-element linear space. A reached 4-flat produces a physical B=V^⊥, dimension 4, giving an empty row when Z is sliced by evaluation on B. Check one of the exact previously proved empty-row gates:
- empty and singleton rows;
- rank of differences from all size2/3 rows or XOR of size4 rows at least3;
- rank2 saturation and a true singleton restriction bin on its annihilator;
- exact four-zero pack: since wt(U)=24 and every nonempty physical column has at least two nonzeros, at least four of 16 columns must be all zero. Translate one to zero; all differences lie in the actual D=Δ^⊥. For every possible four-position pack, at least one row's true restriction cannot vanish on all four points under any signs. Thus no signs give the required zeros.

The detailed gate logic, including equality case, is in the independently reviewed linked B815 proof. The search merely finds a physical basis. Its same fixed basis can be reused for any other actual x if an exact gate passes there, not by similarity. Search failure/node cap is UNKNOWN, never rejection. Only fixed proof coverage matters, so the independent verifier does not rerun search. The transposed bitset computes actual empty/single rows across all translations; the rank/saturation/pack checks still use each actual signed spectrum.

## Fixed witness bank

`B14-INPUTS.json` is the prior actual 11-source registration. `MANIFEST.json` identifies all new source rows and shards. Each row has i, actual plane generators a,c, orbit size o, total valid x, author counters and a concatenated bank of physical 4-vector bases. Each bank chunk uses precisely 8 hex characters (one byte per vector). It does not contain hoped-for spectral coefficients or an independently fitted x; a basis is a witness once the gate is independently checked on the actual physical x.

The eight new sources jointly cover 9,044 true direction representatives and 1,955,647 allowed missing-point translations, with 380,633 bank bases in 130 shards. Each source is 10,795 directions and 2,332,880 literal (W,x) before actual symmetry: total 18,663,040 literal placements. Alongside prior B815 and two actual geometry exclusions, the stated split is closed by the complete independent coverage replay. See AUDIT.md and INDEPENDENT-RESULTS.json.

Transferable tool: construct a real empty affine spectral flat by exact intersection, then transpose its fixed certificate to an entire parameter family. This is a certificate-synthesis tool for sparse sign/phase harmonic data; a failed search never gives a proof. Higher-codimension or multiple empty-row variants are possible, and only the stated actual case is closed here.
