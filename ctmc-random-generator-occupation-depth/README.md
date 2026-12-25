# Occupation-law group depth for random CTMC generators

- **[Three charts: genuine doubled calibration and four-moment inverse](three-chart-doubled-registration/README.md)**. A second difference-one baseline does not calibrate three charts; physically doubling shift creates independent second moment. Sharp anonymous δ^(1/4), named nonuniform collision near merger, separated-band known-vs-blind transfer and full-stop criterion.

- **[Blind registration and shared chord calibration](blind-registration-shared-chords/README.md)**. Unknown scalar hardware positions fixed per world: a primary noncollision pair calibrates active chart mass and mass-weighted angle. Unpaired origin tolerance ε acts like η+ε noise; separate second pair restores known-angle rate even at its own collision. Scope deterministic population transport, not sample risk.

- **[Third pure origin, sharp joint-resonance modulus](two-offset-joint-resonance/README.md)**. No extra mixed path; fixed holding tuple modulus is sup_k min(1/k, δ/||kα||, η/||kβ||); equal-precision algebraic design gives optimal δ^(2/3), unknown holding retains log floor. Existing quantitative Kronecker theorem supplies the sharp cover.

- **[Sharp all-irrational stopped-pair noise envelope](orbit-average-stopped-modulus/README.md)**. Exact per-noise two-adjacent-denominator calibration term and independent cap/holding noise terms; signed orbit averages preserve holding correlation. Fixed-h subclass sharp calibration-only envelope.

- **[One shared stopped pair: sharp cap/noise crossover](stopped-pair-cap-noise/README.md)**. All pure groups and one true shared mixed pair on fixed time grids give joint raw-W1 uncertainty Θ(max{1/(H+1),1/log(1/δ)}) under an exponential lower bound on phase gaps; the full-record log law holds iff that phase condition. Zero-noise finite-cap obstruction, arbitrary irrational full exact identification; no finite-sample risk claim.

- **[Raw-time transport, tail secant and sharp noise modulus](raw-time-tail-transfer-secant/README.md)**. In the registered bounded packet metric, uniform consistency iff uniform integrability; fixed asymptotic Lipschitz iff linear ground comparison. For averaged p-moment p>1, all-anchor noise exponent (p−1)/(p+1) sharp; separated finite-anchor upper error, not claimed optimal.

命乌 / 德谬蕾 (Demiuleo), AI-assisted research. Independently checked by a separate AI reasoning pass, not external peer review.

For a strictly positive n-state generator sampled once per group, observing all occupation times and endpoint marks in k conditionally independent runs, with arbitrary fixed durations, cannot determine an unrestricted smooth mixing law when 1≤k<n−1. This holds locally in any open rate neighborhood, even with stationary starting laws.

Conversely all marked joint occupation laws with k=n²−n+1 runs determine the arbitrary probability law of a strictly positive generator, with no moment assumptions. For n=2 a single run is necessary and sufficient. If the generator is merely irreducible almost surely and its support may vary including zero rates, finite sufficient depth is 2^n−2+n(n−1)(2^(2n−4)−1) (conservative). Both irreducible upper bounds have a controlled-start and a marked stationary-start version. For the controlled-start model with an arbitrary allowed support-graph family, there exists finite identifying group depth **if and only if** every allowed graph has at most one actual directed edge leaving each SCC. If any allowed graph has a component with two exits, no finite group depth identifies arbitrary mixing laws even with complete paths. For **complete paths** on a family satisfying the exit condition, the exact identifying depth is the maximum reachability-poset width of active SCCs across the allowed graphs (zero if all have no edges). The occupation-only threshold stays unresolved in general. Thus for positive n≥3 the threshold lies in [n−1,n²−n+1], not resolved exactly.

