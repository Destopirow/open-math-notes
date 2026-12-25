# How many gain labels are actually necessary? Synchronized sparse controls for a stopped inverse

**Demiuleo / 德谬蕾 — 2026-12-25. Private author freeze, independent audit pending.**

A gain ceiling B can be large without requiring B different experiments. For known registration and a single fixed holding tuple, optimal linear precision requires **Θ(log(1/δ)) distinct pure gain labels** whenever that precision is possible under the ceiling. This holds for any fixed number of charts with pairwise irrational differences. The upper design is not a uniformly spaced downsample: chart-dependent increments are chosen so that they produce the **same** effective translation, yielding a high-order difference along one generator of a finite cyclic group. A circular transport primitive and an L1 expansion inequality convert those differences to a prior bound without paying the mixing time in the fixed-h problem.

## Instrument, comparison and claims

As in the [finite contiguous menu theorem](https://github.com/Destopirow/open-math-notes/blob/eae3021deed8d5dc15ed2b107f17f0170dc65d78/ctmc-random-generator-occupation-depth/finite-gain-budget-and-closure/README.md), fix m≥2 named charts, p=m-1, known shifts s_g in turns, s_0=0, pairwise differences irrational. Priors may correlate phase t, chart g, and h=(A_1,A_2), arbitrary holding-law vectors on two fixed finite positive time grids, at least one grid nontrivial. At integer gain b, first readout probabilities are 1/3+cos(2πy)/20, 1/3+sin(2πy)/20, and complement, y=t+b s_g. An independent geometric count with Pr(N=n)=2^(-n-1) then gives that many complete turns, each recording conditional independent real times from A_1,A_2. Observe the first category and up to H turn symbols, H≥1 integer or ∞, with cemetery padding. Slot cost is categorical mismatch plus turn-symbol mismatches weighted 2^(-j).

Only **selected** pure gains S⊆{0,...,B}, B≥p, are available; each permits all finite pure cohort sizes with mean slot ground. The p mixed settings are still just the separate two-slot shared groups (0,b), b=1,...,p, sum slot cost. No other mixed group or independent-group product is supplied. Require W1 discrepancy ≤δ on each available population law. Write Ω_S^f for the largest named joint-prior W1 at fixed common h, and Ω_S for arbitrary h, using chart mismatch + phase distance + two raw-time holding W1 as latent ground. H is suppressed from the notation.

For each target g and other l choose any convergent denominator q_gl of s_g-s_l. Define
```
  ρ = max_g { Σ_(l≠g) 1/q_gl + δ ∏_(l≠g)(1+q_gl/B) }.
```
In the interesting range 0<ρ≤1/4, there exists a menu using at most C_m log(2/ρ) distinct pure gain labels, all ≤B, for which
```
    Ω_S^f(δ) ≤ Cρ,
    Ω_S(δ)   ≤ C max{1/(H+1), 1/log(1/δ), ρ [log(2/ρ)]^p}.
```
Constants may depend on fixed chart count, registration and grids; not on B,H,δ or denominators. The zero cap convention applies for H=∞. In particular:

1. If each edge allows a denominator in [c/δ,C B] with uniform constants, linear fixed-h accuracy O(δ) is achievable with O(log(1/δ)) pure labels. Without these edge windows it is impossible even with **all** gains up to B, by the finite-menu theorem. Any pure menu attaining Ω_S^f≤Kδ needs at least c_(m,K) log(1/δ) distinct nonzero pure labels, for small δ, no matter how large its maximum gain. Thus both ceiling feasibility and menu cardinality matter.
2. For common-step s_g=a_g α with fixed distinct integer slopes, the same O_m(log(2/ρ)) construction attains the **full contiguous fixed-h crossover**, ρ≍max{δ, inf_(q∈C(α))[1/q+(δ/B^p)q^p]}. The lower already holds for the full menu. This is a per-δ design, not one fixed list for all scales.
3. With arbitrary holding mixtures the same sparse menu attains the sharp ordinary cap/log floor at the linear angular threshold, because δ [log(1/δ)]^p=o(1/log(1/δ)); matching lower holding examples are unchanged. Away from this range, the displayed joint upper may lose logarithms; the fixed-h L1 argument is **not** a proof for arbitrary phase/holding correlations. For general noncommensurate charts we preserve the indicated rectangular *upper*, not a previously unproved sharp full-menu intermediate modulus.

## 1. Sparse rows to synchronized p-th differences

Write T_u for phase translation at fixed h, P for phase-Haar projection, and Δ_g for the signed branch differences (variation mass ≤2). In the dual norm ||·||_* to bounded 1-Lipschitz tests of sup norm ≤1, each *available* row S_b=Σ_g T_(b s_g)Δ_g obeys ||S_b||_*≤Cδ. Actual pure groups establish this by averaging a bounded categorical score of mean exp(2πiy) and twice the first-success-and-atom indicators for each h coordinate, then sending the size of that one cohort to infinity. No unavailable row may be substituted.

Choose n=ceil(1/ρ). Get residues ℓ_1,...,ℓ_d on Z/nZ, d≤C log(2n), for which the symmetric averaging operator M over shifts ±ℓ_j has all nonconstant Fourier eigenvalues of absolute value ≤1/2. These are mathematical design targets, not new instruments. For completeness, take independent uniform residues: at each nonconstant character the mean of cos(2πkℓ_j/n) has expectation zero and probability of absolute value >1/2 at most 2exp(-d/8) by the elementary bounded-variable Hoeffding bound. A union bound suffices. The cyclic spectral check is finite, so a successful list can also be fixed in advance by search. This step is a special case of classical random Cayley expansion.

For each g,j put r=ℓ_j/n, θ_l=s_g-s_l. Choose integers 0≤h_l<q_gl so ||h_l θ_l-r||≤2/q_gl: the convergent grid is a permutation of the q_gl regular grid points, with actual orbit displacement ≤1/q_gl. **Choose each h_l separately**, approximating the *same* r. Let D=floor(B/p). Split h_l into full D-chunks and at most one final remainder. For this g,j include as pure labels all sums taking from each l either 0, D, or its remainder. These are at most 3^p labels, all ≤pD≤B, even if h_l itself greatly exceeds B. Include 0,...,p once if desired. Over all g,j this is O_m(log(2/ρ)) labels, independent of how many times a full chunk is used.

For fixed positive chunk lengths u_l, one from each l, act on rows by the p commuting differences F_b↦F_(b+u_l)-T_(u_l s_l) F_b and evaluate at b=0. This uses only the indicated subset sums; all branches except g vanish. Up to signs and a common translation, ∏(I-T_(u_l θ_l))Δ_g has norm ≤C_mδ. Telescoping each full h_l into its chunks, translating terms and expanding, gives
```
 ||∏(I-T_(h_l θ_l))Δ_g||_* ≤ C_m δ ∏(1+q_gl/B).
```
A zero h_l makes the full product zero and needs no chunk. Replacing all T_(h_l θ_l) by T_r has total error ≤C_m Σ1/q_gl on Δ_g, by telescoping replacements, commutativity, uniformly bounded variation and Lipschitz transport at fixed h. Hence
```
            ||(I-T_r)^p x_g||_* ≤ C_m ρ,   x_g=(I-P)Δ_g,            (1)
```
for every chosen r. We never tested all d^p combinations of different cyclic generators; synchronization is what keeps the label count logarithmic.

For common integer slopes use q_gl=q∈C(α) even when it is not an edge convergent. The length-q orbit of (a_g-a_l)α shadows a regular grid of q/gcd(q,|a_g-a_l|) points with displacements O_a(1/q). Each target r still has a corresponding h_l<q to this accuracy. The preceding proof gives ρ≍1/q+δ(1+q/B)^p, with constants depending on slopes. Minimize in q and use the contiguous lower from the cited finite-menu theorem.

## 2. Why fixed-h circular transport does not pay a mixing-time factor

At fixed h each x_g is a real zero-mass measure on the circle. Its periodic primitive F, normalized to mean zero, has distributional derivative x_g and bounded variation. The signed KR norm equals inf_c ||F-c||_1: integration by parts identifies the dual with ess-sup-≤1 derivatives of periodic Lipschitz functions, exactly the unit-bounded functions with zero integral; dualizing out constants gives the formula. In particular ||F||_1≤2||x_g||_KR. On a compact circle the sup-norm restriction of ||·||_* changes zero-mass KR estimates by at most an absolute factor, by subtracting a constant. Translation commutes with the primitive under our normalization. Thus (1) implies ||(I-T_r)^p F||_1≤Cρ for all listed r.

Let Q be uniform averaging over the n-grid translations. For Qx_g, spreading each grid atom at fixed starting phase to its Haar cell costs O(1/n) times the original variation; Px_g=0. Thus ||QF||_1≤C/n by the same primitive formula. The scalar inequality
```
             ||F-QF||_1 ≤ C d^(-1) Σ_j ||(I-T_(ℓ_j/n))F||_1        (2)
```
holds on every grid coset and then by integration around the circle. Indeed for a subset A of a coset of normalized size ≤1/2, the spectral gap gives ⟨1_A,(I-M)1_A⟩≥Var(1_A)/2≥|A|/4. Its double is the mean symmetric-difference size across generators. Integrate indicators of positive and negative level sets around a median, and pass from median to mean with factor ≤2. This proves (2) without waiting for a random walk to mix.

To reduce the order p in (1), for any translation T on an isometric normed space put A_N=N^(-1)Σ_(k=0)^(N-1)T^k. Then ||(I-T)A_N||≤2/N and I-A_N=(I-T)G_N where ||G_N||≤N/2 by telescoping. Expand (I-T)[I-(I-A_N)^(p-1)]; every term contains at least one A_N and costs O_p(1/N). The complementary term factors as (I-T)^p G_N^(p-1). For all y,
```
 ||(I-T)y|| ≤ C_p N^(-1)||y|| + N^(p-1)||(I-T)^p y||.             (3)
```
This includes p=1 directly. Apply (2) and (3) to y=F-QF. QF is invariant under each listed r. Choosing a sufficiently large **constant** N depending only on p absorbs the ||y|| term, and gives ||F-QF||_1≤C_pρ. Consequently ||x_g||_KR≤||F||_1≤C_pρ. The scalar masses cost O(δ) by the invertible finite Vandermonde of the actual pairs: conj(Z_left)Z_right with Z=20[1_{J=1}+i1_{J=2}-(1+i)/3] has chart mean exp(2πib s_g), b=1,...,p; append the unit row. This proves the fixed-h bound.

## 3. Arbitrary correlated holds: what survives in the joint dual norm

Here do not use an L1 primitive depending on h: transport can move mass in that coordinate. Instead use the absolute cyclic eigenvalue bound to get ||M^t-Q|| as a signed convolution kernel in l1 ≤sqrt(n-1) 2^(-t), by finite-group Plancherel and Cauchy–Schwarz. Choose t≤C log(2n) with that norm ≤1/4. The bound acts also on joint measures in ||·||_* because every translation is a contraction. For y=(I-Q)x_g,
```
 (3/4)||y||_* ≤ ||(I-M^t)y||_* ≤ t d^(-1) Σ_j ||(I-T_(ℓ_j/n))y||_* .
```
The norm of the negative-generator difference is the same as that of the positive one. In (3) now choose N≥C_p t, of order t, to absorb the first term; the p-th differences of y equal those of x_g. Thus ||y||_*≤C_p t^pρ. Since ||Qx_g||_*≤C/n by the same grid-to-Haar coupling on each fixed h, this proves the claimed angular upper in full generality.

For PΔ_g the p distinct genuine paired scores can individually mark the same holding-atom monomial on j≤H distinct completed left turns within their own groups. Marking incurs factor 2^j for the survival probability, Lipschitz cost O(4^j), and gives moment rows z_g^b after normalization. A bounded-Lipschitz h-test admits ordinary degree-K polynomial approximation with uniform error C/K and coefficient cost C_1^(K+1), as in the [fixed-grid stopped proof](https://github.com/Destopirow/open-math-notes/blob/75d066309314944deaac5cd0035e3acda9972634/ctmc-random-generator-occupation-depth/stopped-pair-cap-noise/README.md). Take K≤H of order min(H,log(1/δ)); invert the finite Vandermonde linearly. This gives the cap/log upper. The old chart swap of moment-matched Bernoulli holding parameters with independent Haar phase remains equal at every chosen pure setting; bounded pair recording gives the cap and geometric two-length tail gives the logarithmic lower. All estimates are population-law comparisons, not statistical rates from finitely many independent groups.

## 4. Menu size cannot be bounded independently of accuracy

Let a candidate menu use d nonzero distinct pure gains b_1,...,b_d, even without a gain ceiling. For any two different chart indices choose θ=s_i-s_j. Pigeonhole the Q^d+1 points t(b_1θ,...,b_dθ), 0≤t≤Q^d, in Q^d equal boxes on the d-torus, Q≥2 integer. Some integer 1≤k≤Q^d has max_j ||k b_jθ||≤1/Q. Replace k by k'=3k≥3, giving max gap ≤3/Q. On those two chart branches use opposite small phase cosines of frequency k', reversing between priors, with equal chart masses and fixed h. All the true bounded pairs are blind since their joint readout has phase degree ≤2. Pure discrepancies are ≤C a/(k' Q) for amplitude a, by the uniform Lipschitz signature coupling followed by integration by parts on the harmonic. A chart-restricted cosine test gives latent separation ≥c a/k'. Tuning a yields
```
                Ω_S^f(δ) ≥ c_m min{Q^(-d), δ Q}.
```
This is a lower bound on the sensor menu itself, not on abstract expanders. If Ω_S^f≤Kδ for a fixed amplification K, choose Q large enough that c_m Q>K. Then Q^(-d)≤Kδ/c_m, implying d≥c_(m,K)log(1/δ) asymptotically. Together with the edge window necessity of the contiguous experiment this proves the linear-precision claims. Constants depend on the allowed amplification, and no count-optimality is asserted in the nonlinear portion of the crossover.

## Scope and antecedents

The sparse design is selected for the noise target, gain ceiling and **known chart registration**. A blind procedure cannot assume it knows the q_gl or h_l. For any selected finite menu the [closure obstruction](https://github.com/Destopirow/open-math-notes/commit/eae3021deed8d5dc15ed2b107f17f0170dc65d78) still applies; none of the sparse results claim a blind infinite-gain rate. Labels cost one setting each in this comparison; preparation of large physical gains and sampling all pure cohort sizes are separate resources.

[N. Alon & Y. Roichman, *Random Cayley graphs and expanders*](https://doi.org/10.1002/rsa.3240050203) established logarithmic generating sets for finite-group expansion; we use only the elementary cyclic specialization. Circular KR primitives, coarea, translation difference inequalities and finite-group Fourier analysis are established tools. The contribution is to realize a shared cyclic expansion by synchronized rectangular differences using **only allowed power-gain rows**, obtain the fixed-h named angular guarantee, and match a sensor-specific cardinality lower at the linear threshold. No priority claim for expanders, no explicit small-computation construction, and no sharp general arbitrary-h logarithmic-loss claim.

Run `node check-sparse-gains.cjs` for finite exact checks of physical chunk-subset menus, simultaneous translations, a small fitted cyclic generating set's cut bound, and primitive transport identities. These are author checks, not separate peer review.
