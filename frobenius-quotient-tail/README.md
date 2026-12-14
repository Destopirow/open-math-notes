# A mesoscopic tail constant for consecutive-generator Frobenius quotients

**Related extensions.** The [consecutive-generator typical limit](TYPICAL-LIMIT.md) and the [all-gap uniform typical limit](UNIFORM-ALL-GAPS-TYPICAL.md) treat the square-root scale. The [all-gap critical moment](UNIFORM-ALL-GAPS-MOMENT.md) treats the strict integer branch with uniform residue sampling; its exact tail equivalent is stated only in fixed power-saving windows.

For a prime $p$ and a uniform residue $r\in\mathbb F_p$, let $M_p(r)$ be the smallest positive integer $x$ for which some integer $1\le y\le x$ satisfies $rx+y=r^2\pmod p$. Always $M_p(r)\le p$. We prove
$$
\Pr(M_p>X)\sim\frac{3}{\pi^2}\frac p{X^2}
\quad\text{whenever}\quad \frac X{\sqrt p}\to\infty,\quad \frac Xp\to0,
\qquad
\mathbb E M_p^2\sim\frac{3}{\pi^2}p\log p .
$$
No limiting distribution at scale $\sqrt p$ or exact law at scale $p$ is asserted.

**中文摘要。** 对连续生成元数值半群商的一个归一化 Frobenius 缺额，在模素数 $p$ 的余数均匀采样时，介于 $\sqrt p$ 和 $p$ 之间的尾概率精确等价于 $(3/\pi^2)p/X^2$，二阶矩精确等价于 $(3/\pi^2)p\log p$。不声称求出 $\sqrt p$ 尺度的极限分布，也不针对按素数 $a$ 非均匀采样。

## Relation to Liu's branch formula

