# Random prefix-product occupancy and terminal coset mixing in finite groups

Let H be an arbitrary finite group of order n, let D=[H,H], let d_0=|D|, and let π:H→Q=H/D. Draw a uniformly random permutation X_1,…,X_n of the elements of H and multiply left-to-right, P_t=X_1⋯X_t. The element τ=∏_{x∈H}π(x) of the abelian group Q is deterministic. Write N=|{P_1,…,P_n}| and N_0=|{P_1,…,P_{n-1}}|.

**Occupancy.** Uniformly over all such H, for every η>0,
E N=(1−e^(−1))n+O_η(n^η), and Var N=O_η(n^(1+η)).
For fixed distinct deterministic targets (allowed to depend on H and n), the numbers of visits before n converge jointly to independent Poisson(1) variables, uniformly. The corresponding fixed joint limit in disjoint deterministic time cells in {1,…,n−1} of normalized cardinalities tending to λ_j is independent Poisson(λ_j) for the target-cell pairs; a target may be repeated in disjoint cells. The empirical law of site visit counts (with or without the last visit) converges in probability in total variation to Poisson(1).

**Terminal law.** Put q=√(4/5). For n≥64,
sup_g |P(P_n=g)−1_{π(g)=τ}/d_0|≤q^⌊n/32⌋.
The TV distance is at most (d_0/2)q^⌊n/32⌋ because the probability is zero off that coset exactly. In particular finite exceptions aside, the estimate itself implies positivity throughout the coset; the support theorem in all orders is due to Dénes–Hermann. This is not generally an exact uniform law; D_4 of order eight has 18816 and 21504 permutations at the two coset points.

## 1. A swap lemma uniform in the order and the group

Let ρ be an irreducible unitary representation of dimension k≥2 and write M(a,b)=(ρ(ab)+ρ(ba))/2. For a,b uniform and independent in H,
E[MM*]=(I+Eρ(aba⁻¹b⁻¹))/2=(1+k⁻²)I/2≤(5/8)I.
Indeed the cross terms are ρ([a,b]) and its adjoint. Averaging over a gives tr(ρ(b))ρ(b)*/k; entry orthogonality then gives I/k². This is the matrix form of the classical Frobenius commutator identity. For a nontrivial linear character χ, the analogous scalar W(a,b)=(χ(a)+χ(b))/2 has E|W|²=1/2 by vanishing of Eχ.

When revealing disjoint pairs of positions of a uniform permutation, the ordered values of the next pair are uniform over distinct entries of the remaining S, conditional on the already revealed pairs. Until m≤⌊n/32⌋ pairs have been selected, |S|≥15n/16. This pair law is the iid full-group law conditioned on entering S twice and being distinct, an event of probability |S|(|S|−1)/n²≥885/1024 for n≥64. For positive semidefinite A, E[A|E]≼E[A]/P(E). Thus E[MM*|previous pairs]≼(3/4)I (indeed 640/885), and E[|W|²|previous pairs]≤3/4. Using the weaker 4/5 in both places, set q=√(4/5).

Now take m *consecutive disjoint adjacent* pairs inside one block. Expose the full skeleton: all other positions plus the unordered pairs at these positions. Conditional on this skeleton the orientations are independent fair bits; the conditional expectation of the block matrix is L M_1⋯M_m R, where the side factors L,R are unitary. In the outer expectation the paired positions alone have the original marginal without-replacement law, not a law conditional on all the outside entries. In particular
E||M_1⋯M_m||_HS²≤k q^(2m),
by conditioning on the first j−1 ordered pairs in tr(A_j M_j M_j* A_j*) for A_j=M_1⋯M_{j−1}. Consequently, even against a skeleton-measurable unitary V,
E|tr(V L M_1⋯M_m R)|≤k q^m.
Other skeleton-measurable trace factors are bounded by dimension. For a scalar exchange (one position from each of two distinct blocks), the corresponding product of W factors has E|∏W_j|≤q^m, again by squared moments and sequential revelation. This does not claim conditional mixing for every fixed skeleton.

