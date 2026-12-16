# The optimal one-sided double-commutator constant for the Golden–Thompson gap

For finite-dimensional Hermitian $K,A$, write $C=\|A\|$, $\Delta=\|[A,[A,K]]\|$ in operator norm, and
$
q(h)=\frac{\operatorname{Tr}(e^Ke^{hA})-\operatorname{Tr}e^{K+hA}}{\operatorname{Tr}e^K}.
$
Then every real $h$ satisfies
$
0\le q(h)\le \frac{h^2 e^{|h|C}\Delta}{24}.
$
The constant $1/24$ is optimal over finite dimensions, even with $C\le1$.

The $\Delta$ dependence and dimension-free order are not new: [Carlen–Lieb, 2019, Theorem 4.1, Eq. (4.6)](https://doi.org/10.1007/s13373-018-0123-3) with $L=hA$ gives $1/8$ by two commutator integrals. The scalar kernel below is the [Harris inequality (1967)](https://repository.upenn.edu/bitstreams/36016001-e8e1-49a1-8747-0ac18e57171b/download#page=2), see [Brankov–Tonchev, Eqs. (30)–(31)](https://arxiv.org/pdf/1101.2882v1#page=8). The interpolation and its Duhamel derivative are those in [Carlen–Lieb, 2022, Eqs. (3.1), (3.4)](https://arxiv.org/pdf/2203.06136v1#page=7), with parameter reversed and rescaled. The Gibbs derivative's anticommutator decomposition also appears in [Hastings, Eqs. (7)–(9)](https://arxiv.org/pdf/0706.4094v3#page=2). The result here is the sharp constant in the stated one-sided operator-norm estimate, with an explicit finite-dimensional saturating family.

**Upper bound.** Set $H_u=K+uA$, $Y_u=e^{H_u}/\operatorname{Tr}e^K$, and $E_u=Y'_u-(AY_u+Y_u A)/2$. In an eigenbasis of $H_u$, write $p_i=(Y_u)_{ii}$, $W_{ij}=(p_i-p_j)(\log p_i-\log p_j)$, and
$
d_u(B)=\operatorname{Tr}Y_u[B,[B,H_u]]=\sum_{i,j}W_{ij}|B_{ij}|^2\qquad(B=B^*).
$
The equality follows by expanding the diagonal and pairing $i,j$. Let $M(p,q)=(p+q)/2$ and $L(p,q)=(p-q)/(\log p-\log q)$, continuously on the diagonal. The Duhamel derivative gives $(E_u)_{ij}=(L(p_i,p_j)-M(p_i,p_j))A_{ij}$. The scalar Harris inequality
$
0\le M(p,q)-L(p,q)\le (p-q)(\log p-\log q)/12
$
follows by writing $p=a e^x,q=a e^{-x}$ and comparing the power series for $\cosh x-\sinh x/x$ and $x\sinh x/3$. Cauchy–Schwarz gives $|\operatorname{Tr}E_u B|\le\sqrt{d_u(A)d_u(B)}/12$.

We have $d_u(A)\le\Delta\operatorname{Tr}Y_u$. For $B=e^{tA}$, two applications of
$
[e^{tA},M]=t\int_0^1 e^{stA}[A,M]e^{(1-s)tA}\,ds
$
give $\|[B,[B,H_u]]\|\le t^2 e^{2|t|C}\Delta$, hence $d_u(B)\le t^2e^{2|t|C}\Delta\operatorname{Tr}Y_u$. Also $\operatorname{Tr}Y_u\le e^{|u|C}$, by integrating $|(\operatorname{Tr}Y_u)'|=|\operatorname{Tr}(AY_u)|\le C\operatorname{Tr}Y_u$. Differentiate $\operatorname{Tr}(Y_u e^{(h-u)A})$ and use cyclicity: its derivative is $\operatorname{Tr}(E_u e^{(h-u)A})$. Thus $q(h)=-\int_0^h \operatorname{Tr}(E_u e^{(h-u)A})\,du$. On this segment $|u|+|h-u|=|h|$; integrating $|h-u|e^{|h|C}\Delta/12$ gives the bound. The lower bound is Golden–Thompson.

**Sharpness.** For integers $j\ge2$, set $m=j^2$, $\eta=1/j$, and $K_{ii}=-\eta i$ on $i=0,\ldots,2m-1$. Take $A$ to be the zero-diagonal weighted path with edge squares
$
w_i^2=\frac{\min(i+1,\,2m-1-i)}{4m}\quad (0\le i\le2m-2),\qquad
w_{-1}=w_{2m-1}=0.
$
All weights are at most $1/2$, so $C\le1$. The only possibly nonzero off-diagonal of $[A,[A,K]]$ is distance two, where the factor $K_{ii}+K_{i+2,i+2}-2K_{i+1,i+1}$ vanishes. The diagonal is $2\eta(w_i^2-w_{i-1}^2)$, thus $+\Delta$ for $i<m$ and $-\Delta$ for $i\ge m$, with $\Delta=\eta/(2m)$. The Gibbs mass ratio of the second half to the first is $e^{-\eta m}=e^{-j}$; hence $d_0(A)=\Delta\tanh(j/2)$.

By differentiating the two trace functions at zero, $q''(0)=\sum_{i,k}(M(p_i,p_k)-L(p_i,p_k))|A_{ik}|^2$ with $p_i=e^{-\eta i}/\operatorname{Tr}e^K$. Every nonzero edge has log-ratio of absolute value $\eta$. The ratio $(M-L)/W_{ik}$ on these edges is $(2\eta)^{-1}\coth(\eta/2)-\eta^{-2}$, tending to $1/12$ as $\eta\to0$. Thus $q''(0)/(2\Delta)\to1/24$.

For completeness, $h_j=j^{-2}$ gives a single saturating sequence. Conjugation by the alternating sign diagonal fixes $K$ and negates $A$, so both trace functions are even. Each normalized trace coefficient of degree $k$ has absolute value at most $1/k!$: for the joint exponential, use its ordered Duhamel simplex and Schatten Hölder on the factors $e^{sK}$ with reciprocal exponents $s$, $\sum s=1$, and on $A$ in operator norm; the simplex volume is $1/k!$. Consequently $q(h_j)=q''(0)h_j^2/2+O(h_j^4)$ uniformly, and the error after division by $\Delta h_j^2$ is $O(j^{-1})$. Since $e^{h_j C}\to1$, the exact ratio tends to $1/24$, as claimed.

**Fixed-source corollary (scalar shifts allowed).** With dimension still variable, $1/24$ remains optimal for each prescribed nonzero real source $h_*$, even under $\|A\|=1$. For the preceding paths write $B_j=A_j$, $c_j=\|B_j\|$, $s_j=h_j/|h_*|$, and use
$
\widetilde A_j=\operatorname{sgn}(h_*)\big((1-s_jc_j)I+s_j B_j\big).
$
For large $j$, its norm is exactly $1$, since $B_j$ has symmetric spectrum and $1-s_j c_j\ge0$. The gap at $h_*$ is that of $B_j,h_j$ multiplied by $e^{|h_*|-h_j c_j}$; the corresponding double-commutator norm is $s_j^2\Delta_j$. The ratio in the theorem is therefore identical. This corollary uses the allowed identity component and does not claim fixed-dimension or fixed-source traceless optimality. The proof does not require numerical evaluation of any matrix exponential.
