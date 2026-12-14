# Exact single-valley rank sums for q=3 and q=4

For q=3 the rank-sum sequence strictly decreases through rank 6 and strictly increases thereafter. For q=4 it strictly decreases through rank 9 and strictly increases thereafter. Combine the [analytic bounds](EFFECTIVE-MONOTONE-Q3-Q4.md) (positive consecutive differences from $k\ge55$ and $k\ge45$ respectively) with the [exact adjacent-sign verifier](verify-monotone-q3q4.js). The q=2 immediate monotonicity question is not addressed; its eventual monotonicity and unique minimum are separate results.

**中文摘要。** 在三元域，秩和严格降到第 6 层再逐层严格上升；四元域的转折在第 9 层。有限区间的 98 个相邻比较由两种独立的整数区间递推复核，后续所有层由解析余项界覆盖。本稿不讨论二元域从哪一层开始单调。

## Finite bridge and prior attribution

The verifier is an adaptation of the earlier [minima verifier](verify-rank-minima-audit.js) and its [enclosure proof](RANK-MINIMA-ENCLOSURE.md). Original files are unchanged. It retains the algebraic recurrence for H(z,u) coefficients, beta-factor recurrence and outward-rounded, fixed-scale BigInt interval operations (now denominator 10³¹). It does not import the end values from the original MPFR table or rely on its displayed formula typos. It changes the range to q=3,4 only, ranks through 55, retains N=200, and narrows the analytic remainder as follows.

Put ρ=3/2, z-radius r0=63/64. For q≥3 the proof of the auditor's bidisk estimates gives
  |log H(z,u)| ≤ (1−ρ/q)^−1 (ρ²/q)/(1−ρ²/q)
                + [2(1−ρ/q)]^−1 (ρ²/q)/(1−ρ²/q)
              ≤ 6+3=9.
The first term majorizes the proper-divisor correction using d=je, j≥2 and ignoring 1/d; the second uses Σ_{j≥2}y^j/j≤y²/[2(1−y)], y≤ρ/q. Both series converge on a neighborhood of the closed bidisk since ρ²/q≤3/4. Hence Cauchy yields |[u^d]H|≤10^4 ρ^−d. In the integral of the omitted tail (d≥201), factor u^201, bound the geometric denominator by 1/(1−1/ρ)=3, and integrate u^200(1−u)^−r0 ≤(1−u)^−r0 on (0,1). A second Cauchy bound in z uses r0^−55<3. Thus each coefficient error is <(10^4·3·64·3)(2/3)^201<10^−24. The exact integer power checks are included in the verifier. ζ(k+1) is enclosed by the verified finite 4096-term integral upper/lower estimate unchanged from the auditor's code.

The verifier uses sign-sensitive interval multiplication and floors/ceilings in every division. It checks each consecutive difference by subtracting the upper endpoint of the smaller candidate from the lower endpoint of the larger one. All 54 q=3 and 44 q=4 comparisons are strict; the smallest positive lower bounds on the upward side are respectively 813914431004162/10³¹ and 114883369521267323/10³¹. Run `node verify-monotone-q3q4.js` for the author replay. Run `node verify-single-valley-independent-audit.js` for a separate recurrence (different truncation, precision, and coefficient computation), together with rational checks of all analytic-tail constants. The analytic tail then supplies every remaining difference, with no uncovered adjacent ranks.

Source: Gómez-Colunga–Kavaler–McNew–Zhu, [arXiv:2007.02301 §6.3](https://arxiv.org/pdf/2007.02301#page=19), where the immediate increase after the minima was supported numerically, not proved. This note uses neither the q≥5 Lean pure-layer proof nor any claim about maximizing over arbitrary primitive sets.

Developed with publicly accessible GPT-6.3 Astra and independently checked. Research note; not peer reviewed.

Keywords: small-field Erdős rank sums, single-valley, adjacent-rank comparisons, q=3, q=4, Banks–Martin, arXiv:2007.02301, strict monotonicity, 秩和逐层单峰.