## 2. Long blocks: uniform, or uniform subject to the quotient conservation

For 0<t_1<⋯<t_r<n, write U_j for the products of the r+1 consecutive nonempty blocks cut by these times, including the free tail. A prefix specification P_{t_j}=a_j is the ordered block specification U_j=a_{j−1}⁻¹a_j for j≤r, a_0=1. Assume every block has length ≥h, and take m=min(⌊h/2⌋,⌊n/32⌋).

Fourier inversion at an H^r target uses tensor-product irreducibles of dimensions k_1,…,k_r. Any frequency with a factor of dimension ≥2 has expected absolute conditional trace contribution at most (∏k_j)q^m by the internal swaps of §1 in that block. Any nontrivial frequency with only linear characters has a nontrivial factor χ; exchange m positions of its block with m positions of the free tail. Conditional on the resulting skeleton, inside the product of these characters one obtains ∏(χ(a)+χ(b))/2 times a phase, so its expectation has modulus ≤q^m. The inversion coefficient ∏k_j/n^r and the identity ∑(∏k_j)²=n^r show that the *total* nontrivial pointwise contribution has modulus ≤q^m. Thus P(U_1=u_1,…,U_r=u_r)=n^(−r)+O(q^m), with absolute constant one.

Prescribing all r+1 blocks gives the same pointwise bound against the uniform law on tuples satisfying ∏π(U_j)=τ. All equal linear characters have exactly the same deterministic coefficient under the two laws, and only these survive for the reference law: its first r entries can be generated independently uniformly in H with the last entry uniform in the resulting coset. If characters χ_i,χ_j differ, swap across those two blocks. Each pair factor is a phase times W for χ_i/χ_j, by factoring χ_j(a)χ_j(b) from the switched average. Internal high-dimensional frequencies are handled as before. For the whole product alone apply internal swaps with m=⌊n/32⌋; the linear Fourier sum is exactly 1_{π(g)=τ}/d_0. This proves terminal mixing.

## 3. Arbitrary block sizes: an interior reservoir with a quotient constraint

Let J index a longest block of length b≥n/(r+1) and let m_b=min(⌊b/2⌋,⌊n/32⌋). If J is the free tail, leave all its positions and one position in each constrained block unexposed. Conditional on all other positions, reveal the r distinguished positions in order. Each required product fixes at most one group element for that position: solving LxR=u gives x=L⁻¹uR⁻¹. At every revelation there are at least b+1 possible entries. This gives the upper bound (b+1)^(−r).

If J is constrained, let E be the specified actual products of the other r−1 constrained blocks and B be U_J=u_J. Let F be the tail-quotient condition π(U_{r+1})=τ(∏_{j≤r}π(u_j))⁻¹. Then B∩E⊂F, while on E∩F the reservoir's projected product equals π(u_J). This uses multiplication only in Q, and is unaffected by an interior location of J. Condition on the entire outside and the internal pair skeleton of J. Both E and F are measurable. Conditional inversion of the point U_J=u_J has linear part 1_{π(U_J)=π(u_J)}/d_0. The expected sum of the absolute high-dimensional trace errors, with the inversion normalization, is at most q^m_b by §1. Multiplication by an indicator of E∩F can only decrease this L¹ bound. Therefore
P(B∩E)≤(1/d_0)P(E∩F)+q^m_b.
For the reveal estimate of P(E∩F), leave the reservoir and one position in *each* of the other blocks unexposed, including the tail. The r−1 exact constraints fix single values; the tail quotient fixes one coset, leaving at most d_0 values. Thus P(E∩F)≤d_0/(b+1)^r. Both reservoir cases yield
P(U_j=u_j for j≤r) ≤ ((r+1)/n)^r+q^m_b.
There is no deterministic identity recovering any block product in H from the other blocks.

## 4. Occupancy

