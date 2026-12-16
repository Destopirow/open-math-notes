# The original-affinity finite-lag bound in Ohga–Ito–Kolchinsky

This note gives an explicit bridge from the short-time bound of [Ohga–Ito–Kolchinsky, Phys. Rev. Lett. 131, 077101 (2023)](https://doi.org/10.1103/PhysRevLett.131.077101) to their [Supplement, §C, Eqs. (S37)–(S38)](https://journals.aps.org/prl/supplemental/10.1103/PhysRevLett.131.077101/Supplemental_Material_ver3.pdf#page=5), also in [arXiv:2303.13116v4](https://arxiv.org/html/2303.13116v4). The ingredients are old: [Van Vu–Vo–Saito (2024), App. A, Eq. (A2)](https://arxiv.org/pdf/2305.18000v3#page=5) already use the same semigroup identity; the stronger propagated-energy estimate below is also a direct consequence of [Arlinskiĭ–Zagrebnov, Eq. (2.2) and Thm. 2.7](https://arxiv.org/html/0810.3072v1#S2). The contribution is to apply these ingredients to the specified original-affinity question, not a new abstract operator estimate.

## Exact form of (S38)

Let $L$ be the generator acting on real observables of a finite time-homogeneous continuous-time Markov chain with stationary law $\pi$. Thus $L_{ij}$ is the rate $i\to j$ for $i\ne j$, and $L=R^\mathsf{T}$ in Ohga–Ito–Kolchinsky's notation. Write $P_t=e^{tL}$ on $L^2(\pi)$ and $\langle u,v\rangle_\pi=\sum_i\pi_i u_i v_i$ for real vectors. On the closed support of $\pi$, consider original simple directed cycles $c$ of length $n_c\ge3$, with
$
 F_c=\sum_{i\to j\in c}\log\!\frac{L_{ij}}{L_{ji}},\qquad
 K=\max_c \tanh(|F_c|/(2n_c))\cot(\pi/n_c).
$
For bidirectionally supported rates the absolute value in the maximum is equivalent to the source's signed maximum because the reversed cycle is also included. An empty cycle set has no maximum in the original statement; we use $K=0$ for the undivided statement. The one-way edge convention is addressed separately below. If $\pi$ has zeros, stationarity and nonnegative off-diagonal rates imply there are no exits from its support. Using the larger maximum over the full original generator, when defined, can only weaken the bound.

Set $C_{ba}(t)=\langle a,P_t b\rangle_\pi$, $D_t(a)=C_{aa}(0)-C_{aa}(t)$ and $E_t(a)=\|a\|_\pi^2-\|P_t a\|_\pi^2$. For all real $a,b$,
$
 |C_{ba}(t)-C_{ab}(t)|\le K\sqrt{E_t(a)E_t(b)}. \tag{1}
$
In particular, for $t>0$ and $D_t(a),D_t(b)>0$, the exact ratio in (S37) satisfies
$
 |\chi_{ba}^{t}|=
 \frac{|C_{ba}(t)-C_{ab}(t)|}{2\sqrt{D_t(a)D_t(b)}}\ \le K\le\max_c |F_c|/(2\pi).
$
The right-hand side uses the **original** rates, not the sampled transition probabilities. If $K>0$, the first inequality of (S38) is strict at every fixed positive lag with both denominators positive. If $K=0$, it is equality wherever the ratio is defined. A zero denominator means the ratio is undefined, though the numerator vanishes.

## Proof

Writing $L^*$ for the stationary adjoint and $d(u)=-\langle u,Lu\rangle_\pi$, the short-time Ohga–Ito–Kolchinsky bound, Eq. (3) with Eqs. (4)–(6), reads
$
 |\langle u,(L-L^*)v\rangle_\pi|\le 2K\sqrt{d(u)d(v)}.
$
The quadratic form is $d(u)=\tfrac12\sum_{i\ne j}\pi_iL_{ij}(u_j-u_i)^2$. If it vanishes, $u$ is constant on every edge with positive stationary traffic, so $Lu=L^*u=0$ on the support. This justifies the undivided short-time inequality also at zero energy.

Differentiating $P_s^*P_{t-s}$ with respect to $s$ gives $P_s^*(L^*-L)P_{t-s}$; evaluating its endpoint difference gives
$
 P_t-P_t^*=\int_0^t P_s^*(L-L^*)P_{t-s}\,ds .
$
This is the observable-generator version of the identity already used by Van Vu–Vo–Saito. Apply the instantaneous inequality to $P_s a,P_{t-s}b$ and Cauchy–Schwarz in $s$. The integrals are evaluated exactly by
$
 -\frac{d}{ds}\|P_s a\|_\pi^2=2d(P_s a),\qquad
 \int_0^t d(P_s a)\,ds=\tfrac12E_t(a).
$
The resulting estimate is (1). Expanding a squared norm gives the exact conversion
$
 2D_t(a)=E_t(a)+\|a-P_t a\|_\pi^2.
$
If $D_t(a)>0$, then $P_t a\ne a$, so $E_t(a)<2D_t(a)$; if $D_t(a)=0$, both nonnegative terms on its right vanish. The remaining affinity inequality follows from $\tanh x\le x$ and $\tan y\ge y$. This proves the sign, constants and normalization without normality or irreducibility.

For clarity, $D_t(a)$ is half the expected squared stationary increment of $a$. At any positive time it vanishes precisely if $a$ is constant on each closed communicating class carrying positive stationary mass: uniformization makes the transition probability along any finite path in such a class strictly positive at each positive lag. Constants on different classes need not agree. The equality statement in (S38) does **not** say that a zero cross-correlation difference at one fixed positive lag implies reversibility.

The abstract result underlying (1) can be identified directly. On the complexified $L^2(\pi)$, applying the short-time bound to the real and imaginary parts of $f$ gives $|\operatorname{Im}\langle f,-Lf\rangle|\le K\,\operatorname{Re}\langle f,-Lf\rangle$. The finite matrix $-L$ is maximal sectorial of angle $\arctan K$; its resolvent exists at positive shifts by accretivity and finite-dimensionality. Arlinskiĭ–Zagrebnov then give $2|\operatorname{Im}\langle f,P_t f\rangle|\le K(\|f\|^2-\|P_t f\|^2)$. Balancing the two energies by reciprocal rescalings of the real and imaginary parts yields (1), with the zero-energy case by a scaling limit. Neither this implication nor the real-variable Duhamel identity is claimed as novel.

## One-way edges, explicitly interpreted

If (S38) is interpreted to permit a positive forward rate with zero backward rate on a circuit, assign $+\infty$ to that oriented cycle affinity and take $\tanh(+\infty)=1$. The short-time ingredient for this convention follows directly from the old cycle argument rather than from adding reverse edges, which could change the cycle set.

On the stationary support orient each positive net-current edge $e:i\to j$ and write $\mathcal T_e=\pi_iL_{ij}$, $J_e=\mathcal T_e-\mathcal T_{-e}>0$, $A_e=\mathcal T_e+\mathcal T_{-e}$. Conservation decomposes these $J_e$ into positive weights $J_c$ on simple directed cycles, such that $J_e=\sum_{c\ni e}J_c$; this uses only the original forwards. For complex $f$, the imaginary generator form sums $J_e\,\operatorname{Im}(\bar f_i f_j)$. Along a cycle the absolute sum of $\operatorname{Im}(\bar f_i f_j)$ is twice the absolute signed polygon area and is bounded by its perimeter squared divided by $2n_c\tan(\pi/n_c)$, as in Ohga–Ito–Kolchinsky Eq. (15) and supplement. The perimeter squared is at most
$
 \left(\sum_{e\in c}\frac{A_e}{J_e}|f_i-f_j|^2\right)
 \left(\sum_{e\in c}\frac{J_e}{A_e}\right).
$
For finite affinity $F_c=2\sum_{e\in c}\operatorname{artanh}(J_e/A_e)$, because the stationary factors cancel cyclically in the logarithm. Concavity of $\tanh$ on $[0,\infty)$ gives $\sum J_e/A_e\le n_c\tanh(F_c/(2n_c))$. The same estimate is immediate if any $J_e/A_e=1$ and hence $F_c=+\infty$. Multiplying by $J_c$ and summing yields $|\operatorname{Im}\langle f,Lf\rangle|\le (K/2)\sum_{e:J_e>0}A_e|f_i-f_j|^2\le K\,d(f)$, with the complex Dirichlet form $d(f)=-\operatorname{Re}\langle f,Lf\rangle$. Balancing the real and imaginary parts gives the same instantaneous bound and completes the separate extension. There are no artificial reverse cycles.

## Prior finite-lag statements and a check

[Van Vu–Vo–Saito (2024), Eqs. (14)–(15)](https://arxiv.org/html/2305.18000v3#S3.SS2) use the same ratio but bound it by affinities of $e^{tL}$; their equality examples do not contradict strictness for the original $K$. Their published [reference note 68](https://journals.aps.org/prresearch/abstract/10.1103/PhysRevResearch.6.013273) proposes a separate comparison of maximum coarse and original cycle affinities, which is not needed or implied by this proof. [Liang–Pigolotti, 2308.14497v3, Eqs. (22)–(23)](https://arxiv.org/html/2308.14497v3) use a cross-correlation-sum denominator or a bound by sums of affinities. The original bound on a graph which is just one bidirectional cycle is already implicit in combining their Eq. (23) with Van Vu–Vo–Saito Eq. (14): the coarse cycles have no more vertices, and $\tanh(F/(2n))\cot(\pi/n)$ increases with both $F\ge0$ and $n\ge3$. This follows by writing it as $F/(2\pi)$ times the two decreasing-argument ratios $\tanh x/x$ and $y/\tan y$ with $x=F/(2n),\,y=\pi/n$. This does not apply to arbitrary multicyclic generators. [Ma–Zhang–Gu, 2611.38858v1 §II.4 Eq. (24)](https://arxiv.org/html/2611.38858v1) and [Raux–Maier–Seifert, 2608.03619v2](https://arxiv.org/html/2608.03619v2) give finite-lag entropy-production bounds, not (S38).

For the standard uniform three-state ring with forward rate 2 and reverse rate 1, take the cosine and sine modes. Write $\lambda=9/2$, $\omega=\sqrt3/2$, $r=e^{-\lambda t}$ and $\theta=\omega t$. Then $D_t=(1-r\cos\theta)/2$, $E_t=(1-r^2)/2$ for both modes, the absolute numerator is $r|\sin\theta|$, and $K=\omega/\lambda$. The bound (1) reduces to $|\sin(\omega t)|\le(\omega/\lambda)\sinh(\lambda t)$. The ratio tends to $K$ as $t\downarrow 0$; uniform slowing of all rates leaves $K$ unchanged, so there is no strictly smaller universal coefficient based only on $K,t$ over this class. Conversely the same irreversible generator gives symmetric $P_t$ at $t=\pi/\omega$, illustrating why vanishing correlations at a single lag do not establish reversibility.
