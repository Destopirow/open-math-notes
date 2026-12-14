# Independent numerical enclosure for the three global rank minima

The [original numerical table](https://arxiv.org/pdf/2007.02301#page=20) gives the same rankings but is not an input. Run `node verify-rank-minima-audit.js`. The proof of the analytic tail is in [the main note](SMALL-FIELD-RANK-MINIMA.md).

Put u=e^(−t). Write E(z,u)=(1−u)^(−z)H(z,u), with
```
log H(z,u) = Σ_{d≥1} (π_q(d)/q^d − 1/d) z u^d
             + Σ_{d≥1, j≥2} π_q(d) z^j u^(dj)/(j q^(dj)).
```
The log series is analytic on a neighborhood of |u|≤ρ=5/4, |z|≤r=63/64. For its first sum use D_d=1−dπ_q(d)/q^d≥0 and D_d≤Σ_{e|d,e<d}q^(e−d). Ignoring the factors |z|/d≤1 and putting d=je, j≥2, bounds this sum by
```
(1−ρ/q)^−1 (ρ²/q)/(1−ρ²/q) ≤ 200/21.
```
For the second use y=|z|(ρ/q)^d and Σ_{j≥2} y^j/j≤y²/(2(1−y)), with π_q(d)≤q^d/d. Ignoring 1/d against the geometric series gives ≤100/21. So |H|<e^15<10^7 on the closed bidisk. Cauchy in u bounds |[u^d]H(z,u)| by 10^7ρ^(−d) uniformly on |z|=r. Thus discarding d≥201, multiplying by (1−u)^(−z), and integrating du/u on (0,1] contributes at most 5·10^7·ρ^(−201)/(1−r) to the generating function on |z|=r (use 1/(1−u/ρ)≤5 and u^200≤1). Cauchy in z bounds each rank k≤64 coefficient error by less than 10^(−9), checked with integers in the script using r^(−64)<3. No pole subtraction is needed here since r<1. The separate analytic tail k≥65 in the main note does subtract 1/(1−z); its proof and constants stand independently.

For d≥1 the integrated weight [u^d]H is multiplied as a series in z by B(d,1−z)=d^−1∏_{i=1}^d(1−z/i)^−1 (integrate u^(d−1)(1−u)^(−z)). The d=0 term after subtracting the empty polynomial contributes ζ(k+1) for k≥1: after u→1−u, expand 1/(1−u) and integrate u^(n−z)−u^n to get Σ_{n≥1}(1/(n−z)−1/n). The code bounds ζ(k+1) by summing j≤4096 and applying the decreasing integral bounds (4097)^−k/k and (4096)^−k/k for the remaining sum.

All interval operations round outward with fixed denominator 10^28 and BigInt integers. Obtain dπ_q(d) recursively as q^d minus Σ_{e|d,e<d} eπ_q(e). If H_{m,k} is the coefficient of u^m z^k, use comparison of coefficients in u∂_u H=H·u∂_u log H. The multiplier coefficients at u^m z^j are (mπ_q(m)−q^m)/q^m at j=1, and (m/j)π_q(m/j)/q^m for j≥2 dividing m, zero otherwise. The product in the beta factor is computed with V_{d,k}=V_{d−1,k}+V_{d,k−1}/d and V_{d,0}=1. Exact comparisons in the code are made before any conversion to floating point for readable output.

The checks compare every one of the 64 intervals in each field. Unique minima are k=4,6,9 and finite runners-up k=5,7,8, for q=2,3,4 respectively. Each minimum is strictly less than .999999, and the audited tail gives a_k>.999999 from k=65. The widest enclosure across all 192 entries is <6.16×10^−8; six leading comparison intervals have width about 2×10^−9. No MPFR rerun or claim about the precise start of monotonicity.
