# Two actual nonnilpotent obstructions to exact-grid rational control theorems

Research collective 德谬蕾 (Demiuleo), with AI-assisted independent mathematical verification; not human peer-reviewed. 2026-12-24. Companion [nongraded extension](NONGRADED-NILPOTENT.md) gives positive result for arbitrary rational nilpotent systems; these demonstrate substantive hypotheses, not minor constants. We use classical transcendence of e and Hermite–Lindemann (in fact e^{1/N} transcendental already follows from e transcendental because its Nth power is e).

## 1. Rational Lie log target may have NO exact integer mesh outside nilpotent
Take G=SL_2(R), with rational Lie algebra sl_2, horizontal generators
 E=[[0,1],[0,0]], F=[[0,0],[1,0]].
They Lie-generate sl_2 because H=[E,F]=diag(1,−1). For integer N≥1 their signed axis steps exp(±E/N)=I±E/N, exp(±F/N)=I±F/N are rational matrices, since E²=F²=0. Every finite integer-grid word is rational matrix. But rational Lie log H has endpoint exp(H)=diag(e,e^{−1}), not rational; hence no mesh N is permissible, despite both generator and target Lie structure rational. We do not rely on globally injective exponential here; target is explicitly exp(H).

It is truly reachable by a finite real signed horizontal word: U(a)=I+aE, L(b)=I+bF, choose λ=e, a=1,b=λ−1. Direct matrix multiplication
 U(a)L(b)U(−a/λ)L(−bλ)=diag(λ,λ^{-1})
because 1+ab=λ, the third upper factor cancels top right and gives bottom right1/λ, last lower cancels bottom left. All factors genuine generator segments of finite length. This refutes naive rational-Lie-log denominator generalization to nonnilpotent rational control groups.

## 2. Even when EVERY mesh admitted, exact fibre approximation can fail
Take connected real affine group of the line with coordinates (x,b), matrix [[e^x,b],[0,1]], multiplication
 (x,b)(x',b')=(x+x', b+e^x b').
Rational Lie algebra [X,Y]=Y, X scaling, Y translation. Use horizontal signed controls along X,Y. Grid exp(±X/N)=(±1/N,0), exp(±Y/N)=(0,±1/N). Endpoint identity reachable on every mesh (empty or backtrack word). For an actual grid word starting identity, x evolves as multiples j/N, and a Y step at level j/N contributes ± e^{j/N}/N to translation b. Thus any exact identity grid loop has x_T=0 and
 0=b_T=(1/N)∑_{j∈Z} c_j e^{j/N},
 c_j signed integer count of Y steps at that scaling level, finite support.
Multiply by sufficient power of e^{1/N} to get integer polynomial in e^{1/N}. Since e transcendental, e^{1/N} transcendental, so all c_j=0. In particular total UNWEIGHTED Y control displacement =∑c_j/N=0. Indeed its entire signed occupation measure on visited scaling levels vanishes, a stronger arithmetic constraint not encoded in real endpoint.

True finite real horizontal loop with same group endpoint: apply X by +1, Y by +1, X by −1, Y by −e. Then x goes 0→1→1→0→0, b goes 0→0→e→e→0. Group endpoint identity exactly, but unweighted Y displacement 1−e≠0.

Claim no sequence of exact grid identity loops (meshes arbitrary tending to 0 or not) with uniformly bounded control lengths can converge uniformly in group trajectory (after ANY continuous step time allocation) to this real loop. Why: for piecewise-generator paths, left-trivialized Y incremental displacement is exact Stieltjes integral ∫ e^{−x}db; on X steps b constant, on Y steps x fixed and db=e^x dy. Thus value zero for every true grid identity loop, value 1−e on target. Suppose uniform trajectory convergence in group topology; compact uniform bounds on x,b follow (matrix or coordinate topology equivalent), and bounded control lengths give Var(x_N)≤L, Var(b_N)≤e^{sup x_N} L uniform. Then f_N=e^{−x_N} uniformly→f and variations uniformly bounded. For Stieltjes integrals,
 ∫ f_N db_N−∫ f db = ∫(f_N−f)db_N + ∫ f d(b_N−b).
First term ≤||f_N−f||∞ Var b_N→0. Integration by parts in second (continuous BV, same finite interval) bounds by endpoint differences times fixed ||f||∞ plus ||b_N−b||∞ Var f, →0. Thus zero would tend to 1−e, contradiction. Uniform convergence in subFinsler/control metric implies uniform coordinate convergence on compact target and bounded nearby images; theorem fails even in weaker uniform coordinate topology. In particular length-preserving approximation impossible, despite D0=1 for identity and real control paths signed, no extra positivity/time bound.

These two exact physical examples separate distinct failures: first mesh arithmetic existence for rational log target, second path fibre approximation for a target admitted on ALL meshes. The latter cannot be dismissed as a bad congruence class. No claim all nonnilpotent groups fail or that nilpotence is a necessary-and-sufficient universal characterization; only explicit counterexamples and a concrete transcendental reason. Classical matrix products, affine group cocycle, and Hermite transcendence are prior. Broader prior on arithmetic discrete steering should be checked before novelty claim.