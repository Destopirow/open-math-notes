# Two equal stakes are optimal in an explicit wedge of Csóka's conjecture

**Theorem.** Let $0.499999\le q<1/2$ and $q\le t\le1/2$. For independent Bernoulli$(q)$ variables $X_i$,
$$
\max_{\substack{w_i\ge0\\\sum_i w_i=1}}
   \Pr\!\left(\sum_i w_iX_i\ge t\right)=2q-q^2.
$$
Two equal nonzero stakes attain the maximum. The proof allows finitely many or countably many summable stakes.

**中文摘要。** 在 Csóka 同时押注猜想中，单笔成功率 $q$ 处于 $[0.499999,1/2)$、总回报门槛 $t$ 处于 $[q,1/2]$ 时，把赌注平分成两笔最优，成功概率为 $2q-q^2$。允许可数多笔可求和赌注。已知的 $t=1/2$ 边界不计作新结论；这里证明了边界下方的明确区间，不是整个猜想。

## Proof

Let $\delta=1/2-q\in(0,10^{-6}]$ and $p=1-q=1/2+\delta$. We show that for independent Bernoulli$(p)$ bits, a weighted sum exceeds its mean strictly with probability at least $p^2$. The same lower bound follows for weak exceedance. Both are attained by two equal stakes since $p>1/2$.

### 1. Any potential counterexample has two large stakes

Discard zero stakes, normalize their Euclidean norm to one, and sort as $a_1\ge a_2\ge\cdots$, padding zeros if necessary. Write $Z_p=\sum_i a_i(B_i(p)-p)$ and let $Z_0$ here denote the **fair**, centered sum at bias $1/2$. If the strict or weak success probability of the biased sum is at most $p^2$, then $\Pr(Z_p>0)\le p^2$.

Use the same independent uniforms for the two biases. The difference $Z_p-Z_0$ is centered and has variance $\delta(1-\delta)$, since each difference bit is Bernoulli$(\delta)$ before centering. With $x=1/100$, the event $Z_0>x$ implies $Z_p>0$ or $|Z_p-Z_0|>x$. Chebyshev and symmetry give
$$
\Pr(|Z_0|\le x)\ge 1-2p^2-2\delta/x^2>0.47.
$$
If the third largest stake exceeded $2x$, then conditional on all other bits, any assignments of the leading three bits whose sums lie in a fixed interval of width $2x$ form an antichain: a strict inclusion would increase the sum by more than $2x$. By the three-element Sperner bound, at most three of the eight assignments qualify, a contradiction. Thus $a_3\le0.02$.

Let $R^2=\sum_{i\ge3}a_i^2$. If $R\ge1/4$, the fair remainder has standard deviation $R/2$. The independent-summand Berry–Esseen bound with constant $0.56$ gives CDF error at most $0.56\sum_{i\ge3} a_i^3/R^3\le0.0448$. A width-$2x$ interval after standardization has length at most $0.16$, and the normal density is less than $1/2$. Hence every such interval has probability at most $0.08+2(0.0448)<0.17$. This includes closed intervals by taking a left limit at the lower endpoint, and infinite sums by convergence of the partial sums, first widening the interval and then letting the enlargement decrease to zero. Conditioning on the first two bits contradicts the small-ball lower bound, so $R<1/4$.

Set $a=a_1$, $b=a_2$, $A=a+b$, and $d=a-b$. If $d\ge1/2$, all four possible fair leading sums $\pm A/2,\pm d/2$ have magnitude at least $1/4$. The fair remainder has variance $R^2/4<1/64$, so Chebyshev bounds the small-ball probability by $(1/64)/(1/4-1/100)^2<0.28$, another contradiction. We have
$$
R<1/4,\qquad d<1/2,\qquad 0.96<A<2.
$$
The last bounds use $A\ge\sqrt{1-R^2}$ and $A\le\sqrt 2$. The argument uses only finite total stake and summable variances.

### 2. Coupling the both-success miss to the mixed cases

