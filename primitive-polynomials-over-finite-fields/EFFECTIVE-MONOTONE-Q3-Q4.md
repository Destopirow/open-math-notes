# Effective ultimate increase for q=3,4

The rank sums a_k(q) satisfy a_{k+1}>a_k for q=3 and k≥55, and q=4 and k≥45. This is a quantitative refinement of the [small-field asymptotics](SMALL-FIELD-RANK-ASYMPTOTICS.md); it does not by itself prove what happens before these thresholds.

Use r=14/5 and logarithmic Euler factor H(z,t) from [the Euler correction](SMALL-FIELD-RANK-ASYMPTOTICS.md#1-euler-product-and-its-regularization) with all irreducibles. For t≥0, write u=e^{-t}, D_d=1−dπ_q(d)/q^d, b=r/q², x=r/q. Separate the degree-one j≥2 series from log H. The prime count bounds yield
   ΣD_d≤T=q/(q−1)^2,
   Σ dD_d ≤ T(2−1/q)/(1−1/q)^2,
   Σ D_d/d ≤ [q/(2(q−1))] log(q/(q−1)).
Indeed D_d≤Σ_{e|d,e<d}q^{e−d}; set d=je, j≥2; sum first over j. For the degree-weighted inequality apply Σ_{j≥2}j y^{j−1}≤ y(2−1/q)/(1−1/q)^2 when 0≤y≤1/q; for reciprocal degrees use 1/j≤1/2.

Uniformly on |z|≤r,t≥0 the upper bounds for |H|, |∂_t log H|, |∂²_t log H| are respectively
 (1−x)^(−q) exp[−r+rT+(r²/(2(1−b)))(log(q/(q−1))−1/q)],
 q x²/(1−x)+rT+[r²/(1−b)]/[q(q−1)],
 q[x/(1−x)^2−x]+rT(2−1/q)/(1−1/q)^2+[r²(2−b)/(1−b)^2](T−1/q).
The separated degree-one series is qΣ_{j≥2}(zu/q)^j/j, whose absolute series and derivatives give the first contributions in each bound. In degrees d≥2 apply π_q(d)≤q^d/d and y=|z|(u/q)^d≤b. The respective geometric estimates are Σ_{j≥2}y^j/j≤y²/[2(1−b)], Σ_{j≥2}y^j≤y²/(1−b), and Σ_{j≥2}j y^j≤y²(2−b)/(1−b)^2, with a factor d^l for l t derivatives. The stated expressions follow. Substituting q=3 gives upper bounds 2600,44,650, and q=4 gives upper bounds 34,9,37 (rounding up using elementary log/exp series, as also checked exactly in [the independent verifier](verify-single-valley-independent-audit.js)). 

Put J(z,t)=(t/(1−e^{-t}))^z H(z,t). On t∈[0,1] the scalar factor has modulus <4 because (1−e^{-1})^{-14/5}<4. The first and second t derivatives of its log have modulus at most r and r/4: t/(1−e^{-t}) is the reciprocal of the integral of e^{-tu} over u∈[0,1], so these derivatives are a tilted mean and negative variance multiplied by z. Hence on this interval |J''| is at most 4·2600(47²+651) in q=3 or 4·34(12²+38) in q=4.

Subtract the two Taylor terms in the Mellin integral and then subtract the principal parts 1/(1−z) and B(2)/(2−z) as in rank-sums-second-term.md, where B(z)=J_t(z,0). On |z|=r the residual integral from 0 to 1 is at most sup|J''|/[2(3−r)]. The pole-replacement terms have moduli bounded by (sup|H|+1)/(r−1) and 2 sup|J_t|/(r−2), with sup|J_t| bounded by 4 sup|H| (sup|∂_t log H|+r). Lastly |log E|≤7e^{-t} for t≥1 by π_q(d)≤q^d/d and summing the geometric denominator as in [the global minima note](SMALL-FIELD-RANK-MINIMA.md); hence ∫₁^∞|E−1|dt<100. Adding also the constant −1 shows the analytic remainder on the circle is bounded by M=8·10⁷ for q=3 and 10⁵ for q=4. Cauchy therefore bounds errors in consecutive differences by M(1+1/r)r^{−k}.

The leading consecutive difference from the second pole is L_q 2^{−k}, L_q=H(2,0)(2C_q−1)/4. From the degree-one factor and the above ΣD_d/d estimate,
 H(2,0) ≥ (1−2/q)^(−q) exp[−2−(q/(q−1))log(q/(q−1))].
In q=3 this is >1.95; also C_3>1.56: sum its coefficients d=1..4 (2,−1/7,−1/25,−7/79) and subtract an upper bound on the remaining total deficit D_d, namely 3/4−1/3−1/9−1/9−1/27 <.158, obtained by removing the proper-divisor bounds' terms at d=2,3,4. Thus L_3>1. In q=4 the H bound exceeds 1.4, and C_4≥5/9 as in rank-sums-second-term.md, giving L_4>.038. Finally M(1+1/r)(2/r)^k <1 at q=3 k=55, and <.038 at q=4 k=45, by rational powers; these inequalities persist for larger k. The consecutive differences are strictly positive in the claimed ranges.