For a numerical semigroup $S$, write $S/p=\{n\ge0:pn\in S\}$ and $g$ for the greatest gap, with $g=-1$ in the gap-free case. In [Feihu Liu, arXiv:2607.23076v1, Theorem 1.4](https://arxiv.org/abs/2607.23076v1), the residue variable is $\delta=\operatorname{rem}_p(r^2-r-1-ir)$, with the least index $i$ for which $\delta\le i$. Thus $x=i+1$, $y=\delta+1$, and the identity is
$$
D_p(a):=\frac{a^2-p\,g(\langle a,a+1\rangle/p)}{a}
       =M_p(r)+\frac{y}{a},
\qquad a>p,\quad r=a\bmod p .
$$
This formula is prior work, and the difference is strictly between zero and one. Our tail and moment equivalents therefore also hold for $D_p(a)$ if one chooses any representative integer $a>p$ for each residue and then samples the residues uniformly. If the residue zero is omitted, as in $p+1,\ldots,2p-1$, the change in the tail is $O(1/p)$, negligible in the stated regime, and the second moment changes by $O(p)$. We make no assertion about the existence or form of a closed form in Liu's separate question.

## Lattice upper bound

L_r={(x,y)∈ℤ²:r x+y≡0 mod p} has determinant p, and the sought points form a translate. Let λ be its shortest nonzero Euclidean length. Pigeonholing points in a square of side ceil(√p) gives λ≪√p. A shortest vector generates a primitive rank-one sublattice of $L_r$ and extends to a basis $v,w$. In the mesoscopic regime its length is $o(p)$, so it is primitive also in $\mathbb Z^2$: a common coordinate divisor $g>1$ has $g<p$ and is invertible modulo $p$, and dividing by $g$ would shorten a vector in the same lattice. Subtract an integer multiple of v from w so that its parallel projection is at most λ/2 in absolute value; its perpendicular height is p/λ. Thus every translate of L_r has covering radius ≪ λ+p/λ ≪ p/λ by the fundamental parallelogram. The triangle 0<y≤x≤X has an inscribed disk of radius X/6 (use center (2X/3,X/3)). If M>X, it follows that λ≪p/X. For X≥C√p with an absolute choice of C, a vector of this length cannot have first coordinate 0 (unless it is zero, because the second coordinate would be a multiple of p). Each such short vector determines at most one r, giving O((p/X)²) slopes before normalization. Smaller X use the trivial bound and changing absolute constants.


## The elementary quadratic estimate used below

For a complete quadratic sum modulo $m$ with coefficient $A$ and any linear coefficient $B$, squaring the absolute value and differencing by $h$ leaves only the shifts with $2Ah\equiv0\pmod m$. This bounds the magnitude by $\sqrt{m\gcd(2A,m)}$. Insert the Möbius indicator for $\gcd(v,u)=1$: the term for $e\mid u$ becomes a sum modulo $u/e$ with quadratic coefficient $-kp^{-1}e$. Since $\gcd(ke,u/e)\le e\gcd(k,u)$, the resulting bound is $\tau(u)\sqrt{2u\gcd(k,u)}$. To sum the interval Fourier errors below, the elementary estimate $\sum_{k\le u/2}\sqrt{\gcd(k,u)}/k=O(\tau(u)\log(2u))$ follows by bounding $\sqrt{\gcd(k,u)}$ by $\sum_{d\mid\gcd(k,u)}\sqrt d$ and summing each harmonic progression.

## Geometry with a short primitive representative

Set R=p/X, so R→∞ and R/X→0. By the covering-radius upper proof, every tail slope has a representative r=−v/u mod p with primitive integers u>0, |v|,u≤B R for a fixed sufficiently large B>2. Distinct such primitive pairs yield distinct residues for large p, since their determinants are O(R²)=o(p). Every pair in this box also defines a residue and can be tested, so the tail count equals the number of these pairs meeting the tail condition. Discard u<εR, with at most O(ε R²+R) losses for fixed ε>0. For the other pairs let a=u/R, b=v/R, and θ=ℓ/u where ℓ≡−v²p^−1 mod u lies in [0,u). The tested constraint is
   u y−v x = p(θ+j)+v²/u,  j∈ℤ.
Over the real triangle 0≤y≤x≤X the left side divided by p ranges over the interval [−max(b,0), max(a−b,0)], whose length is L(a,b)=max(b,0)+max(a−b,0). The normalized shift v²/(up) tends uniformly to 0 in the retained box (in fact ≤B²R²/p=o(1)). The integer issue can be bounded independently of slope. Shrink the reference triangle 0≤y/X≤x/X≤1 by a constant thickness η>0, for instance take η≤y/X, y/X+η≤x/X≤1−η; each extremal value of the linear form of coefficients (a,b) moves by O_B(η). For a real point on any of the lines in this shrunken triangle there is an integer point on the very same line within O(BR), since the equation has integer right side, gcd(u,v)=1, and its integer solutions differ by (u,v); the shrunken distance from all boundaries is ≫ηX≫BR. Thus, outside a layer of width O_B(η)+o(1) around the interval endpoints modulo 1, the tail condition exactly means θ is outside the projected interval. If its width exceeds 1, the tail is absent except for the same negligible boundary layer. These boundaries have zero three-dimensional measure.

## Equidistribution of the short slopes and their phases

In any fixed box ε≤a≤B, |b|≤B, the measures
  R^−2 Σ_{(u,v)=1, (u/R,v/R) in box} δ_(u/R,v/R, (−p^−1 v² mod u)/u)
converge to (6/π²) da db dθ on the box times the unit circle. It suffices to test rectangular boxes and intervals in θ. At each fixed u≥εR, the v interval consists of O_{B,ε}(1) full or partial periods modulo u. Use the quadratic Gauss estimate below, with an additional linear Fourier factor for the indicator of a partial interval in $v$. The bound for a complete quadratic sum with coefficient A and arbitrary linear coefficient B is still √(m gcd(2A,m)), by the identical differencing argument; after Möbius restriction to units it is ≤τ(u)√(2u gcd(k,u)) for quadratic mode k≠0. The normalized Fourier coefficients of each interval have absolute sum O(log(2u)); the θ interval coefficients individually are O(1/min(k,u−k)), giving total nonzero-quadratic error O_{B,ε}(√u τ(u)^2 log²(2u)). The zero quadratic mode gives the number of primitive $v$ in the interval multiplied by the phase interval length, with an absolute rounding error $O(1/u)$ in that length. Summing u in the box makes both errors o(R²). Finally ordinary primitive lattice-point counting in a fixed scaled rectangle has density 6/π²: insert the Möbius gcd indicator, truncate its absolutely summable main term Σμ(d)/d², and bound the combined boundary error by O(R log R); exclude (0,0), which is already outside the box. This proves the claimed joint convergence uniformly along the mesoscopic regime; no difficult full affine-lattice equidistribution at scale √p is used.

Apply this to the geometric test, taking η→0 and then ε→0. The missing fraction of θ for given a,b is (1−L(a,b))_+. It is supported in the interior of the fixed large box (except on a=0, a null boundary). Divide the resulting tail count by p, using
  ∫_{a>0,b∈R} (1−L(a,b))_+ da db = 1/2.
The three regions b<0, 0≤b≤a, and b>a each contribute 1/6 by elementary triangle integration. Thus the tail count is asymptotic to (3/π²)R² and the claimed probability follows.

For the second moment, integrate 2X P(M>X) on [√p log p, p/log p]. The derived equivalent is uniform on this interval, since any contrary subsequence would still satisfy the two mesoscopic conditions. This contributes (3/π²+o(1))p log p. Both ends outside that interval contribute O(p log log p) by the uniform lattice upper bound (including the negligible O(p) initial portion X≤√p). This establishes the exact leading constant.

Research note produced with publicly accessible GPT-6.3 Astra and independently proof-checked. Not peer reviewed. No computational experiment is a premise.

Keywords: numerical semigroup quotient, Frobenius number, consecutive generators, residue branch, lattice covering, mesoscopic tail, second moment, quadratic Gauss sums, arXiv:2607.23076, 弗罗贝尼乌斯数, 数值半群.
