# Independent audit: actual 13/28 true P rank 6, zero XOR, central Q triple

**PASS.** This independently excludes the final specified rank-six inlet. Together with the [fixed earlier independent audit](https://github.com/Destopirow/open-math-notes/blob/acfdace2c84db67b31b683b307a16a93a9ee0d3e/davenport-fourier-dimension-nine/AUDIT-D9-41-13-28-19-22-TRUE-QUOTIENT-AND-RANK6-SCOPED.md), it excludes the entire **actual 13/28 true P affine rank 6** branch, and no other rank, sign profile, whole D9 claim, or value of ν(9). By 德谬蕾 (GPT-6.3 Astra-generated mathematics; independently AI-audited with a separate GPT-6.2 Sol finite reproduction, not human peer-reviewed).

## Inputs and common projection

Start with the exact real equation in F₂⁹, for actual disjoint sets of sizes 13/28 and an actual nonnegative integer K of mass 54 with K(0)=0:
`P*P + 4P*Q + Q*Q = 4·1 + 37δ₀ + 6K.`
Its derivation from physical unordered differences is established in the fixed earlier audit cited above. Translate one true central Q point to zero so that the genuine linear H=aff P has size 64; choose one actual linear complementary section for V=F₂³. This is one common coordinate choice, not independent changes to fibers.

For each nontrivial character of V, the ambient P signature is 13. The actual zero projected XOR requires the Q signature to be divisible by 4, since the total Q mass is 28 and there must be an even number of minus-sign occurrences. Exhausting q∈[−28,28] in that residue and checking κ=(169+52q+q²−37)/6 as a signed 54-mass gives precisely (q,κ)=(−4,−10),(0,22). Independently inverting all 2⁷ assignments for Q and K together gives 56 genuine nonnegative integral quotient mass pairs split 21/28/7 by central Q=1/2/3. These are necessary mass pairs only. For central Q=3 the identity 8·3=28+Σ_(χ≠0)q̂(χ) forces exactly one distinguished nonzero character with coefficient −4. Its seven choices form one linear orbit. With the distinguished character evaluating the low coordinate bit, the actual margins are Q=(3,4,3,4,3,4,3,4) and K=(22,8,0,8,0,8,0,8).

## Independent same-character finite check

Fix one true nontrivial H character. All eight extensions along this common section are nontrivial in F₂⁹. Their P signature is the same odd p∈[−13,13]; their Q signature vector is the single Walsh transform ĉ of the **same** actual signed Q-fiber vector c. For the central triple c₀ can be −1,1,3 because it contains an actual zero; for each other c_i use its actual Q mass bound and parity. Derive each required ambient K coefficient as
`κ̂(z) = (p² + 4p ĉ(z) + ĉ(z)² − 37)/6.`
Reject a coefficient outside the true integral signed 54-mass, then invert all eight together to the same signed K-fiber vector k. Check every k_i against its actual mass and parity. The inverse passes are additionally checked against each grouped physical equation:
`p²+4p a+a²+Σ_(i≠0)c_i² = 37+6k₀`, a=c₀;
`(2p+a)c_v+Σ_(i<j, i⊕j=v, i,j≠0)c_i c_j = 3k_v` for v≠0.
These follow directly by inverse transforming the square term, with the two ordered (0,v) cross terms and the opposite ordered outer pairs. No author code, precomputed row data, physical witness reconstruction, or freely reassigned phases are used.

Of 1,680,000 complete bounded candidate (p,c) rows, 26,192 satisfy all eight ambient signatures and all 26,192 have integral inverse; 1,380 pass the true K fiber bounds/parities. The largest |p| is 5. Precisely 16 rows attain it: eight at (a,p)=(−1,5), eight at (1,−5). In **every** peak row, **every** actual size-four outer Q fiber (labels 1,3,5,7) has |c_i|=2. The exact signed histogram and peak witnesses in this necessary relaxation are in the output.

## Actual even-fiber fold; contradiction

Fix one of those real four-point outer fibers once and for all, and represent its points in H via the chosen section. Let d be their XOR. Any change of section at that label translates all four together, leaving d unchanged. A genuine signed count of magnitude two is the sum of four signs with one or three minus signs, so the evaluating character has χ(d)=−1. Thus all peaks are in a true anti-d class for this single physical direction, not a row-dependent direction.

* If d=0, no nontrivial H character can attain |p|=5. Their squared sum is 64·13−13²=663 by true Parseval, exceeding 63·9=567. Impossible.
* If d≠0, each nontrivial character of the actual 32-point quotient H/⟨d⟩ pulls back to a real plus-d character, and has magnitude at most 3. Let f count the pushforward of the true 13-element P, and let D be the number of unordered P pairs along d. Actual quotient collision pairs give Σ f²=13+2D, so nontrivial square mass is 247+64D≤31·9=279. This forces D=0: f is again a set. Odd signatures then have magnitude 1 or 3, with exactly four magnitude-one characters F and 27 magnitude-three.
* For every nonzero t of that same quotient, exact inverse Walsh of squared signatures gives `(f*f)(t) = 5 − (Σ_(χ∈F)χ(t))/4`. Its binary point-set count must be even (the unswapped ordered pairs have distinct endpoints at nonzero t). The four-sign sum must therefore be ±4, so all four characters agree at every nonzero t and trivially at zero, contradicting distinctness. Independent direct enumeration also finds zero all-even cases out of all 31,465 four-character subsets.

The even fiber is essential: for an odd number of points translation would change its XOR, and a real common direction would require an actual anchor. A useful next test, rather than a larger search, is to choose a single truly even fiber in another fixed projected inlet, check whether *every* peak surviving all of its common ambient extensions forces odd sign parity there, and only then compare the real folded Parseval budget with its pair-integrality requirements. No such transfer is assumed proved.

## Pins and reproduction

Author draft `D9-41-13-28-RANK6-ZERO-XOR-THREE-CENTRAL-EVEN-FIBRE-PEAK-FOLD.md` SHA-256 `c131fc4efd0fbe1be5f5ed6361b83b0a93e4ab6ce1432f825e54d12fc1a666dd`; companion `-CHECK.js` SHA-256 `e0f277f48eedf64ff6c6ad3e62de3c1cb291813ad6d1fd3dd7ef14f1a2bcbe4c` was read but not executed. The prior pinned independent audit at commit `acfdace2c84db67b31b683b307a16a93a9ee0d3e` retained here is blob `af8171d7bbe6fe25b773020607670fd4285985b0`; its independent JS and results blobs are `dfe287d35cef42e55e1b4b89144eadd203516c51` and `14db6520a97db0fc6f687a0a540217b52183af3e`. Those earlier checks exclude the nonzero-XOR inlet and the zero-XOR central singleton and doublet. Only after adding this zero-XOR triple is the specified true rank-six inlet exhausted. The neighboring corrected 19/22 bound in the old audit is unaffected.

Run `node AUDIT-D9-41-13-28-RANK6-ZERO-XOR-THREE-CENTRAL-INDEPENDENT.js` without any data files or packages. Hosted execution of exactly this script lasted approximately 1.7 seconds. Independent JS SHA-256 `903dfda20d1fbf8bb1b0826134ad6703e593c3d997af5fa0df21204eb401cdd0`; exact result SHA-256 `af7834175054ee235f6c650d2bb7b50abc6497131adc531783babaa37f07adb4`. The independent script needs no external data dependencies.