For a set A of d fixed targets let Y_A count visits before n. Let R=ceil(3 log n/loglog n), h=ceil(256(R+1)log n); restrict to n large enough that h≤n/32. Of the increasing r-tuples of times (1≤r≤R+1), at most (r+1)h binom(n−1,r−1) have a gap <h, including the first and last gap: for given gap position and positive gap δ, the exact number of positive compositions of n with that prescribed gap is binom(n−δ−1,r−1).

For each order, sum the long-block estimate over d^r target assignments at each tuple. The long-block error is at most (dn)^r q^⌊h/2⌋. For the short tuples, the error versus the baseline n^(−r) is at most
(r+1)r h d^r ((r+1)^r+1)/(n r!) + (dn)^r q^min(⌊n/(2(r+1))⌋,⌊n/32⌋).
Summing long and exponential reservoir errors over r≤R+1 gives o(n^(−2)); in the long case −log q>0.11 and h/2≥128(R+1)log n−1, and in the reservoir case n/R≫R log n. Summing the remaining errors gives n^(−1)exp(O_d(log n/loglog n)), using (r+1)^r/r!≤e^(r+1). The total baseline error replacing d^r binom(n−1,r)/n^r by d^r/r! is O_d(1/n) by 1−∏_{i=1}^r(1−i/n)≤r(r+1)/(2n). The two adjacent Bonferroni sums then sandwich P(Y_A=0), with exponential-series remainder n^(−3+o(1)). Thus, uniformly for d fixed,
P(Y_A=0)=e^(−d)+O_d(n^(−1)exp(O_d(log n/loglog n))).

Applying d=1 and d=2 to indicators of unvisited sites gives the mean and variance of N_0; N−N_0∈{0,1} preserves the displayed bounds (for variance use the elementary sum-variance inequality). For fixed mixed factorial moments, requiring target/time-cell membership gives the independent reference moments: distinct prescribed times contribute n^(−r)+o(n^(−r)) each; short tuples contribute o(1) in total by the preceding bounds at fixed r, and repeated times in different count categories cannot occur. Removing repeats from the reference count costs O(n^(r−1)); endpoints of disjoint cells need only their normalized cardinalities. The usual factorial-moment criterion gives the stated independent Poisson limits. Uniformity follows by applying the same bounds along every sequence of groups and targets. For any fixed k, the average of the indicators that a group's site count is k has mean tending to the Poisson probability and variance tending to zero by the two-site limit. The mass of counts above K is deterministically at most 1/K since the mean histogram count is ≤1. This gives empirical TV; the final visit changes that histogram by at most 1/n. If d_0→∞ the terminal estimate also lets one include time n in fixed-target limits; in general one cannot (already the abelian terminal value is fixed).

## Prior and scope

Lev's original expected-distinct-count conjecture is abelian (author DVI https://math.haifa.ac.il/seva/Papers/permute.dvi pp. 1, 3 and EJC 27 (2006), DOI 10.1016/j.ejc.2005.03.003); Berend–Mamana–Robinson https://arxiv.org/html/2612.22191v1 Eq. (1.1) and Theorem 2.1 are abelian. The already established abelian analysis supplies the occupancy combinatorics; what is specific here is an all-group matrix contraction and interior-reservoir compensation, and its terminal distribution consequence. Berend–Mamana J. Algebraic Combin. 54 (2021), DOI 10.1007/s10801-020-00999-4 study consecutive *entries*, not cumulative products. Dénes–Hermann Ann. Discrete Math. 15 (1982), DOI 10.1016/S0304-0208(08)73257-2 establish full product *support*. Müyesser–Pokrovskiy (https://link.springer.com/article/10.1007/s00222-025-01328-x) and Javaheri (https://arxiv.org/abs/2511.19285v2) concern existence of suitable orderings/extension, not typical prefix occupancy. The iid commutator identity and binary-product Fourier viewpoint are classical; Amir et al. https://doi.org/10.1002/rsa.70037 and Dixon https://doi.org/10.37236/818 use independent choices with selected factors/cubes, a different law. No group classification, CLT, variance constant, or same-model prior quantitative law is assumed.