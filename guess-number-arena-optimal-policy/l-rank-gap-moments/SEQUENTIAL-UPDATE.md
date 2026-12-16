# Exact sequential moment update for L observation summaries

Independently checked separately from the formulas in [the main note](README.md), including 9,040 finite nonuniform moment comparisons. This is a recursion for *observation summaries*, not an optimizer. Work per fixed support S. Initial support-uniform completions, the L/Y rule, V, retained I⊆V, and gap moments are as in the audited bridge. V records **all** previously exposed present labels and never discards them, whereas I may shrink. Use unnormalized moment masses for mixed supports. The physical literal string and its used-width mask and balance update are always stored separately; no erasure or projection changes the actual fee.

## One legal L step

Suppose the literal question q meets the old present V only in I, and E=(S∖V)∩q has e distinct labels, e≤d. Start with the old moments of degree at most min(d,r), r=|V∖I|. For each proposed new order tau on I⁺=I∪E, its restriction to I determines iota. Take u_j to be the number of E labels in old gap j. In that gap, tau creates u_j+1 subgaps indexed t=0,…,u_j. In a completion, the old forgotten chain of size v_j splits across them with counts w_{jt}. For each weak composition of v_j into these sizes there is *one* union order of V∪E extending the prescribed old order rho and tau. Every such choice has conditional probability c=|V|!/(|V|+e)!, independent of the splits; all remaining letters extend uniformly.

Pick a new multi-index a on the subgaps (one coordinate may as before be omitted). For each tau, summing over all compatible placements gives
$$
W_{\tau,a}=\frac{|V|!}{(|V|+e)!}\sum_{\rho:\rho|_I=\tau|_I}\operatorname{mass}(S,\rho)\prod_j\binom{v_j+u_j}{u_j+\sum_{t=0}^{u_j}a_{jt}}.
$$
Indeed the coefficient of x^{v_j} in
$$
\prod_{t=0}^{u_j}\sum_{w\ge0}\binom{w}{a_{jt}}x^w
=\frac{x^{\sum_t a_{jt}}}{(1-x)^{u_j+1+\sum_t a_{jt}}}
$$
gives the binomial factor. This is a polynomial of total degree ≤e+|a| in the old gap coordinates. For |a|≤d−e it can be evaluated from old moments, reducing polynomial functions on the simplex through degree r as usual. Retain W_{tau,a} for tau giving the observed L response (evaluate literal q against tau; erase only labels absent from S for this calculation); set all other rows to zero. These are exactly the unnormalized updated moments for V⁺=V∪E and I⁺, through degree min(d−e,r). If normalizing, normalize across all surviving (S,tau), not each support independently. A Y step only restricts S and consumes no ordering novelty. For each path and support, the sum of paid novelty degrees (not point fees) equals the number of distinct present labels used in L after the original V, and previously exposed labels never become fresh again. This is also valid for e=0, when the observation simply selects available separator orders.

## Legitimate projection after a step

Project I⁺ down to any J⊆I⁺, without changing V⁺. For a fixed tau the gap between consecutive J labels (including endpoints) has hidden length equal to the number of removed separators in that gap plus the sum of the constituent old subgap sizes. Hence a product of falling-binomial tests in new gap lengths is a polynomial of the same total degree in the original subgap variables. Evaluate it with available moments; sum all rows tau with the same restriction to J. This gives the exact projected truncated rows for the same remaining novelty budget (on its enlarged finite gap simplex); higher moments are not guaranteed by degree truncation alone, though full interpolation on the old simplex or other special information can recover them. The projection is legal for a continuation restricted to J and truly unseen labels; if a later query may mention a dropped old symbol, keep the finer table or rederive the richer law from an earlier sufficient state. In particular never reclassify a forgotten label as an independent fresh one.

## Nonuniform hand example

S={0,1,2,3,4}, V={0,1,2}, I={0}, budgets d=2 and r=2. The old descriptor gives order 012 with probability 1/3 and 120 with probability 2/3, uniform within each old fiber. These correspond to old gaps (0,2) and (2,0). This prescribed nonuniform order mixture is a mathematical example and not asserted to be an arena-reachable history. Ask L03 and observe 2, so tau=03, u=(0,1), e=1 and c=1/4. The updated unnormalized mass and the three degree-one gaps (before 0, 0–3, after 3) are (5/12,1/3,1/4,1/4). Thus the conditional means are (4/5,3/5,3/5). Now L04=2 has conditional probability (2+3/5+3/5)/5=16/25, hence joint probability 4/15. Independent direct count: given old order 012, 12 of the 20 labeled interleavings put both 3 and 4 after 0; given 120, only 2 of 20 do. Weighted sum (1/3)(12/20)+(2/3)(2/20)=4/15. If dropping 3, the single trailing gap for I={0} is 1 plus the latter two lengths, with conditional mean 11/5; L04 remains correctly predicted, but one must not use a query mentioning 3 with that projected state.

Also replayed on the two actual 40-world histories from the principal audit. After L03=2, the unnormalized first-moment rows (mass, three gaps) are (20,10,15,15) and (20,20,10,10), giving (40+15+15)/5=14 versus (40+10+10)/5=12 worlds with L04=2. The actual literal widths 2,2 are debit 1 then 2. The generating identity is classical; what would be new as a tool is the joint labeled moment update and its exact cumulative consumption for these observation histories, not the identity itself or a game-value calculation.
