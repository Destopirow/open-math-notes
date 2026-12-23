# Radial Gaussian inverse stability: sharper finite-moment bounds and sharp cubic rigidity

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The three statements below received separate independent AI proof reconstruction. They have not undergone human peer review. They extend [the earlier finite-moment stability notes](https://github.com/Destopirow/open-math-notes/blob/d21a18e091298c3cdeb54e0df32d98397c404673/gaussian-radial-finite-moment-stability/README.md). Distinguish the observation experiments; none of the statements is a finite-sample statistical result.

## Setup

Let real symmetric covariance matrices satisfy $aI\leq\Sigma,\Sigma'\leq BI$, where $0<a<B$. The observed population variable at a fixed force $b\in\mathbb R^n$ is $R_b=\|X\|^2$, $X\sim N(\Sigma b,\Sigma)$. Let $\eta\in[0,1]$ bound every specified raw-moment difference. Constants depend on the fixed menu, dimension and spectral box.

A successful force menu means that its quadratic functionals $D\mapsto b_j^TDb_j$ do not all vanish on any nonzero real symmetric matrix with spectrum paired under sign reversal. See [the paired-spectrum force criterion](https://github.com/Destopirow/open-math-notes/blob/75dea2b461f98de359108eccfc3ce92854cb7121/gaussian-radial-tilt-paired-spectrum/README.md). In particular, for equal-rank orthogonal projectors $P,Q$, compactness yields
$$
\|P-Q\|_F\le C\max_j |b_j^T(P-Q)b_j|.
$$
The earlier criterion is used as a prerequisite.

The normalized radial cumulants define the polynomial functional
$$
 L_b(x^k)=\operatorname{tr}\Sigma^k+k b^T\Sigma^{k+1}b,\quad k\ge1;
\qquad
 L_b(f)=\operatorname{tr} f(\Sigma)+\sum_\lambda \lambda^2 b^TP_\lambda b\, f'(\lambda).
$$
Importantly, $L_b(1)=n$ is known exactly. These formulas follow from the Gaussian log-MGF derivative as in the preceding notes; the normalized cumulants of fixed order are uniformly Lipschitz polynomial transforms of the measured raw moments on this bounded model class.

## I. No additional zero force: 4n−1 moments, exponent $1/(4n-1)$

**Theorem.** For $n\ge2$, a successful fixed menu and the first $4n-1$ raw moments at each force suffice for
$$
 \|\Sigma-\Sigma'\|_F\le C\eta^{1/(4n-1)}.
$$
This is a sufficient moment count and exponent, not asserted optimal.

**Proof.** Let $s\le2n$ be the number of distinct union spectral nodes in $[a,B]$. Split their sorted union into clusters at gaps greater than $\rho$. For each cluster choose a smooth cutoff $\psi$ constant one at its nodes and zero at other nodes, with transitions on scale $\rho$; derivatives of order $j$ are $O(\rho^{-j})$. All derivatives vanish at nodes where the cutoff is constant. Direct Hermite interpolation in both values and derivatives at the $s$ nodes uses degree at most $2s-1\le4n-1$; no condition at zero is needed, since the constant functional cancels exactly. Repeated-node divided differences are bounded by derivative suprema, so the resulting polynomial coefficient norms are $O(\rho^{-(4n-1)})$, even when within-cluster gaps tend to zero.

The functional difference of the interpolated cutoff is the exact integer difference of cluster ranks. Take $\rho=K\eta^{1/(4n-1)}$ with fixed sufficiently large $K$ and small positive $\eta$. Then its magnitude is below $1/2$, hence the ranks agree. Now use a primitive $h$ with $h'=\psi/x^2$ on the positive box. The primitive is uniformly Lipschitz, and its interpolant's coefficient bound improves by one derivative order to $O(\rho^{-(4n-2)})$. For the cluster projectors $P,P'$, its functional difference equals
$$
 \operatorname{tr}(h(\Sigma)-h(\Sigma'))+b^T(P-P')b.
$$
The trace difference is $O(\rho)$ by exact equality of cluster ranks and cluster diameters $\le2n\rho$. Thus the quadratic differences are $O(\eta\rho^{-(4n-2)}+\rho)=O(\rho)$. The successful-menu projection inequality gives the same norm bound. Approximate each covariance by its cluster projectors times common cluster centers, with residual $O(\rho)$, and sum over at most $2n$ clusters. Large $\eta$ is covered by the box diameter; for $\eta=0$ let $\rho\downarrow0$. This proves the claim.

## II. Actual zero force: 2n moments, gap-integrated exponent $1/(2n-1)$

**Theorem.** Add an actual reference $b=0$ to the successful fixed menu. The first $2n$ moments at each force and reference yield
$$
 \|\Sigma-\Sigma'\|_F\le C\eta^{1/(2n-1)}.
$$
More precisely, if the two actual spectra have $s\ge2$ distinct union eigenvalues, the bound is $C\eta^{1/(s-1)}$; if $s=1$, the matrices coincide. Neither exponent nor moment count is asserted optimal in general.

**Proof.** The reference provides the trace powers through $2n$. Subtracting its cumulants from the other forces provides the quadratic powers $b^T\Sigma^k b$ for $2\le k\le2n+1$, not the linear power. Let the union eigenvalues be $\lambda_1<\cdots<\lambda_s$, with gaps $g_i=\lambda_{i+1}-\lambda_i$. Write $P_i,P'_i$ for the actual cumulative orthogonal spectral projectors through the respective cut.

A smooth step across gap $g_i$, equal to one on the lower nodes and zero on upper nodes, has derivatives through order $s-1$ bounded by $C\max(1,g_i^{-(s-1)})$. Its ordinary value interpolant has degree at most $s-1$ and the same coefficient bound. Via trace powers its exact rank difference is bounded by $C\eta\max(1,g_i^{-(s-1)})$. For every gap $g_i\ge\rho=K\eta^{1/(s-1)}$, fixed sufficiently large $K$ forces the ranks to agree when $\eta$ is small. Separately interpolate the smooth step divided by $x^2$ at the same positive nodes and multiply by $x^2$. This gives a polynomial matching the step using only powers $2,\dots,s+1\le2n+1$, with the same coefficient bound. Consequently the force quadratic differences and, by the projection inequality, the projector norm differences at each large gap are $O(\eta\max(1,g_i^{-(s-1)}))$.

Use the exact identities
$$
\Sigma=\lambda_s I-\sum_{i<s} g_i P_i,
\qquad \Sigma'=\lambda_s I-\sum_{i<s} g_i P'_i.
$$
They hold even when the top union eigenvalue is absent from one matrix. Small gaps contribute $O(\rho)$ by the trivial projector norm bound. Each large gap contributes $O(\eta+\eta\rho^{-(s-2)})=O(\rho)$. Sum the finitely many gaps. Uniformity over $s\le2n$, zero error and large error follow as in I. The gap weight cancels one interpolation conditioning power; no individual eigenvector assignment at a crossing is used.

## III. Any dimension with one-dimensional nonpaired measurement kernel: sharp 1/3

**Theorem.** Let $n\ge3$ and suppose the actual linear map
$$
 A(H)=(\operatorname{tr}H,(b_j^THb_j)_j)
$$
on real symmetric matrices has exactly the kernel $\mathbb RD$, with $\|D\|_F=1$, necessarily traceless, and its spectrum is not paired under sign reversal. Add an actual zero-force reference. The first $n$ moments at each force and the reference give
$$
\|\Sigma-\Sigma'\|_F\le C\eta^{1/3}.
$$
The exponent is sharp uniformly on the nondegenerate spectral box. No eigenvalue gaps are required. Generic menus with $N-2$ force directions, $N=n(n+1)/2$, satisfy the stated kernel condition by the previous successful-menu theorem and generic rank. This count equals the previously established no-reference universal direction threshold for $n=3,4$; it exceeds it for $n\ge5$. We do not claim the theorem for general higher-dimensional invisible kernels, or minimality in the reference model.

**Proof.** With the actual zero reference the measured quantities give the trace powers through $n$ and the quadratic powers $2,\dots,n+1$, stably. Newton's identities and Cayley–Hamilton recover the quadratic power one stably as the coefficient of the linear term has magnitude $e_{n-1}\ge na^{n-1}$. Thus $A(\Sigma^j-\Sigma'^j)=O(\eta)$ for $j=1,2,3$.

Using the bounded inverse off the fixed kernel line, write $E=\Sigma-\Sigma'=tD+O(\eta)$, $J=\Sigma^2-\Sigma'^2=sD+O(\eta)$. Let $M=(\Sigma+\Sigma')/2$. The case $|t|\le\eta^{1/3}$ is immediate. Otherwise $J=ME+EM$ gives
$$
MD+DM=(s/t)D+O(\eta/|t|).
$$
The scalar $c=s/(2t)$ is bounded. Orthogonally project $M-cI$ onto the kernel of the real anticommutator $Z\mapsto ZD+DZ$, obtaining a bounded $K$ with $KD+DK=0$ and $M-cI=K+O(\eta/|t|)$. This uses the positive minimum of the nonzero fixed multipliers $d_i+d_j$, and allows zero multipliers.

The actual centered cube difference is within $O(\eta)$ of the same line, since it expands into the first three comparison powers with bounded coefficients. Replacing $E$ by $tD$ costs $O(\eta)$. Replacing the centered midpoint by $K$ also costs $O(\eta)$: the noncommutative polynomial difference
$$
 (Z+tD/2)^3-(Z-tD/2)^3
 =t(Z^2D+ZDZ+DZ^2)+(t^3/4)D^3
$$
has Lipschitz constant $O(|t|)$ in bounded $Z$. Anticommutation gives identical squares $K^2+t^2D^2/4$ of the plus/minus matrices. Their exact cube difference is therefore $tD(K^2+t^2D^2/4)$, which is within $O(\eta)$ of $vD$ for a scalar $v$.

A traceless nonpaired spectrum has at least two distinct positive absolute eigenvalues with unequal positive/negative multiplicity: a sole such magnitude could not give trace zero. At each of these magnitudes choose its larger sign eigenspace $E_e$. Since $K:E_e\to E_{-e}$ and the latter dimension is smaller, there exists an actual unit vector $u\in E_e\cap\ker K$. Evaluating the near-line cube on each such vector gives
$$
 |v-t^3e^2/4|\le C\eta/|e|.
$$
Two fixed distinct magnitudes force $|t|^3=O(\eta)$, hence the norm bound. This argument allows repeated opposite eigenvalues, zero blocks and even vanishing third trace of the invisible generator. The zero-error case follows by the same exact argument (or continuity).

For sharpness, choose an interior scalar covariance $c_0 I$ and perturb it to $c_0 I\pm\epsilon D$. The first variation of every measured cumulant polynomial vanishes because the trace and force quadratic forms of $D$ vanish. The two signs cancel even Taylor powers; fixed raw-moment differences are $O(\epsilon^3)$ while covariance distance is $2\epsilon$. No exponent greater than $1/3$ is uniform. This lower obstruction also holds for successful menus with a nonzero tracezero invisible direction in II, but does not make the exponent in II sharp.

## Independent verification and transfer

A separate AI reviewer reconstructed the normalized-cumulant comparison, the degree reductions and repeated-node interpolation bounds, the precise reference-subtracted power range, the rank integrality and weighted telescoping, and the anti-commuting midpoint proof including repeated and zero eigenvalues. The three stated results passed; unproved further moment reductions and higher-dimensional kernel extensions are not included as theorems.

Reusable methods: known constant removal from finite functional tests; integrating cumulative projection errors against actual spectral gaps; and rigidity from unmatched spectral multiplicities in a one-dimensional invisible subspace. The classical ingredients are not claimed as new, nor is priority over all literature established. See the predecessor's bibliography, particularly C. de Boor, *Divided Differences* (2005), and H. O. Lancaster, *Traces and Cumulants of Quadratic Forms in Normal Variables* (1954), DOI 10.1111/j.2517-6161.1954.tb00167.x. The exact finite-model quantitative conclusions, within their explicitly stated scopes, are the contribution of these notes.
