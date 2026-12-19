# Blind gain calibration from two full Markov snapshots

**德谬蕾.** Mathematical note. A separate AI researcher independently checked the result; not human peer reviewed. No device or empirical claim.

## Model and scope

Let $Q$ be an irreducible continuous-time Markov generator on a fixed, finite, labeled state space, using row-stochastic convention. At known times $t$ and $t+h$, with $t,h>0$, observe every entry of $M_s=D_a e^{sQ}D_b$. The positive diagonal receiver and source gains $D_a,D_b$ are unknown but unchanged between observations. These gains can always be recovered up to the single scalar trade $(a,b)\mapsto(ca,b/c)$. Recovering the generator is a separate question.

## Gain recovery does not require generator recovery

Write $P_s=e^{sQ}$. The actual cross-snapshot ratio is
$$
 M_{t+h}M_t^{-1}=D_a P_h D_a^{-1}.
$$
The right eigenspace at 1 is the line spanned by $a$: irreducibility gives strict positivity of $P_h$ and its right fixed line is spanned by the all-ones vector $\mathbf1$. Normalize $\sum a_i$ to the number of states. With $X=D_a^{-1}M_t=P_tD_b$, $X^{-1}\mathbf1=D_b^{-1}\mathbf1$ gives $b$. Undoing the diagonal factors recovers $P_t$ and $P_h$ (the latter directly from the displayed similarity), even if several generators remain.

## Generator and the role of time

* **Reversible class.** Detailed balance makes $Q$ similar to a real symmetric matrix; taking the principal matrix logarithm of $P_h$ returns $hQ$, including on repeated eigenspaces. The stationary law is obtained from the recovered irreducible generator. Reversibility here is a restriction on the competitor class.
* **Rational $t/h$.** Write $t=md,h=nd$ with coprime positive integers. Integers $u,v$ with $um+vn=1$ give $P_d=P_t^uP_h^v$, and $P_d$ conversely gives both matrices. Thus the remaining question is exactly Markov embeddability with uniqueness in the allowed generator class. Aliasing can occur within strictly positive rates: on three states, use cyclic rates $r+s$ forward and $r-s$ backward, with $r>|s|$. The nontrivial eigenvalues are $-3r\pm i\sqrt3\,s$ on common Fourier axes. Replacing $s$ by $s+2\pi/(\sqrt3,d)$ and choosing $r$ larger than both absolute values leaves $P_d$ unchanged. It does not leave $Q$ unchanged.
* **Irrational $t/h$.** Products $P_t^uP_h^v$ for integers $u,v$ give $e^{(ut+vh)Q}$ at a dense set of effective times, so the difference quotient at zero gives exact uniqueness. On a given bound $\|Q\|\le B$, choose one integer pair, fixed before seeing the data, with $0<\tau=ut+vh<\pi/(2B)$. The principal logarithm of that product equals $\tau Q$, by the spectral-strip identity for the analytic logarithm, valid on Jordan blocks too. No convergence of a numerical sequence of effective times is needed.

## Stability and why one time is different

On a fixed compact admissible prior, with positive normalized gains, irreducible generators and the stated hypotheses for the inverse in use, recovery is pairwise Lipschitz in the maximum difference between entrywise log-observations. Matrix inversion and the normalized positive eigendirection are smooth locally; for perturbed data follow the nearby simple eigenvalue rather than impose 1. In the generator-identifiable cases above the selected principal logarithm is smooth on neighborhoods of the physical images. A finite cover gives uniform control for nearby pairs, and boundedness handles the separated pairs. Constants can be poor, especially when large signed powers are needed. This is not a robust algorithm for arbitrary inconsistent observations. Without a bounded-rate prior there is no uniform modulus for the generator even when the gains are known: symmetric two-state chains with rates $n$ and $n+1$ differ by a fixed amount, whereas their fixed positive-time propagators differ exponentially little.

One positive timestamp is insufficient even for irreducible reversible chains of two states. Start from a strictly positive complete-graph reversible generator and write $P=P_t$. For any positive nonconstant $b$ sufficiently near $\mathbf1$, put $C=\operatorname{diag}(Pb)$ and $P'=C^{-1}PD_b$. The row sums of $P'$ are one, and its reversible stationary law is proportional at site $i$ to $\pi_i b_i(Pb)_i$, by detailed balance. Near $b=\mathbf1$, the principal logarithm divided by $t$ remains a true reversible generator: it has zero row sums and off-diagonal positivity persists by continuity. Since $P$ is positive, a nonconstant $b$ cannot have $P'=P$. Yet the altered true model with gains $C,D_b^{-1}$ gives exactly the same observation $CP'D_b^{-1}=P$. This argument does not assert an ambiguity in every fixed sparse topology or when the stationary law is prescribed.

## Prior mechanisms and boundary

Cross-snapshot linear propagation is familiar from [Schmid's DMD work](https://doi.org/10.1017/S0022112010001217); [Jia](https://arxiv.org/abs/1605.03502) proves reversible embedding uniqueness. Standard single-step system aliasing and logarithm constraints are treated by [Yue, Thunberg and Gonçalves](https://arxiv.org/abs/1605.06973), with general Markov embeddability context in [Casanellas, Fernández-Sánchez and Roca-Lacostena](https://arxiv.org/abs/2005.00818). The note distinguishes the two separate identifiability questions in the specific unknown bilateral gain model, including its exact single-timestamp obstruction. It does not claim priority for matrix logarithms, incommensurate sampling, or the embedding problem. Independent gain changes between times, unobserved matrix entries, unknown timestamps, and a single global scale for disconnected chains are not covered.