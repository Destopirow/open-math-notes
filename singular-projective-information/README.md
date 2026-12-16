# Same-stratum strict ascent for singular binary projective Shannon information

**Theorem.** Let $\rho$ and $\sigma$ be two density operators on a finite-dimensional Hilbert space, with strictly positive priors $p$ and $q=1-p$. Their Shannon mutual information as a function of an ordered orthonormal measurement basis is $C^1$, including for singular states and bases with zero-probability outcomes. If a basis is stationary in the **ambient basis manifold** but is not globally optimal among such bases, there is a two-vector rotation preserving its conditional zero-probability pattern locally and having strictly positive second derivative of the information. In particular there are no nonglobal local maxima in the ambient problem.

**中文摘要。** 对两个可能奇异、甚至存在共同零空间的量子态，在所有正交基上最大化 Shannon 互信息。若某个基在整个基空间中是驻点但不是全局最优，就总能只旋转其中两个基向量，在不改变哪些条件概率为零的前提下，让互信息严格二次上升。新增的是含零概率的边界情形；不主张任意固定分层内的驻点性质，也不推广到一般 $f$ 散度。

This gives the binary Shannon (weighted Jensen–Shannon) case of [Salazar, Question 12.2](https://arxiv.org/html/2609.27767#S12.SS2). Salazar's Theorem 8.2, Corollary 8.3 and §9 already treat faithful states, nonfaithful states at bases with all likelihoods positive, and the planar qubit question, respectively. [Wang, Wang, Hou and Chen, arXiv:2609.27992v3, Supplement S3](https://arxiv.org/html/2609.27992v3) classify singular **global** optima. The additional scope here is a strict within-pattern ascent at nonglobal **ambient-critical boundary bases**, including bases with vectors in the common nullspace. We do not claim new optimizer uniqueness results.

**Separate follow-up problem.** [PMB-001 in Salazar’s public Pudim MathBench](../pmb-001-integer-iteration/README.md) concerns integer iteration, not Question 12.2. Its eventual-bound deduction uses three pinned public OpenAI results. Those dependencies do not apply to the binary Shannon proof below.

## Score and regularized derivative

For a basis $e_i$, write $a_i=\langle e_i,\rho e_i\rangle$, $b_i=\langle e_i,\sigma e_i\rangle$, $m_i=pa_i+qb_i$, and $t_i=pa_i/m_i$ if $m_i>0$. At an outcome with $m_i=0$, assign $t_i=p$. With $T=\sum_i t_i|e_i\rangle\langle e_i|$, the information is the maximized diagonal log score. The underlying score function
$$
\Phi(T)=H(p)+p\,\mathrm{Tr}(\rho\log T)+q\,\mathrm{Tr}(\sigma\log(I-T))
$$
is concave on $0<T<I$; see [Jo, Proposition 4.1 and §4](https://arxiv.org/html/2609.19003#S4). Here logs are natural and the information at boundary scores is the limiting finite value. Holding the basis fixed, each diagonal score is optimized separately by its posterior $t_i$; zero-mass outcomes contribute zero.

In local basis coordinates, a vanishing $a_i$ implies $\rho e_i=0$, and $a_i$ has zero first derivative and grows at most quadratically; likewise for $b_i$. More quantitatively, $|\nabla a_i|=O(\sqrt{a_i})$ and $|\nabla b_i|=O(\sqrt{b_i})$ by expressing each as a squared norm. Hence the contributions of $a_i\log a_i$, $b_i\log b_i$, and $m_i\log m_i$ are $C^1$, with derivative zero at the respective zeros. This proves ambient differentiability even when both likelihoods vanish at an outcome.

Set $T_\varepsilon=\varepsilon I+(1-2\varepsilon)T$ for $0<\varepsilon<1/2$. Let $G_\varepsilon$ be the derivative of $\Phi$ there, using the trace pairing in the chosen basis. Its entries are
$$
(G_\varepsilon)_{ij}
 =p\rho_{ij}\log^{[1]}(t_i^\varepsilon,t_j^\varepsilon)
  -q\sigma_{ij}\log^{[1]}(1-t_i^\varepsilon,1-t_j^\varepsilon),
 \qquad t_i^\varepsilon=\varepsilon+(1-2\varepsilon)t_i ,
$$
where $\log^{[1]}(x,y)$ is $(\log x-\log y)/(x-y)$ for $x\ne y$ and $1/x$ for $x=y$. The limit $G=\lim_{\varepsilon\downarrow0}G_\varepsilon$ is finite entrywise. Indeed a divergence in the first logarithm requires an index of score zero, whose entire $\rho$ row and column vanish. For the second logarithm, the analogous score is one and the row and column of $\sigma$ vanish. Both rows and columns vanish for a zero-mass outcome.

For a skew-Hermitian rotation $K$, differentiating the information in the angular direction gives $\mathrm{Tr}(G[K,T])$. To justify the fixed-score derivative, at positive likelihoods differentiate the optimized scalar score; the posterior derivative cancels by diagonal optimality. At a zero likelihood its first derivative is zero, so it contributes zero, exactly as with the regularized fixed scores. At a zero-mass outcome both first derivatives are zero. Equivalently, the fixed-score derivative is $\mathrm{Tr}(G_\varepsilon[K,T_\varepsilon])$, which tends to the asserted expression. Thus at ambient stationarity, testing all real and imaginary two-vector rotations gives $G_{ij}=0$ for scores $t_i\ne t_j$.

The score-zero block of $G$ is $-q\sigma$ compressed to that block, hence negative semidefinite. The score-one block is the positive semidefinite compression of $p\rho$. Every diagonal entry in an interior-score block is zero by score optimality (also at zero-mass outcomes).

## Either a global optimum or a rotation inside the stratum

If every interior block of $G$ vanishes, use concavity at $T_\varepsilon$ for any $0<X<I$ and pass to the limit:
$$
\Phi(X)\le \Phi(T)+\mathrm{Tr}(G(X-T))\le\Phi(T).
$$
The second inequality uses the two endpoint signs: on the score-zero block $X\ge0$, and on the score-one block $X-I\le0$. Cross-block entries of $G$ vanish by stationarity. Regularizing the diagonal scoring operator of any comparison basis and taking its limit proves that the original basis is globally optimal.

Otherwise an interior block has a nonzero entry $G_{ij}$ for $i\ne j$ at a common score $0<t<1$. Both outcomes have positive mass, since every zero-mass row vanishes. At an equal score,
$$
G_{ij}=\frac{p}{t}\rho_{ij}-\frac{q}{1-t}\sigma_{ij}.
$$
Rotate only $e_i,e_j$, choosing phase so that the directional real part of this entry is $|G_{ij}|$. The fixed score $t$ on both vectors leaves the scoring operator $T$ unchanged. For the rotated first outcome, the derivative of $pa_i-tm_i$ is $2t(1-t)|G_{ij}|$; the second has the negative derivative. Reoptimizing the two scores adds exactly
$$
m_i(\theta)D_{\rm KL}(\operatorname{Bern}(t_i(\theta))\|
 \operatorname{Bern}(t))
+m_j(\theta)D_{\rm KL}(\operatorname{Bern}(t_j(\theta))\|
 \operatorname{Bern}(t)).
$$
The scalar KL Taylor expansion therefore yields
$$
I''(0)=4t(1-t)|G_{ij}|^2\left(\frac1{m_i}+\frac1{m_j}\right)>0.
$$
Both likelihoods under both states are positive at each of the two rotated outcomes and remain positive locally. All other outcomes are unchanged. Hence the rotation stays in the same zero-pattern stratum. The argument works in the full ambient basis space even with a common nullspace; it does not identify a compressed ambient basis with a basis of the joint support.

For a concrete boundary example, take $p=q=1/2$,
$$
\rho=\operatorname{diag}(1/2,1/4,1/4)+(E_{23}+E_{32})/8,
\qquad \sigma=\operatorname{diag}(0,1/2,1/2).
$$
The coordinate basis has scores $(1,1/3,1/3)$ and is ambient-critical; the $2$–$3$ entry of $G$ is $3/16$. Rotating those two vectors gives $I''(0)=1/6$ and leaves $\sigma$'s first likelihood zero. Adding a common null coordinate gives the same example with zero total mass at an outcome.

The theorem concerns rank-one orthonormal-basis measurements and ordinary ambient stationarity, not stationarity only after restricting to an arbitrary stratum. It uses no numerical tests or assumptions from unpublished proofs. Developed with publicly accessible GPT-6.3 Astra and independently reviewed; not peer reviewed.

Keywords: binary accessible information, singular quantum states, projective landscape, Salazar Question 12.2, stratified strict ascent, weighted Jensen–Shannon, common nullspace, 量子互信息, 奇异态, 分层严格上升.