Write $Y=\sum_{i\ge3} a_i(B_i(p)-p)$, with total remainder stake $W=\sum_{i\ge3}a_i$. When both leading bits are one, a strict-exceedance failure is the event $Y\le-qA$; for weak exceedance it is $Y<-qA$. Let $e$ be its probability for the chosen convention. When precisely one of the first two bits is one, the threshold for $Y$ is one of $\delta A-d/2$ and $\delta A+d/2$, with the corresponding strict or weak comparison.

Flip every remainder bit, then independently promote each resulting zero to one with probability $\alpha=(p-q)/p$. The new bits are independent Bernoulli$(p)$, yielding a new centered sum $Y'$ with the same law as $Y$. Conditional on the original bits, flipping contributes $-Y-(p-q)W$; the expected promotion contributes $\alpha(pW+Y)$. Thus the conditional mean of $Y'$ is $-(q/p)Y$, and its conditional variance is at most $\alpha R^2$.

On either both-success failure event the conditional mean is at least $q^2A/p$. Its separation from even the larger mixed threshold is
$$
\Delta=(q^2/p)A-\delta A-d/2>0.49(0.96)-2\cdot10^{-6}-1/4>0.22.
$$
Here $q^2/p>0.49$ throughout the specified range. Set $\eta=\alpha R^2/\Delta^2<4\cdot10^{-6}/(16\cdot0.22^2)<0.01$. Chebyshev gives conditional probability at least $1-\eta$ of being **strictly** above the larger mixed threshold on the original failure event. Consequently either mixed case succeeds with probability at least $(1-\eta)e$. Ignoring the both-zero case yields
$$
\Pr(\text{success})\ge p^2(1-e)+2pq(1-\eta)e
=p^2+\bigl(2pq(1-\eta)-p^2\bigr)e\ge p^2 .
$$
The coefficient is positive because $2q(1-\eta)>p$. Section 1 applies to any candidate with success at most $p^2$, so this proves the required lower bound.

Complement the coins. Strict exceedance of the mean at bias $p$ is the complement of reaching the mean with a weak inequality at bias $q$. Hence the latter probability is at most $1-p^2=2q-q^2$. It cannot increase when the threshold rises to $t\ge q$. For two equal stakes the event is exactly that at least one coin succeeds whenever $q\le t\le1/2$, proving the theorem.

**Finite diagonal equality.** For a finite list at bias $p$, put $T=p(A+W)$. Equality at $p^2$ for strict exceedance holds exactly when $A>T$ and $a+W\le T$. For weak exceedance it holds exactly when $A\ge T$ and $a+W<T$. Indeed the displayed positive coefficient forces $e=0$ at equality; then neither mixed case can succeed. All remainder configurations have positive probability, so testing the all-zero and all-one remainder gives precisely those conditions. Conversely those conditions make the success event exactly “both leading bits are one.” This equality classification is not asserted for infinitely many stakes.

## Prior work and scope

- Endre Csóka's conjecture is stated as Conjecture 1.1 in [Fokkink, Meester and Pelekis, *Optimizing stakes in simultaneous bets*](https://alea.impa.br/articles/v20/20-07.pdf). Its Corollary 5.4 gives the value at $t=1/2$ for all $q\le1/2$. The explicit result here covers the subregion $t<1/2$ adjoining that boundary and does not settle the conjecture outside the stated interval.
- The two-equal-weight example at $p>1/2$ already appears in [Milojević–Sudakov, Proposition 7](https://arxiv.org/abs/2606.30287). [Liu, arXiv:2612.17934](https://arxiv.org/abs/2612.17934v1), treats small bias in its main theorem; neither its computer-assisted argument nor a computational certificate is a premise here.
- The quantitative argument uses the classical independent-summand Berry–Esseen bound, using $0.56$ as an upper bound on the universal constant; see [Shevtsova](https://www.mathnet.ru/eng/ia252).

Developed with publicly accessible GPT-6.3 Astra and independently proof-checked. Not peer reviewed. No universal priority is claimed.

Keywords: Csóka's conjecture, simultaneous bets, optimizing stakes, weighted Bernoulli sums at their mean, two equal stakes, Berry–Esseen, coupling, 同时押注猜想.
