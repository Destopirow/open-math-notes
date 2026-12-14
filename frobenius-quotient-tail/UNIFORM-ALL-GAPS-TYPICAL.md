# A uniform affine Haar limit for every Frobenius quotient gap modulo a prime

**中文摘要。** 对任意素数 $p$ 与 $1\le d<p$ 的整数分支，均匀选取余数后除以 $\sqrt p$，都趋向同一随机仿射格的三角形首次命中分布；低于二阶的正矩也一致收敛。新增的是对所有间距的一致极限，而非极限分布本身。

**Keywords:** Frobenius number; quotient of numerical semigroups; variable generator gap; uniform affine lattice equidistribution; Haar triangle void law; rational exponential sums; Dirichlet completion.

Let $p$ run through primes, $1\le d<p$, and let $r$ be uniform in $\mathbb F_p$. Define the strict integer branch
$$
 M_p^{(d)}(r)=\min\{x:\ x,y\in\mathbb Z,\ 1\le y<x,\ rx+y\equiv d(r^2+r)\pmod p\}.
$$
The minimum exists and is at most $p+1$: take $x=p+1$ and the representative $1\le y\le p$ of the required residue. At $d=1$ the substitution $x\mapsto x-1$ gives $M_p^{(1)}=M_p+1$ for the [consecutive-generator notation](README.md).

**Theorem.** The law of $M_p^{(d)}(r)/\sqrt p$ converges, uniformly in $1\le d<p$, to the first-hit law $S$ of a Haar-random affine unimodular lattice for the triangles $0<y<x\le s$. For every fixed $0<s<2$, the moments of order $s$ also converge uniformly. The [companion note](UNIFORM-ALL-GAPS-MOMENT.md) proves the uniform critical second-moment equivalent.

## Relation to the normalized Frobenius defect

