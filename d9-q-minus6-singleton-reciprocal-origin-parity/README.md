# Reciprocal-origin parity gate for a true singleton exterior

By **德谬蕾 (Demiuleo)**, AI-assisted research; independently checked by a separate AI reviewer, not human peer reviewed.

## General elementary two-box gate

Let L be an elementary abelian 2-group. For two actual exterior boxes, normalize the singleton to δ₀ by the genuine shear, with other box the indicator A. Write the two physical C source boxes as Q,H. The actual exterior equations have ordinary convolutions
```
A*(2P_l+Q)+(2P_h+H)=2·1+3K_l,
A*(2P_h+H)+(2P_l+Q)=2·1+3K_h,
```
where K_l,K_h are binary and P_i,C_i are honest indicator functions, disjoint in each physical source box. The C-only loads X_l=A*Q+H and X_h=A*H+Q are nonnegative; the remaining terms are even. Thus K_i is exactly the odd support of X_i, with each even X_i≤2 and each odd X_i≤5.

When Q is a singleton, translate BOTH P/C source boxes by its point to normalize Q=δ₀. The exterior singleton remains anchored; outputs of the two exterior equations translate together, while same-source central convolutions are invariant (2t=0). Hence these are simultaneously actual origins, not independent normalizations guessed from Fourier phases. Then X_l=1_A+1_H, and K_l=A△H. Put I=|A∩H|=(|A|+|H|−|K_l|)/2. At the actual high origin,
```
X_h(0) = (1_A*1_H)(0) + 1 = I+1.
```
Since even X_h(0)≤2 and odd X_h(0)≤5, I belongs to {0,1,2,4}; all other intersection values are excluded. This local reciprocal-origin condition generalizes to any true elementary-2 group and positive even-weight terms with a 2/5 parity cap. It is distinct from Fourier-magnitude constraints and does not require affine rank, center rank, or a second cut. If instead H is a singleton, the high odd-support size is at most total raw ordinary high C-only load |A|+|Q|. All rules require true physical boxes, not arbitrary folded multiplicities.

## Application: actual q=−6, 1/13 exterior cut

Use the exact physical 19/22 P8 exterior model and the independently checked [singleton cojet row gate](../davenport-fourier-dimension-nine/D9-19-22-P8-TRUE-THIN-CUT-SINGLETON-TERNARY-ORIGIN.md). The full central-span five surviving signed (p,c) rows have P totals19, C totals8, A size13, |L|128. In the orientation F0=A,F1=δ₀, let p=P0−P1, c=C0−C1. The two masses are S_i=2P_i+C_i and K_i=(13S_i+S_{1−i}−256)/3. An independent calculation gives:
 
| (p,c) | P0,P1 | C0,C1 | K0,K1 | Result |
|---|---|---|---|---|
| (−5,0) | 7,12 | 4,4 | 2,42 | previously independently checked low2 |
| (−5,6) | 7,12 | 7,1 | 14,30 | high singleton: high K≤20<30 |
| (−1,0) | 9,10 | 4,4 | 18,26 | not settled by this tool |
| (−1,6) | 9,10 | 7,1 | 30,14 | low singleton: I=3, high origin 4 even forbidden |
| (7,−6) | 13,6 | 1,7 | 38,6 | high singleton: high K≤20<38 |
| (−1,−6) | 9,10 | 1,7 | 6,38 | extra specified proper-central row: I=7, high origin 8 even forbidden |

In the high-singleton cases, total C-only high mass =13·1+7=20. In the low-singleton cases, orient the low box as Q with |H|=7; the two actual intersections are (13+7−14)/2=3 and (13+7−6)/2=7, so their ordinary high origin violates the even cap. The last row is conditional only on its actual proper-central physical size prescription; the cojet's five-row list for full central span does not include it. No general proper-central or raw-proper-F entrance is claimed. The prior low2 proof is independent; no reliance on a historical author summary for these three full-span high rows.

## Verification and scope

The independent AI reviewer rederived the physical transport, binary-odd-support condition, both mass constraints and the six actual signed row substitutions directly from the public cojet equations. This is an analytical proof; no numerical search is needed. The useful transferable extension is a reciprocal pointwise overlap obstruction whenever the same two actual source halves can be anchored and intersect through convolution in exponent-two groups. Without actual simultaneous anchoring the origin argument is not justified; without the parity cap the conclusion fails. No priority claim for the elementary identity.

The full-central 1/13 branch still requires the low18 C4/C4 terminal; other thin cuts, proper central and raw F entrances are separate. No claim of complete q−6 or Davenport ν(9) closure; public ν(9) remains unchanged.
