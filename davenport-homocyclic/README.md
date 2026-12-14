# Homocyclic Davenport counterexamples by a circular two-way signal

Write C_n for the cyclic group of order n, d(G) for the largest length of a sequence in G with no nonempty zero subsum, D(G)=d(G)+1. Indexed positions of a sequence are distinct, even if their values coincide.

**Theorem.** Suppose n=PQ, P,Q>1 coprime. Put k=n−min(P,Q)+1 and R=6k+1. Then for every positive rank r,
$$
 D(C_n^r)\ \ge\ r(n-1)+1+\left\lfloor\frac{r-1}{6k}\right\rfloor .
$$
In particular D exceeds the classical basis value for all r≥R.

**Scope and source.** Gao, Geroldinger, Wang and Zeng, [arXiv:2611.24775v5](https://arxiv.org/pdf/2611.24775v5), 3 December 2026, already supplied counterexamples to the van Emde Boas–Kruyswijk conjecture at every non-prime-power exponent. Their general Theorem 1.1 uses R₀=9(2n+1−P−Q) with denominator R₀−1; here R<R₀. The stronger special bounds in their §3 remark when n≡2 (mod 4), including n=6, remain preferable there. No exact D or least rank is claimed. For n=12=3·4 we obtain R=61 in place of 162, hence D(C_12^61)≥673. For n=15=3·5, R=79 in place of 207 and D(C_15^79)≥1108. The branch and routing rules below are adaptations of their Lemmas 3.1 and 3.2, and the iteration is theirs. The new mechanism is a circular array in which both CRT factors share one data occurrence, a single signal, one side constraint and two switches at each position.
**中文摘要。** Gao 等已证明 van Emde Boas–Kruyswijk 的 Davenport 常数猜想在非素数幂指数下会失败。本文给出更低的一般保证秩：若 $n=PQ$、$P,Q>1$ 互素，则从 $r=6(n-\min(P,Q)+1)+1$ 起已有反例。比如 $n=12$ 的门槛从一般公式的 162 降为 61，$n=15$ 从 207 降为 79。这里是保证出现反例的上界，不是首次反例秩的精确值。

**Keywords:** Davenport constant, homocyclic finite Abelian groups, zero-sumfree sequences, counterexample rank, van Emde Boas–Kruyswijk conjecture, CRT routing, Gao Geroldinger Wang Zeng.

### Linear realization rules

Write e_P,e_Q for the CRT idempotents in C_n, so e_P=1 modulo P and 0 modulo Q, and e_Q=1−e_P. In any coordinate, specifications modulo P and Q are imposed simultaneously by CRT. We describe sums in certain coordinates as linear expressions in bit variables, with auxiliary outputs allowed as below. A coefficient of a bit is simply a coordinate of its term. Output coordinates with n−2 pure units (the unit vector on that coordinate) can be zeroed unless the displayed expression is 1 modulo n, because [0,n−2] excludes exactly −1. If that expression is 0, no units may be used in a zero sum. Put B=n−1.

*Branch.* For any two actual bits x,y one can adjoin one coordinate and B terms, producing linear forms L_P,L_Q such that under zero on that coordinate, their pair, read respectively modulo P,Q, is (0,0) when xy=0, and either (1,0) or (0,1) when xy=1. No auxiliary term is selected when x=y=0. Indeed let E be the integer representative of e_P, K=E−1 (1≤K≤n−2). Put x+y plus B unit bits on the new coordinate; mark K of the units and let j count the marked units selected. Read
$$
 L_P=K(x+y)-j\bmod P,\qquad L_Q=-K(x+y)+j\bmod Q .
$$
The number of units forced is 0,B,B−1 for x+y=0,1,2, respectively. In the last case K(x+y)−j is K or K+1, which gives the two claimed outputs. One may use these outputs with arbitrary coefficients in other coordinates. We use the same rule with the two factors in either order.

*Routing.* Suppose t bits w_j need to serve t signal positions, each position requiring one residue modulo P and one modulo Q. Assign each bit bijectively to the positions in each modulus separately; the two bijections need not agree. There is a cost of 2t coordinates and 2tB terms to realize the following linear outputs controlled by another bit z:
- when z=0 the two assigned residues at each position are the corresponding original bits;
- when z=1 each position has equal bit values in both moduli, possibly depending on all choices.
If z=0 and all w_j are zero, no routing auxiliaries can occur.

For each w_j use the branch on z,w_j with outputs p_j,q_j. Send w_j−p_j modulo P and q_j modulo Q to the P-assigned position; send p_j modulo P and w_j−q_j modulo Q to the Q-assigned position. If z=0 this gives the assigned residues. If z=1 a selected w_j travels as one complete bit to just one of the two positions, including the case when both positions coincide. For every receiving position add a coordinate, B units and designate one of them. On this coordinate, besides its units, put the sum of the q_j from the P-assigned source (embedded with e_Q) and p_j from the Q-assigned source (embedded with e_P). Subtract the designated unit's bit from both output residues of the position. At z=0 all these unit bits vanish. At z=1 incoming count 0 forces no such units, count 2 forces all (because e_P+e_Q=1), and count 1 loses at most one. Thus the net count is always a bit. This also proves emptiness when all the named bits vanish.

### One cell

Use data and side bits a,b, global bit z and a routed signal with residues y_P,y_Q. Use two branches, on (z,b) and (a,b), with respective output pairs (p,q) and (s,t). Define the following linear expressions, with left and right columns read modulo P and Q, respectively:
$$
\begin{array}{ll}
 d=a+p-z, & e=a+q-z,\\
 I=y_P+a-s+p-z, & U=y_Q+t+q,\\
 S=b-s-y_P, & V=b-a+t-y_Q.
\end{array}
$$
Use a side coordinate with n−2 pure units and displayed residues (S+z,V+z). At z=1 it forbids (S,V)=(0,0). At z=0, d=e=a; if also a=0 all branch outputs vanish, I=y_P and U=y_Q, and when both signal residues are zero the side coordinate forces b=0.

**Cell implications.** At z=1 write y=y_P=y_Q as a bit by routing. If the side coordinate vanishes, then
$$
 d\ne0\ \text{or}\ I\ne0 \ \Longrightarrow\ U=1,\qquad
 e\ne0\ \Longrightarrow\ I=0.
$$
If b=0 then p=q=s=t=0. The case (a,y)=(0,0) is forbidden. For a=1 we have d=e=0 and I=U=y; for a=0 and y=1 we have I=0,U=1. If b=1, then p+q=1 and s+t=a as ordinary bit identities. Thus S and V are both 1−s−y in their respective moduli. The side condition excludes s+y=1, so y=s. Now I=d, U=e+1; at least one of d and e is zero since exactly one of p and q is 1 and a is a bit. This proves both implications. These arguments remain valid if one factor equals 2.

### Closing the circle

Take one data coordinate, B data bits a_1,...,a_B and one extra bit z. For i=1,...,k use a cell with a=a_i and a separate side bit b_i. Regard cell subscripts cyclically modulo k. For each i take a link coordinate with n−2 pure units and the displayed residues
$$
       (I_{i+1}+z,\ U_i)  \quad\bmod (P,Q).
$$
Introduce one extra bit w_i per link. Route the k such bits to the k signal positions: w_i is assigned to position i+1 for P and to position i for Q. These are the two bijections required in the routing rule. On the data coordinate impose
$$
 \left(z+\sum_{i=1}^k d_i+\sum_{i=k+1}^B a_i,\
       z+\sum_{i=1}^k e_i+\sum_{i=k+1}^B a_i\right)
       \quad\bmod (P,Q).
$$
Every displayed expression is linear in actual occurrence bits upon substituting the branch and routing formulas. The only equations imposed are the stated coordinates, including the definitions of the auxiliary coordinates.

Suppose every coordinate vanishes. If z=0, the data sum is the same ordinary sum of B bits in both moduli and must be 0 modulo n. Thus all a_i vanish. Each link then has the two residues of its own bit w_i before the pure units, forcing w_i=0. All routing auxiliaries are absent. Each side coordinate now forces b_i=0. All local branch auxiliaries and all pure units are absent as well.

If z=1, some d_i and some e_j must be nonzero: if either family were all zero, the corresponding data expression would lie between 1 and 1+B−k=min(P,Q)−1 before reduction. A nonzero d_i makes U_i=1. The link forbids simultaneously U_i=1 and I_{i+1}=0, so I_{i+1} is nonzero and the next U is 1. Continuing around the circle gives I_j nonzero for every j. This contradicts the second cell implication at the nonzero e_j. Thus every zero sum is empty.

There are 1 data, k link, k side, 2k local branch and 2k routing coordinates, totaling 6k+1=R. Besides z, each coordinate accounts for B positions: the data bits, a link or side bit with n−2 units, or B auxiliary terms. Thus the length is RB+1.
### Iteration

Choose any link or side coordinate f and remove its n−2 pure copies. Any nonempty subsum of the remainder lying on that axis equals f: the other possibilities could be cancelled by the removed copies, including 0 by the empty choice. In any zero-sumfree sequence over C_n^t replace a term g by this remainder, mapping f to g and using R−1 fresh coordinates for the other axes. Any zero sum using inserted terms would project them to zero on the fresh coordinates, contracting them back to g and contradicting the original zero-sumfreeness. The replacement adds R−1 coordinates and (R−1)B+1 terms. Begin with B units in rank one and repeat as often as the rank allows, padding every spare axis with B units. This yields the claimed bound.

### Dependencies and reproducibility

No computer output or unproved hypothesis is used in this proof. An optional script can check the arithmetic switches, the complete local transition table, the coordinate construction and the numerical examples; it is not a search over the 2^(RB+1) subsets. The existence theorem is proved by the two exhaustive cases z=0 and z=1 above. No novelty is asserted for the older disproof, CRT switch, routed bit principle or insertion argument.

### Replay and independent verification

Run `python3 -B verify-circular.py` with Python 3 and its standard library. It checks all 10,600 local cases across 200 pairs of coprime factors and constructs six example matrices. Run with two coprime integers to emit the corresponding matrix. The exact zero-sum-free conclusion for each matrix follows from the symbolic proof, not exhaustive enumeration of its subsequences. The symbolic circular propagation, arithmetic switches, and insertion step were independently checked.

The [independent matrix audit](verify-matrix-independent.py) uses a literal CRT lookup rather than the generator’s arithmetic and checks 2,372,347 coefficients and 260 usable substitution axes in nine cases, including interchanging the factors. Run `python3 -B verify-matrix-independent.py verify-circular.py` with assertions enabled.