For coprime $a,a+d$ with $a>p$, write $G=g(\langle a,a+d\rangle/p)$ and $Z=(a(a+d)-pG)/a$. If $F=a(a+d)-a-(a+d)$, two-generator semigroup symmetry identifies $pG$ as $F$ minus the least semigroup element congruent to $F$ modulo $p$; see [Liu, §2](https://arxiv.org/abs/2607.23076v1). The convention $G=-1$ includes the gap-free quotient. Writing that element as $ia+j(a+d)$ with $i,j\ge0$, and setting $x=i+j+2$, $y=j+1$, yields
$$
Z=\min\{x+(d/a)y:\ 1\le y<x,\ ax+dy\equiv a(a+d)\pmod p\}.
$$
Put $r=ad^{-1}\pmod p$; the congruence becomes the one defining $M_p^{(d)}$. Testing a minimizing pair for $M_p^{(d)}$ gives $M_p^{(d)}\le Z\le(1+d/a)M_p^{(d)}$. The typical-limit result therefore transfers to $Z$ under full uniform-residue sampling with $d/a=o(1)$ uniformly, but does not assert the same law for positive $d/a$ or for nonuniform coprime sampling.

## Inputs and proof
Primary external arithmetic input: the standard Weil bound for additive sums of rational functions over a prime field (specifically a nonzero inverse term plus a quadratic and a linear term is O(√ℓ) over the units). The pole of order one at zero guarantees the nondegenerate hypothesis. An elementary proof of the corresponding general Weil-bound theorem is provided in Cochrane–Pinner, *Using Stepanov’s method for exponential sums involving rational functions*, JNT 116 (2006), [author-hosted proof](https://www.math.ksu.edu/~cochrane/research/stepmix.pdf). All prime-power estimates needed beyond that prime-field bound are given below. The base lattice convergence, tightness, and continuity of affine-triangle hit probabilities are credited to the already separated [the consecutive-generator limit](TYPICAL-LIMIT.md); the new part is uniform cancellation in the affine fibres. [Pattison, Eq. (5.7)](https://arxiv.org/abs/2104.02569) supplies the known Haar survival law $E_0(s^2/2)$ and related nonlinear section methods, not this varying arithmetic gap family. The compactly supported continuous tests below reduce the new statement to exact phase identities and uniform completed-sum bounds. Developed with GPT-6.3 Astra and independently audited by a separate model run, not peer-reviewed.

## Reduction to a completed sum

Put L_r=p^−1/2⟨(1,−r),(0,p)⟩ and b_{r,d}=(0,d(r²+r)/√p) in row coordinates. It suffices to show weak Haar convergence of their affine translates uniformly in d. Use continuous tests f with compact linear-base support, convolved in the physical translation plane so that their fibre Fourier coefficients vanish for dual vectors outside a fixed physical ball. Such functions uniformly approximate arbitrary continuous compactly supported tests by Schwartz approximate identities with compactly supported Fourier transforms. The zero fibre coefficient tends to the base Haar average by typical-limit.md and is independent of d.

A nonzero dual frequency is (n,m)/√p with n≡r m mod p and |n|,|m|≪√p. For p large, m=0 would force n=0; treat either sign of m by writing (n,m)=g(v,u), u>0, gcd(u,v)=1 and signed nonzero integer g. The compact support bounds shortest dual length away from zero, hence g ranges over a fixed finite set. Put R=√p. Pairs with u<δR contribute O_f(δ) after averaging over r (each pair specifies at most one r); fix δ>0 for now and take u≥δR. The primitive vector (v,u) in the unscaled congruence lattice can be completed using (v',u') with v u'−u v'=p and 0≤u'<u, since gcd(u,v)=1. Put s=u'/u; then u'≡p·v^−1 mod u, and the scaled second basis vector is s(v,u)/R−(R/u,0). This basis determines the dual lattice and hence the base lattice. Its change over s→s+1 is integral. Thus the relevant fibre Fourier coefficient is a continuous periodic function of s and the compact variables (u/R,v/R), with frequency ξ=g(v,u)/R. Uniform approximation by functions constant on rectangular boxes in the latter variables and trigonometric polynomials in s reduces to testing a fixed shape mode l∈ℤ in fixed boxes. The phase at (v,u) then is
    e_p(dg(v²·u^−1+v)) · e_u(l p v^−1),
with e_m(t)=exp(2πit/m) and the displayed inverses taken in their respective moduli. For the statement about approximation, the coordinate box has u/R≥δ and s on a circle, so all basis elements and their inverses vary in a compact set; the Fourier coefficient is continuous there. Approximation errors in the averaged sum are bounded by O_f of the uniform coefficient errors, since there are O(R²) pairs.

Dirichlet approximation, reduced to lowest terms, gives integers A,b,e with 1≤b≤p^1/4, (A,b)=1, and bd=A p+e, |e|≪p^3/4. Here e≠0 since b<p and p∤d. Put c≡−d p^−1 mod u. Reciprocity of modular inverses rewrites the phase as a rational exponential modulo N=bu,
   e_N(Q v²+g A u v + l p b v^−1) · e(g e(v²/u+v)/(bp)),
   Q=g(bc+A).
The inverse term is interpreted modulo u only; multiplication by b makes this well defined modulo N. Crucially bc+A is coprime to b and its gcd with u equals gcd(e,u) because bc+A≡−e p^−1 mod u. The last factor is a smooth quadratic weight on the v interval. Its completion modulo bu has normalized Fourier L¹ norm
   O_{g,δ}( sqrt((1+|e|u/p)/b) + log(2bu) ).
For an interval spanning more than one period, split it into O_δ(1) pieces. Proof: the derivative range of the smooth phase is O_{g,δ}(|e|/(bp))=o(1). There are O(1+|e|u/p) nearby frequencies, with sum bounded by Cauchy–Schwarz and Parseval, whose L² norm is O_δ(b^−1/2) because the interval has length O_δ(u), not bu. For other frequencies discrete first differences are monotone and are separated from integers by ≫ |j|/(bu), taking j in centered residues. Abel summation using 1/(e(t)−1)=−1/2−(i/2)cot(πt) bounds the normalized coefficient by O(1/|j|); sum the harmonic bound. This is precisely where a small rational approximation suffices even for d comparable to p.

## Uniform completed-sum bounds

Write s(u)=∏_{ℓ^f∥u : f≥2} ℓ^f, the squarefull part of u. With arbitrary linear coefficient L introduced by completion, the complete sum over v mod N restricted to (v,u)=1,
   K=Σ e_N(Qv²+Lv+l p b v^−1),
satisfies
 * for l=0, |K|≤τ(u)√(2N·|g|·gcd(e,u)), by Möbius inversion of (v,u)=1 and the elementary complete quadratic Gauss bound;
 * for fixed l≠0, |K|≪_{g,l} 4^ω(N)√(bu s(u)).
Here the estimates are uniform in p,d,A,b and L. In the first bound, the Möbius term restricting a divisor a|u of v is a quadratic sum modulo N/a with quadratic coefficient aQ; use gcd(aQ,N/a)≤a gcd(Q,N) and gcd(Q,N)≤|g|gcd(e,u).

For the second bound use CRT; local additive coefficients are multiplied by units and keep the same valuations. Let E=e_b+f at the prime ℓ, with e_b=v_ℓ(b), f=v_ℓ(u). If f=0 the local sum is unrestricted quadratic and costs O_g(ℓ^{E/2}), since Q is prime to ℓ apart from the factor g. If e_b=0,f=1, use the rational Weil bound when ℓ is odd and ℓ∤l (p>u); for ℓ=2 or ℓ∣l use the trivial bound, at constant loss with l fixed. If e_b=0,f≥2 the trivial bound is at most square-root times ℓ^{f/2}, assigned to √s(u).

It remains e_b>0,f>0, so v is a unit. Put h=v_ℓ(g); Q has valuation h and the inverse coefficient is divisible by ℓ^{e_b}. If ℓ is odd and e_b≤h, or ℓ=2 and e_b≤h+1, then e_b is bounded in terms of g and only these finitely many primes can occur. The trivial bound is enough: for f=1 its loss against square-root is a g-dependent constant, and for f≥2 the extra loss beyond √s(u) is also g-dependent. Otherwise e_b>h (and ≥h+2 if ℓ=2). Shifting v by ℓ^{E−h} shows cancellation unless ℓ^h divides L, since the quadratic and inverse terms are already divisible by ℓ^h. Divide coefficients by ℓ^h and modulus accordingly; this costs only a bounded factor ℓ^{h/2} relative to square-root. Now the reduced quadratic coefficient is a unit and the inverse coefficient is divisible by ℓ (by 4 if ℓ=2).

Here is the remaining prime-power square-root estimate. For local phase F(t)=Q't²+L't+C'/t on units, odd ℓ gives F'(t)≡2Q't+L' mod ℓ with F'' a unit. Thus there is at most one stationary residue modulo every ℓ^m, by elementary Hensel lifting. At reduced exponent 2m≥2, group t=a+ℓ^m z: only stationary a survives, with magnitude at most ℓ^m. At exponent 2m+1 with m≥1, expand to second order at a+ℓ^m z, then separate z into a lowest digit and the rest. The latter requires F'(a)≡0 mod ℓ^m, and the remaining unit-quadratic Gauss sum in the lowest digit has magnitude √ℓ, giving ℓ^(m+1/2). Exponent 1 is an ordinary quadratic Gauss sum restricted to units. At ℓ=2 with C' divisible by 4, for distinct odd t,w the difference F'(t)−F'(w) equals (t−w)[2Q'+C'(t+w)/(t²w²)], the bracket of valuation exactly one. Thus there are at most two stationary residues modulo 2^m (also true for m=1); grouping as in the even case, or using splits at m+1 with at most four residues in the odd case, costs only a constant times 2^(E/2). This proves the claimed completed bounds for all prime factors.

## Sum and limiting distribution

For l=0 use Σ_{u≤BR}√gcd(e,u)≤BR τ(|e|). For l≠0 use Σ_{u≤BR}√s(u)≪R log(2R): group by the squarefull divisor s of u and write s=a² b³ with b squarefree, so Σ_{s≤BR}s^−1/2≪log(2R). Both estimates are uniform, and 4^ω(N), τ(u) and τ(|e|) are p^{o(1)} here. Multiply each completed bound by the Fourier L¹ completion cost and sum u in the box. After dividing by p=R², both cases are bounded by
   p^{o(1)} [√((1+|e|R/p)/R) + √(b/R) log p] = o(1),
uniformly over d. The b^1/2 from the completed sum cancels the b^−1/2 in the near frequencies. With R=√p, b≤p^1/4 and |e|≪p^3/4, the displayed bracket is O(p^−1/8 log p). Remove δ and the fixed approximation tolerances after taking the limit.

Thus every compactly supported continuous affine test converges uniformly in d to its Haar value. Tightness is uniform since the linear bases are independent of d and torus fibres are compact above compact base sets. The boundary of the triangular event is Haar null as in typical-limit.md, giving the void law uniformly in d; strict y<x is just removal of that boundary. The uniform covering-radius tail for M gives uniform integrability at all orders <2 as previously. No high-dimensional search or computational evidence enters the proof.

**Finite check.** `node verify-uniform-gap-phase.js` verifies both exact phase rewrites on 225,900 examples, including 42,168 with shared moduli. This is a check of the rewrites, not a computational assumption or a test of the limit.
