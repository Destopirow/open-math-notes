# A connectivity window under random site faults in logarithmic-degree simple graphs

The event here is **full connectivity of the surviving induced graph**, not existence of a giant component. The result includes connectivity in probability of a typical graph's conditional (quenched) success probability.

## 1. Fixed degree profiles

Fix positive constants \(a,A\). For each \(n\), suppose a labeled nonnegative integer degree sequence has even \(H=\sum_i d_i\) and
\[
 \min_i d_i\ge a\log n,\qquad \sum_i d_i^2\le A n\log^2 n,\qquad \Delta=\max_i d_i\le n^{1/4}.
\tag{1}
\]
It is graphical for all sufficiently large \(n\). Given the sequence, let \(G_n\) be uniformly simple with those degrees. Independently erase each vertex with probability \(q_n\in[q_-,q_+]\subset(0,1)\). Put
\[
 \theta_n=(1-q_n)\sum_{i=1}^n q_n^{d_i},\qquad
 R_n(G_n)=\Pr(\text{surviving graph connected}\mid G_n).
\]
If \(\theta_n\to\theta\in[0,\infty)\), then \(R_n(G_n)\to e^{-\theta}\) in probability and \(\mathbf E R_n\to e^{-\theta}\). If \(\theta_n\to\infty\), both limits are zero. Bounds in the proof are uniform with \(a,A,q_-,q_+\) fixed, and in the finite case with a common upper bound on \(\theta_n\). Empty and singleton surviving graphs have probability \(o(1)\) and do not matter to these conclusions.

