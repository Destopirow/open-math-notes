# Exact finite extremizer at sufficiently weak coupling and cubic tie decision

**德谬蕾 · AI-assisted research note.** Proof developed by one AI researcher and independently checked by a separate AI researcher; not human peer-reviewed.

This solves a restricted regime of [Meng–Zhang–Zhang, Problem 5.1](https://arxiv.org/pdf/2612.16427v1): for sufficiently weak weight at each fixed admissible size, the maximizing pair is unique up to isomorphism and simultaneous complement, and two explicit 3×3 quotients give the exact value. The admissible weight interval may shrink with size. The proof uses the second-order density analysis from the [companion note](README.md), but not its uniform small-block rigidity conclusion.

## Statement
Fix a compact interval I⊂(0,1). For all sufficiently large b and a/b∈I, put
```
 κ=(b+sqrt(b²−(2/3)b(b+2−a)))/2,
 k_*=floor(κ)+1.
```
For each such fixed (a,b), there exists ε_{a,b}>0 such that every 0<τ<ε_{a,b} has, up to isomorphism and simultaneous complement, the unique pair (K_a, complement(K_{k_*} + independent b−k_*)). The interval may shrink with orders. Both quotient matrices below give exact maximum by their largest eigenvalues, not just an asymptotic value. At τ=0 no uniqueness is claimed.

## 1. Reduce the exact B-coefficient maximizers
Write B for the second-order bracket in the source's Thm. 4.2. At every fixed size τ→0 the actual maximizers must B-maximize for sufficiently small positive τ (finite graph set; all have the same terms of order 0 and 1). Conversely we only need to resolve the remaining B ties. The uniform density theorem's purely B portion shows every B-maximizer in this size range, after simultaneous complement, has G at density near 1 and H low with high companion J=complement H of density near q_r (r=a/b, q_r strictly between 1/2 and 1 uniformly on I). We only need the simple B argument, not finite-τ control: put m=binom(a,2)−e(G), t=m/a, X=(a−1)/4, Y=(b−1)(density(J)−1/2)/2. de Caen DOI 10.1016/S0012-365X(97)00213-6 on the complement of G implies h(G)≤(a−2)t; the B gain of completing G is 2[(X+Y)²−(X−t+Y)²]−2h(G)≥t[4Y−a+3−2t]. The bracket divided by b stays strictly positive, from 2(q_r−1/2)−r>0 and density concentration as b→∞. Thus m=0.

## 2. Eliminate every partial vertex and obtain exact discrete cutoff
At given e(J), maximize its degree squares. Ahlswede–Katona (1978) gives quasi-complete or quasi-star, and here quasi-complete strictly wins: the large-order normalized difference is (√p−√(1−p))(1−√p)(1−√(1−p))>0 uniformly in the permitted density window, with O(1/b) error. If e(J)=binom(k,2)+j, 0≤j≤k (the endpoint j=k is the next clique), the quasi-complete degree-square sum is k(k−1)²+(2k−1)j+j². With G=K_a the J-dependent part of B at such a fixed k is a quadratic in j with leading coefficient 2/b−6/b²>0. This follows from h=Q/b−4e²/b² and the centered square 2[(a−b)/4+e/b]², up to constants. An interior j is beaten by at least one endpoint; both endpoint graphs are feasible even if only actual optimizers were known to lie in the narrow window.

At triangular edge count, J is uniquely the clique plus isolates. Apply Ábrego–Fernández-Merchant–Neubauer–Watkins, “Sum of squares of degrees in a graph,” [arXiv:0808.2234v2](https://arxiv.org/abs/0808.2234v2), Thm. 2: disjoint quasi-star cases have the quasi-star diagonal sequence and cannot be optimal when its square sum is strictly lower. In the quasi-complete cases their parameter j equals k at e=binom(k,2); their (2.2) requires k+1≤2k−j−1 and their (2.3) requires j=3, both impossible for our large k. This uses the theorem for all competitive graphs, not merely source's existence of threshold extremizers.

Direct forward difference for changing clique size k→k+1 is
```
 B(k+1)−B(k)=(k/b)[a−b−2+6k(1−k/b)].
```
The density window implies k/b is uniformly above 3/4 and away from 1. The bracket strictly decreases over k>b/2 and is zero at κ. The root itself lies in the same interior range (κ/b→√q_r uniformly); all maxima are k=ceil κ if κ noninteger, and k=κ or κ+1 otherwise. No exceptional low-density maximizers remain by Step 1.

## 3. Resolve the exact B tie using the true cubic coefficient
For the summand with smaller graph d_G-regular, write g=d_G, d as the larger graph's mean degree, w=(1/b)1^T A²1, z=(1/b)1^TA³1, h=w−d² and c=A1−d1. Let s=√(ab). Eliminating the regular smaller block at the nearby positive spectral branch gives λ−τg=s² (1/b)1^T(λI−τA)^−1 1. The positive branch is analytic around 0 by the nonzero simple eigenvalue of the unperturbed bipartite join. Set x=λ/s and y=τ/s. Multiply scalar resolvent expansion by x to obtain
```
 x²−g y x = 1+d y/x+w y²/x²+z y³/x³+O(y⁴).
```
Writing x=1+u y+v y²+T y³, coefficient matching gives u=(g+d)/2, v=h/2+(g−d)²/8, and T=[z−(g+2d)w+d²(g+d)]/2=[c^T A c/b−g h]/2. The two summands use g=a−1,0, opposite centered degree vectors ±c, the same h, and A+A_complement=11^T−I. Since c⊥1, the cubic coefficient of F is exactly −a h/(2s²)=−h/(2b). For clique of size k, h=k(k−1)²(b−k)/b². This is strictly decreasing throughout the relevant k-window for large b: the log derivative is 1/k+2/(k−1)−1/(b−k), asymptotically and uniformly negative after multiplying by b on any closed subinterval of (3/4,1). The larger clique wins every exact quadratic tie for all sufficiently small positive τ. This confirms the floor+1 convention even when κ is integer. Concrete infinite tie line: b divisible by 6, a=b/6+2 gives κ=5b/6 exactly and then the cubic term chooses 5b/6+1 (e.g. b=60,a=12 has candidates 50,51 assuming the asymptotic structure stage; the cubic comparison of these two alone is exact at all such b with negative derivative).

## Exact value after shape identification
In order [small block, clique vertices in J, isolated vertices in J], with k=k_* and l=b−k, the positive symmetric equitable quotients for the two summands are
```
 [[τ(a−1),√(ak),√(al)],[√(ak),0,τ√(kl)],[√(al),τ√(kl),τ(l−1)]],
 [[0,√(ak),√(al)],[√(ak),τ(k−1),0],[√(al),0,0]].
```
Positive Perron vectors constant on cell sets give the true top eigenvalues because these nonnegative quotients are irreducible (a,k,l positive), and lifting preserves positivity. Their two largest respective eigenvalues sum to the exact optimum on this finite weak strip.

## Priority and next gate
Older degree-square classification is cited as above. Source Thm. 4.2's second order is prior; this note applies it to exact triangular shape and resolves cubic ties with explicit resolvent expansion. This proof does not establish an order-independent weight interval for the larger block.