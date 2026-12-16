# One-step reversible critical sets: approximation with few negative self-coefficients

Developed with AI assistance and independently checked by a separate AI agent; not human peer reviewed.

Marcilon–da Costa Silva [*Parameterized complexity of the f-Critical Set problem*, §5](https://arxiv.org/html/2511.11546v4#S5) ([published version](https://www.sciencedirect.com/science/article/pii/S0166218X26001885)) ask about approximation in the **reversible one-step** model. We give a polynomial logarithmic approximation on the nonnegative-self-coefficient side, an exponential-in-exceptions extension, and matching logarithmic-order hardness there even on connected simple bipartite graphs with nonfrozen positive thresholds. This is not a general polynomial-time approximation for unrestricted thresholds.

## Algorithm

Let \(G\) be a simple graph of maximum degree \(\Delta\), \(1\le f(v)\le d(v)+1\), and put \(a_v=2f(v)-d(v)-1\). Set \(p=|\{v:a_v<0\}|\). The minimum-size critical set has a deterministic \(H_{2\Delta+1}\)-approximation in \(2^p\operatorname{poly}(|V|+|E|)\) time, where \(H_j=\sum_{i=1}^j1/i\). In particular this is polynomial, \(O(\log(\Delta+2))\), if \(2f(v)\ge d(v)+1\) for every vertex.

With initial bits \(x_v\), the exact condition for vertex \(v\) to have bit 1 after the first simultaneous update is
\[
 \sum_{u\in N(v)}x_u + a_v x_v\ \ge\ f(v).
\]
If \(x_v=0\), it needs at least \(f(v)\) opposite opinions. If \(x_v=1\), it must have strictly fewer than \(f(v)\) opposite opinions, equivalently at least \(d(v)-f(v)+1\) initially seeded neighbors. Because all thresholds are positive, an all-one state is fixed. Thus the inequality is necessary and sufficient for the specified one-step objective, not a surrogate.

Enumerate the bits on the \(p\) negative vertices. Fixing a branch moves those columns to the right, including the negative diagonal entries. Write \(C\ge0\) for the remaining integer matrix and \(b_v\) for the positive part of the residual demands. An infeasible branch is detected by testing \(C\mathbf1\ge b\); if \(b=0\), no further seeds are necessary. Otherwise for sets of remaining variables define
\[
 Z(X)=\sum_v\min\!\left\{b_v,\sum_{u\in X}C_{vu}\right\}.
\]
Every row marginal has diminishing returns, so \(Z\) is monotone integral submodular, \(Z(\varnothing)=0\), and the exact target is \(Z(\mathrm{all})=\sum b_v\). The singleton contribution of a remaining \(u\) is at most \(d(u)+a_u\le2\Delta+1\). Apply [Wolsey's greedy theorem](https://link.springer.com/article/10.1007/BF02579435), not a new submodular-cover bound. Each nontrivial branch takes polynomial time; the one matching an unrestricted optimum has \(z\) fixed ones, so its returned size is at most \(z+H_{2\Delta+1}(\mathrm{OPT}-z)\le H_{2\Delta+1}\mathrm{OPT}\). Choosing the smallest feasible output proves the claimed ratio with respect to the full optimum.

## Hardness even when \(p=0\) and \(1\le f(v)\le d(v)\)

Take an explicit Set Cover instance with nonempty universe \(U\) of size \(u\) and \(m\) nonempty sets whose union is \(U\). Let \(r_e\ge1\) be the incidence frequency of \(e\), and \(\tau\ge1\) the cover optimum. Make \(t\) disjoint copies of the incidence graph. In every copy, add a private right-side dummy set node for each element \(e\), with \(e\) as its only element neighbor. Let \(d_A\) denote the number of element neighbors of any right-side set node (original or dummy).

Make shared banks on both sides, of sizes \(g_L=1+\max_A d_A\) and \(g_R=\max_e r_e\), and set \(B=g_L+g_R\). Each set node \(A\) joins the first \(d_A+1\) left bank vertices; each element \(e\) joins the first \(r_e\) right bank vertices. Join the first left bank vertex to every right bank vertex and the first right bank vertex to every other left bank vertex. Give each bank vertex its own private pendant neighbor, on the opposite side. There are no other edges. In particular this is a connected simple bipartite graph.

Thresholds are \(f(A)=d_A+1\), \(f(e)=r_e+1\), \(f(b)=d(b)\) for bank vertices and 1 for pendant leaves. Ordinary rows have degrees \(2d_A+1,2r_e+1\) and \(a_v=0\); the leaf rows also have \(a_v=0\); bank rows have \(a_b=d(b)-1\ge0\). All thresholds lie between 1 and the actual degree.

A leaf's next bit equals the bank neighbor's initial bit, irrespective of the leaf's initial bit. **Every bank vertex must therefore be seeded.** Each then retains bit 1, since it has a seeded bank neighbor (for \(f=d\), one same-state neighbor suffices). The bank alone makes every set-node row true. Each element row still requires one adjacent original set or private dummy to be seeded, irrespective of the element's own state. No seeded element or pendant is needed. Replacing selected dummies by arbitrary incident original sets and deleting duplicate choices gives a cover in each copy without increasing the number of nonbank seeds. Conversely banks and a cover in each copy are a critical set, all elements and leaves initially zero. In particular
\[
 \mathrm{OPT}_{\rm graph}=B+t\tau,\qquad
 \text{any cost }C\text{ yields a cover of cost at most }\big\lfloor(C-B)/t\big\rfloor.
\]

Set \(t=Bu\). The output has \(N=2B+Bu(2u+m)\) vertices, polynomially many edges, and polynomial encoding length in the explicit Set Cover instance. A graph ratio \(\rho(N)\) would give a Set Cover ratio at most
\[
 \rho(N)+(\rho(N)-1)\frac B{t\tau}\ \le\ \rho(N)+\frac{\rho(N)-1}{u}.
\]
[Dinur–Steurer, arXiv:1305.1979v3, Corollary 1.5 and §6.2](https://arxiv.org/pdf/1305.1979v3#page=4), using Moshkovitz's Set Cover route, gives NP-hardness to approximate within \((1-\epsilon)\ln S\) as a function of explicit instance size up to standard polynomial-size encoding conventions. Here \(\log N=O(\log S)\); a polynomial \(o(\log N)\) approximation, or even an approximation ratio \(c\log N\) for small enough fixed \(c>0\), contradicts that unless \(\mathsf{P}=\mathsf{NP}\). Since \(\Delta\le N-1\), there is no \(o(\log(\Delta+2))\) guarantee either. No sharp logarithmic coefficient is claimed.

## Relation to existing domination results

[Cicalese–Milanič–Vaccaro, arXiv:1012.1529v2, §§2–3](https://arxiv.org/html/1012.1529v2), already give logarithmic approximation and hardness for **static** total vector domination and (strict) total \(\alpha\)-domination, as well as a related copy-and-padding construction. Total vector domination is an open-neighborhood quota at every vertex, whereas ordinary vector domination imposes such quotas only outside the chosen set. These are not claims about eventual progressive target activation. The all-neutral case of our algebra (\(a_v=0\) at every vertex) is literally static open-neighborhood majority covering; its cover method is prior. Our hardness construction does not use all-neutral or exact fixed strict-majority thresholds at the banks; it uses half-degree-coupled or higher thresholds with no negative self-coefficients and no frozen vertex. [Chlebík–Chlebíková](https://researchportal.port.ac.uk/ws/files/82933/DOMINATING_elsart.pdf), Theorem 4, already establish logarithmic-in-degree hardness for **static total domination at quota 1** on bipartite graphs; this is not the same degree-coupled reversible rule. The present scope is the exact reversible update, with the \(2^p\) branch bound and an explicit connected bipartite reduction preserving that threshold restriction. There is no claim of a new abstract covering result, constant thresholds, multiple steps, or a full classification for arbitrary thresholds.

## Independent exact replay

Run `node audit-reversible-critical-set-majority-cover.js` (Node.js 18+, no packages) for exact checks of one-step updates and enumeration on small graphs. The checks do not replace the proof.
