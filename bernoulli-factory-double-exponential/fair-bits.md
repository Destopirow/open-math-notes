# The PD integer-only factory also uses uniformly bounded expected fair bits

Applies to the unchanged [main proof](proof.md) and [reference implementation](pd-factory.js). This is a bound on auxiliary fair bits, not on arithmetic runtime.

**Claim.** In addition to E[# biased input tosses]≤e²<8 from the main proof, the implementation uses fewer than 1000 fair bits in expectation, uniformly in m≥0, 0<k<e rational, and 0≤p≤1. The integer threshold search for γ consumes no random bits. This is a deliberately loose bound; it does not bound the integer bit lengths, deterministic arithmetic, or worst-case random use.

A rational a/b coin uses ≤2 fair bits in expectation by independent unbiased binary comparison (the continuation probability after r bits is at most 2^(−r)). The geometric proposal consumes 2 bits on average. Each Poisson(1) trial thus costs ≤4 bits, and is accepted with probability e/4, so the expected cost to sample Poisson(1) is ≤16/e<7. The restart identity E[C_total]=E[C_trial]+Pr(restart)E[C_total] applies even if the trial's cost and its own acceptance are dependent. The e/4 gate costs ≤4 bits, and γ/4 costs ≤8 bits (two rational comparisons, a geometric draw, then one rational acceptance, all conditioned on the appropriate reached branch). A uniform integer in {1,…,u} by fixed-width binary rejection costs ≤2 ceil(log₂u)≤2(u−1) bits in expectation.

For m=0 the two Poisson groups give ≤5 Poisson(1) calls, so their fair-bit draw cost is ≤80/e. The first group uses the J sampler with per-trial cost ≤4 and rate 3/4, hence ≤16/3; the uniform ℓ costs ≤2(EJ−2)=2(e−2). The expectation under its stated J law is EJ=∑_{j≥2} j(j−1)/j!=e. The second group costs at most 4·8 bits for its gates in expectation. Thus the total is ≤80/e+16/3+2(e−2)+32<72. This is an upper bound even if all marks are tested.

For m≥1 put b=(m−1)² and H=max(3,2m). The preliminary b exp(−1) coins are run until failure. The expected number of Poisson(1) draws used by that gate is ≤1/(1−e^(−1)); hence its fair-bit cost is <12. Conditional on passing, upper bound the work by running every mark of every group and counting independent expected costs:

- There are 2b+8m+2 integer-rate blocks in the five finite groups. Their marks cost at most 16b+48m+24 fair bits in expectation (use 8 for γ-type gates and 4 for e/4).
- The tail groups have rates 4a_j for 3≤j<H and 8a_H for the final geometric group, where a_j=m^j/j!. They use at most 12e^m+H+1≤12e^m+2m+2 unit Poisson draws (each rate uses its floor plus at most 1). Fractional-block thinning adds at most 2H≤4m+2 fair bits in expectation, since each such block has mean 1 and a rational coin costs ≤2.
- One finite tail mark costs at most 4+2j fair bits (the e/4 gate and j rational 1/m decisions); ∑_{j≥3}4a_j(4+2j)≤(16+8m)e^m. A geometric tail candidate costs ≤10+2H fair bits in expectation: geometric 2, rational index acceptance 2, e/4 at most 4, and ≤2(H+EG) with EG=1 for the x/m calls. Since its rate is ≤8e^m and H≤2m+1, the geometric group contributes ≤(96+32m)e^m. Taking your costs merely conditional on reaching a sub-step would only lower these estimates.

Use 16/e<7 to bound this conditional expected fair-bit count by
    30b+122m+54+(196+40m)e^m.
Multiplying by the pass probability e^(−b) and adding 12 gives an unconditional bound. For m=1,2 it is <1000 by 5/2<e<11/4: the respective bounds are 12+176+236e and 12+328/e+276e. For m≥3, b≥m+1, b exp(−b)≤1/e, m≤b, and m exp(m−b)≤3/e since the ratio for successive m≥3 is [(m+1)/m]exp(2−2m)<1. Therefore the upper bound is at most 12+(30+122+54+196+120)/e<221. No input p or rational k occurs in these final estimates.

The factor-of-many difference between the fair bound and the input-toss bound is unoptimized; the result is uniform finite expectation for both sources, not a complexity guarantee as a function of input size. No additional sampling is needed for this estimate.