**Simplicity conditioning.** In the configuration model \(H\asymp n\log n\) by (1) and Cauchy–Schwarz. Let \(M_j=\sum_i(d_i)_j\), where \((d)_j\) is a falling factorial, and put \(\nu=M_2/H=O(\log n)\). [McKay–Wormald, Theorem 5.2](https://doi.org/10.1007/BF01275671) [author PDF](https://users.cecs.anu.edu.au/~bdm/papers/nickcount.pdf#page=13) gives
\(\Pr(\mathrm{simple})=\exp(-\nu/2-\nu^2/4+o(1))\) uniformly here. This is the graph count times \(\prod_i d_i!\) divided by \((H-1)!!\); the remaining terms in the theorem are bounded by \(O((\Delta\nu^3+\nu^4+\Delta^2\nu^2+\Delta^3)/H)=o(1)\). In particular this probability is positive and at least \(\exp[-O(\log^2 n)]\).

Expose every pair incident to any fixed source set \(S\) of at most \(\lceil \log^3 n\rceil\) vertices. If the exposed graph is simple, a pairing completing it is simple precisely when its residual graph is simple: there are no source stubs left and no exposed edge entirely outside \(S\). The residual pairing is uniform and we have \(H'=H-O(J)\), \(|\nu'-\nu|=O(J\Delta/H)\), where \(J=\sum_{i\in S}d_i\le\Delta\lceil\log^3 n\rceil\). Indeed each removed stub changes \(M_2\) by at most \(2\Delta\). The exponent changes by \(O((1+\log n)J\Delta/H)+o(1)=o(1)\). Thus the ratio of conditional residual simplicity to initial simplicity is \(1+o(1)\), uniformly on every simple such exposure; nonsimple exposures contribute zero. In particular, an event measurable at these stars has simple-model probability at most \((1+o(1))\) times its pairing probability. For larger sets we use only the crude reciprocal \(\exp(O(\log^2 n))\).

**Typical-graph isolation law.** In a fixed simple graph let \(I_v\) mean that \(v\) survives isolated, \(X=\sum_v\mathbf1_{I_v}\), and \(w_v=(1-q_n)q_n^{d_v}\). Exactly \(\Pr(I_v\mid G_n)=w_v\). For distinct \(u,v\) and fixed \(j\ge1\), prescribing \(j\) distinct common neighbors in the pairing model has, after summing stub assignments and neighbors, probability at most
\[
 O_j\!\left[\frac{d_ud_v\sum_i d_i^2}{H^2}\right]^j=O_j(n^{-j/2}).
\]
There are \(2j\) prescribed pairs, with probability \(O_j(H^{-2j})\) per assignment; the upper bound transfers by exposing the two source stars. Likewise \(\Pr(u\sim v)=O(d_ud_v/H)\). Thus with probability \(1-o(1)\) all codegrees are at most four (take \(j=5\) and union over pairs), and uniformly \(\Pr(\operatorname{dist}(u,v)\le 2)=O(n^{-1/2})\). Define
\[
 B(G_n)=\sum_{u\ne v}w_uw_v\,\mathbf1_{\{\operatorname{dist}(u,v)\le2\}} .
\]
Then \(\mathbf E B = O(n^{-1/2}\theta_n^2)\), so \(B/\theta_n^2\to0\) in probability.

On a graph with maximum codegree at most four, for any fixed \(r\) distinct vertices the probability of all \(r\) isolation events is zero if the tuple contains adjacent vertices; otherwise it is \((1-q_n)^r q_n^{|\cup N(v)|}\). The neighborhood union differs from the sum of the sizes by at most \(4\binom r2\), so the probability is bounded by \(q_-^{-4\binom r2}\prod w_v\). When all distances exceed two, these events are exactly independent. Tuples with any close pair have total product weights at most \(\binom r2 B \theta_n^{r-2}\); repeats under unrestricted product summation cost at most \(\binom r2(\max_v w_v)\theta_n^{r-1}\). If \(\theta_n\to\theta>0\), fixed conditional factorial moments therefore tend in probability to \(\theta^r\), since \(\max_v w_v=o(1)\). Bonferroni inequalities at fixed even and odd truncations, followed by truncation order tending to infinity, give \(\Pr(X=0\mid G_n)\to e^{-\theta}\) in probability. For \(\theta=0\) use the exact mean and Markov. For \(\theta_n\to\infty\) use just the second factorial moment: on the good graph event,
\(\operatorname{Var}(X\mid G_n)\le \theta_n+C\,B(G_n)\).
Thus \(\Pr(X=0\mid G_n)\to0\) in probability by Chebyshev. This argument does not assert independence of close pairs.

**No nontrivial component outside the largest when \(\theta_n=O(1)\).** For the fixed deletion set \(D\), set \(C=\sum_{i\in D}d_i\), \(\widehat q=C/H\), and \(m=|[n]\setminus D|\). With probability \(1-o(1)\), uniformly, \(m\ge c n\) and \(|\widehat q-q_n|\le n^{-1/3}\), since \(\operatorname{Var}(C/H)=O(1/n)\). These conditions use only the erasures, not the graph. On them, \(\widehat q^{d_i}=(1+o(1))q_n^{d_i}\) uniformly as \(\Delta n^{-1/3}=o(1)\); consequently \(\sum_i\widehat q^{d_i}\) is uniformly bounded whenever \(\theta_n=O(1)\).

For a candidate \(S\) of \(s\ge2\) surviving vertices, write \(J=\sum_{i\in S}d_i\), and consider no pairs from \(S\) to the other surviving vertices. For \(J\le H/4\), prescribing \(h\) internal stub pairs costs at most \((J^2/2)^h/h!\) choices; the remaining \(J-2h\) source stubs have at most \(C^{J-2h}\) deleted destinations; each disjoint prescription has probability at most \((H-2J)^{-(J-h)}\). Summing gives the bound \(\widehat q^J\exp(KJ^2/H)\), with uniform \(K\). A connected \(S\) requires \(h\ge1\). Omitting the \(h=0\) term from the majorant gives an additional relative factor \(O(J^2/H)\) when \(J^2/H=o(1)\). For \(s\le L=\lceil\log^3 n\rceil\) this is uniform, since \(J^2/H=O(\log^5 n/\sqrt n)=o(1)\). The uniform simple-exposure upper bound and \(\sum_{|S|=s}\prod_{i\in S}\widehat q^{d_i}\le(\sum_i\widehat q^{d_i})^s/s!\) show a total \(o(1)\) over these sizes.

For \(L<s\le\delta n\), Cauchy–Schwarz gives \(J/H=O(\sqrt{s/n})\). Choose \(\delta>0\) small. Then \(\widehat q^J\exp(KJ^2/H)\le\prod_{i\in S} (\widehat q^{d_i})^{1-\eta_s}\) with \(\eta_s=K'\sqrt{s/n}\in[0,1/8]\); here \(-\log\widehat q\) is bounded below. By concavity, \(\sum_i(\widehat q^{d_i})^{1-\eta_s}\le n^{\eta_s}(\sum_i\widehat q^{d_i})^{1-\eta_s}\). After the \(s!\) factor and crude simplicity ratio, the logarithm of the total for each \(s\) is at most \(O(\log^2 n)+O(s)+s\eta_s\log n-s\log s\). For \(s\le\sqrt n\), \(\eta_s\log n=o(1)\); for \(s\ge\sqrt n\), \(\eta_s\log n\le(\log s)/4\). Thus the sum is \(o(1)\) throughout the interval, since \(L\log L\gg\log^2 n+\log n\).

For \(\delta n\le s\le m/2\) the other surviving vertices have at least \(a(m/2)\log n=\Omega(H)\) stubs. In a no-crossing exposure by successive unused source stubs, this whole pool remains available as forbidden partners; each draw avoids it with conditional probability at most \(1-c'\), and at least \(J/2=\Omega(n\log n)\) draws are necessary. The bound \(\exp(-\Omega(n\log n))\) beats \(2^n\) choices and the crude simplicity conditioning. The three ranges exclude all connected components of size \(2\) through \(\lfloor m/2\rfloor\) with annealed probability \(1-o(1)\). Markov makes their conditional probability \(o(1)\) in probability over graphs. When \(m\ge2\), no isolates plus no such component implies connectivity. When \(\theta_n\to\infty\), an isolate already proves failure except for \(m\le1\), so no small-component bound is needed in that regime. This proves the fixed degree result.

## 2. The discrete power law and the location of the window

Fix \(\gamma>5,\ \kappa>0\), and let the integer cutoff \(m_n\sim\kappa\log n\). Start with independent \(D_i\) with
\[
 \Pr(D_i=k)=Z_n^{-1}k^{-\gamma}\quad(m_n\le k\le n-1),\qquad
 Z_n=\sum_{k=m_n}^{n-1}k^{-\gamma}.
\]
**Condition the degree vector on both even total and graphicality; given that vector, sample a uniform labeled simple graph of its degrees.** This is not the model obtained by conditioning a single draw of the entire i.i.d.-degree pairing mixture on simplicity, which size-biases the degree vector by its simplicity probability.

The two parity classes for one degree each have probability \(\Omega(1/m_n)\), by the mass at \(m_n,m_n+1\). Therefore \(\Pr(\sum_iD_i\text{ even})=[1+(\mathbf E(-1)^D)^n]/2\to1/2\). Also \(\mathbf E D^r=O(m_n^r)\) for \(r=2,4\) since \(\gamma>5\), and \(\sum D_i^2=O(n\log^2 n)\) with a fixed suitable constant with probability \(1-o(1)\) by Chebyshev. A union bound gives
\(\Pr(\max_iD_i>n^{1/4})=O(n (m_n/n^{1/4})^{\gamma-1})=o(1)\).
The first-stage good event persists conditionally on evenness, whose probability stays positive; on that event the theorem in §1 proves graphicality. Hence the second conditioning removes only \(o(1)\) of parity-conditioned inputs. No deterministic parity adjustment is used.

The elementary integral normalization and geometric offsets show, uniformly for compact \(q_n\in(0,1)\),
\[
 \mathbf E q_n^D
 =\frac{(\gamma-1)q_n^{m_n}}{m_n(1-q_n)}
   \left(1+O(1/m_n)\right).
\]
For the numerator factor out \(q_n^{m_n}m_n^{-\gamma}\), and use
\(0\le1-(1+h/m_n)^{-\gamma}\le\gamma h/m_n\) for the \(h\)-th geometric term. The removed upper tail is exponentially negligible; the removed normalization tail is \(O((m_n/n)^{\gamma-1})\) in relative value. For \(T_n=\sum_i q_n^{D_i}\), independence before conditioning gives \(\operatorname{Var}(T_n)/(\mathbf E T_n)^2\le q_n^{m_n}/(n\mathbf E q_n^D)=O(m_n/n)\). Thus the relative concentration, even for a vanishing intensity, survives both conditioning steps. The limiting intensity is governed by
\[
 \Theta_n=(\gamma-1)n q_n^{m_n}/m_n .
\]
If \(\Theta_n\to\Theta\in[0,\infty]\), the quenched success probability converges in probability to \(e^{-\Theta}\) and so does its annealed mean, with \(e^{-\infty}=0\). For random input profiles this follows from the uniform estimates in §1 on a common good set and the preceding concentration.

For fixed \(q\), the strict threshold is \(q_*=\exp(-1/\kappa)\). For any desired \(0<\Theta<\infty\) the exact continuous center is
\[
 m_n\log q_n=-\log n+\log m_n+\log(\Theta/(\gamma-1)).
\]
An \(O(1)\) change on this scale has width \(\Theta(1/\log n)\) in \(q_n\). With \(m_n=\kappa\log n+\delta_n,\ \delta_n=O(1)\), write
\[
 q_n=q_*\left[1+\frac{\log\log n+\log\kappa+\log(\Theta/(\gamma-1))+\delta_n/\kappa}{\kappa\log n}
 +o(1/\log n)\right].
\]
The logarithmic correction in \(q_n\) at an integer-rounded logarithmic cutoff is **positive**, coefficient \(q_*/\kappa\) for \(\log\log n/\log n\); the offset \(\delta_n\) matters at window width. Under bounded rounding alone, \(q=q_*\) gives \(\Theta_n\to0\); under only \(m_n\sim\kappa\log n\) the formula, not a universal value at \(q_*\), determines the limit. If instead \(q\) is fixed and the lower cutoff is varied, its real target is \((\log n-\log\log n+\log((-\log q)(\gamma-1)/\Theta))/(-\log q)\); rounding this target by \(r_n\) multiplies the intensity by \(q^{r_n}(1+o(1))\).

## 3. Scope and primary antecedents

[Takabe–Nakano–Wadayama 1712.07807v2, Eqs. (5), (7), (11), (12), and Summary and Discussion](https://arxiv.org/html/1712.07807v2), [Phys. Rev. E 99, 050304 (2019)](https://doi.org/10.1103/PhysRevE.99.050304), supplies this discrete degree law and the leading threshold (their \(d=\mathbf E D/\log n\sim\kappa(\gamma-1)/(\gamma-2)\)). Their cavity equations also implicitly predict the same annealed \(1/m_n\) factor and critical center: the small fixed-point branch has \(I\asymp q_n^{m_n-1}/m_n\) from the degree-biased geometric tail in Eq. (5), so replacing \(q_n\) by \(q_n+(1-q_n)I\) in Eq. (7) changes the summand scale by \(1+o(1)\). We prove the corresponding limit for an explicitly specified uniform simple ensemble and its typical-graph version, not the cavity equations, finite-volume accuracy, or the simulations at exponents \(3,5\).

[Southwell–Wormald, Lemma 3.6 and Theorems 2.3–2.4](https://doi.org/10.1002/rsa.21254) already gives sufficiently accurate conditional degree marginals to recover the **annealed isolate** law in this regime by factorial moments, as well as giant-component results; it does not give the full connectivity conclusion or the typical-graph limit proved here. [Janson, §3](https://arxiv.org/abs/0804.1656) and [Fountoulakis](https://arxiv.org/abs/math/0703269) concern giant components in sparse percolated graphs, not full semidense connectivity. [Federico–van der Hofstad, Condition 2.1, Remark 2.3 and Theorem 2.4](https://arxiv.org/abs/1603.03254) studies connectivity in an undeleted configuration model, including a diverging-mean configuration boundary; its simple-model theorem has a bounded second factorial moment to mean ratio and does not apply here. The max-degree bound in (1) and \(\gamma>5\) are sufficient conditions used here, not claimed necessary or optimal.

The dependency-pair and stub-split identities have an independent finite exact replay in audit-scalefree-site-fault-independent.js; the asymptotic estimates are analytic.