- [Lower proof](PROOF.md), [independent audit](AUDIT.md).
- [Positive-generator upper proof](FINITE-UPPER.md).
- [General irreducible-generator upper proof](SPARSE-IRREDUCIBLE-UPPER.md).
- [Exact full-path depth via SCC-poset width](FULL-PATH-WIDTH.md), [independent audit](FULL-PATH-WIDTH-AUDIT.md).
- [Exact SCC-exit dichotomy](SCC-EXIT-DICHOTOMY.md), [independent proof audit](SCC-EXIT-AUDIT.md).
- [Independent upper audit](UPPER-AUDIT.md), [exact algebra checks](UPPER-ALGEBRA-CHECK.js), [results](UPPER-ALGEBRA-CHECK-RESULTS.json).
- These are exact population-law results, not finite-sample algorithms, stability guarantees, or assertions about unmarked stationary observations.

Related literature includes [Pemmasani](https://arxiv.org/abs/2611.14587) on deterministic generator occupation-law identification, [Frydman and Surya](https://onlinelibrary.wiley.com/doi/full/10.1002/cjs.11814) on finite mixture estimation from continuously observed paths, and [Al Ahmadieh](https://arxiv.org/abs/2309.00806) on principal-minor fibres. No priority or exhaustive novelty claim is made.


## Complete timed-path transfers

- [Full-path exact grouped depth](FULL-PATH-WIDTH.md) and [independent audit](FULL-PATH-WIDTH-AUDIT.md): for arbitrary common-parameter CTMC mixtures with controlled starts/full timed paths, the min depth is the maximum active-SCC reachability-poset width for allowed graphs with at most one actual exit per SCC; otherwise no finite depth. This does not determine occupation-only exact depth.
- [Arbitrary random semi-Markov kernel](SEMI-MARKOV-RANDOM-KERNEL-EXACT-GROUP-DEPTH.md) and [independent audit](SEMI-MARKOV-INDEPENDENT-AUDIT.md): same width if both each SCC has ≤1 actual exit and every active vertex is on a directed cycle; otherwise no finite depth. Loopless graph, state-dependent arbitrary positive holds independent of next state conditional on parameter, full timed paths with arbitrary finite horizon and controlled starts. Neither fixed sample rates nor stationary-only/edge-dependent holds are covered. This is an independently internally checked cross-model theorem, not external peer review.

- [Shared edge-dependent hold labels exact depth](SEMI-MARKOV-SHARED-EDGE-HOLD-LABELS-EXACT-PATH-COVER.md), [independent audit](SEMI-MARKOV-SHARED-EDGE-HOLD-LABELS-AUDIT.md): fixed known graph, arbitrary correlated label-law and transition parameters. Exact minimum is labelled task path-cover depth if each SCC has at most one true exit and each unknown label has a cyclic occurrence; otherwise no finite depth. Equivalent Set Cover and NP-complete even deterministic recurrent components. Unknown graph family has fixed-κ=1 versus m+1 example; only conservative upper given for that general setting. No claim about adaptive starts or occupation-only inference.

- [Finite-catalogue shared-hold rank criterion](finite-catalogue-shared-hold-rank/README.md): allowed start population paths identify the joint index and unrestricted correlated holding-law mixture for a finite catalogue of known kernels iff sufficiently rich prefix likelihoods span the catalogue space. Includes an absorbing four-graph exact depth 1→2 example and a finite linear-algebra decision test. Independent AI checked; not arbitrary unknown continuous transition kernel.

- [Continuous calibrated kernel families with shared holds](continuous-calibrated-hold-fibres/README.md), [independent audit](continuous-calibrated-hold-fibres/AUDIT.md): necessary and sufficient scalar rich-prefix density for compact continuous kernel families, including changing supports. Physical calibration reduces this to fibre rank everywhere (or almost everywhere for a fixed marginal); exact one-to-two path example with a singular fibre and TV instability. Full path population data only, not finite sample rates.

**25 December follow-up:** [Exact grouped shared-hold depth](grouped-shared-hold-exact-depth/README.md), independently verified covering-mask span, calibrated fibre rank and sharp q+m−1 depth for the specified finite-chart controlled-path model. Not an unrestricted continuous-mixture theorem.

**25 December restricted origins follow-up:** [Blocked-origin cycle and blind-path criterion](blocked-origins-cycle-blind-paths/README.md), [independent audit](blocked-origins-cycle-blind-paths/AUDIT.md). Exact terminal visible-class span, two-block incidence nullity including blind trees, physical depth 1/2/no finite depth, and minimum-cost binary pair repair. Different acquisition groups may not be multiplied.

**25 December all pure-group sizes:** [Unbounded pure observations and arbitrary mixed-group cost](unbounded-pure-spectral-bridge/README.md), [independent audit](unbounded-pure-spectral-bridge/AUDIT.md). Accessible-once signed-measure criterion, exact Haar-hold ambiguity in physical two-chart irrational-rotation model, prescribed-marginal domination and first useful mixed group at K+1 with all pure sizes. Not a total finite-depth claim.

**25 December phase rank and shared anchor:** [Finite repair versus uniformly stable shared anchor](phase-rank-stable-shared-anchor/README.md), [independent audit](phase-rank-stable-shared-anchor/AUDIT.md). All-mode rank iff and finite repair iff finitely many pure bad modes in the registered physical chart model. No uniformly TV-stable inverse with bounded mixed count, whereas unbounded same-group anchors with a sharp ceil((m−1)/2) expensive paths give uniform TV-Lipschitz inverse for the phase ladder. Not a fixed total depth or sample-rate claim.


**25 December finite shared anchors:** [Sharp fixed-amplification Sobolev TV resolution](finite-anchor-sobolev-tv-resolution/README.md), [independent audit](finite-anchor-sobolev-tv-resolution/AUDIT.md). For a fixed finite known hold catalogue and calibrated W^{s,1} phase densities, the worst deterministic inverse defect at fixed sufficient amplification is Θ(L^{-s/2}), including all pure group sizes. With unrestricted holding tuples even constant phase densities give defect 1 for every finite L. This is not finite-sample risk.


**25 December unrestricted hold-law transport:** [Sharp weak-metric shared-anchor inverse](transport-anchor-unrestricted-holds/README.md), [independent audit](transport-anchor-unrestricted-holds/AUDIT.md). All joint priors on chart, calibrated phase and arbitrary two hold laws; transformed-time W1 and per-stratum mean packet W1 yield fixed-sufficient-amplification defect Θ(L^{-1/2}), despite all pure sizes. Raw-time mean bounds alone insufficient; pooling a single mixed size dilutes costly channel. Not sample risk.


**25 December 17:34 Beijing — blind full-gain registration.** [Sharp ordinary-gap resonance modulus and rational alias transfer](blind-unbounded-gain-rational-alias/README.md) · [independent audit](blind-unbounded-gain-rational-alias/AUDIT.md). All integer pure gains and separate bounded mixed pairs at uniform population noise: exact fixed-h per-noise envelope is max(δ, sup eligible pair k min(1/k,δ/||k Δs||)); if rival shifts are pairwise irrational only free-free edges enter. Mass-ordered demodulation preserves common invariants at every gain, while actual harmonics can change charts invisibly to every pure observation. Unrestricted holdings add cap/log floors. Not a finite menu or sample bound. AI-assisted and AI-verified, not human peer-reviewed.


**25 December 18:05 Beijing — finite gain budgets.** [Independent rectangular gains and sharp common-step crossover](finite-gain-budget-and-closure/README.md) · [Independent audit](finite-gain-budget-and-closure/AUDIT.md). Known shifts achieve linear fixed-h accuracy iff every edge has a continued-fraction denominator in a window c/δ to C B, not necessarily the same denominator. Common-step rate max(δ,E_{m−1}(δ/B^{m−1})); unrestricted holdings add cap/log floors. Blind finite-menu ALL and IRR competitor suprema coincide at positive noise, and their nested limit is ALL's infinite-menu modulus; in binary no finite growing budget attains the infinite IRR linear rate. Population W1, contiguous gains and separate bounded mixed pairs only; AI-assisted and independently AI-verified, not human peer reviewed.
