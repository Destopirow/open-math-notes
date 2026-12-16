# Exact rank–gap summaries for bounded-novelty L continuations

AI-assisted mathematics, independently checked with a separate exact implementation; not human peer reviewed.

These are exact posterior-count identities for the [pinned Guess Number Arena rules](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py#L37-L106), not a new score bound or an exact optimization theorem. A literal L query returns the longest-common-subsequence length, Y counts query-position membership, and repeat cost is based on the literal digit-string length, not on its effective alphabet.

## Exact bridge

Conditional on the support S, assume the initial target permutation is uniform. Fix an observed L/Y transcript, conditioning any independent strategy randomness if necessary. Let V be the set of symbols of S present in its L words, and let rho be the relative order of V. A fixed transcript fixes its words and replies, and every reply is determined by (S,rho); the chosen words are fixed by the prior replies along that path. Thus conditional on any positive posterior descriptor (S,rho), the unobserved completions remain uniform. The posterior on descriptors themselves need not be uniform. For a deterministic observation and a positive uniform finite fiber, the prior within-fiber law is unchanged on the whole fiber exactly when that observation holds throughout the fiber. G/R do not in general meet this condition.

For a new visible U⊆S, write I=V∩U and iota=rho restricted to I. For a proposed U-order tau with the same restriction to I, let v_j and u_j be the counts of old-only and new-only symbols in the gaps before, between and after the common symbols. Then
$$
\Pr(\tau\mid S,\rho)=\frac{|V|!}{|V\cup U|!}\prod_j\binom{v_j+u_j}{v_j}.
$$
Inconsistent separator orders have probability zero. The numerator counts interleavings of two fixed chains in each separate gap; the denominator counts all orders of V∪U extending rho. Symbols outside V∪U have constant extension multiplicity. Average this kernel with the true posterior weights. For exact rho and at least one new symbol z, the full projected law determines the old separator order and every rank of x∈I because Pr(z precedes x) = rank_V(x)/(|V|+1). Thus the gaps cannot generally be replaced by the separator order alone. This does not say mixtures of old orders are identifiable; when U⊆V use only the restricted order, and when I is empty the projected order is uniform conditional on S.

## Exact truncated interface and its linear dimension

Retain I⊆V of size s, let r=|V∖I|, and fix a hypothetical future budget d on the number of distinct present symbols from S∖V. For each separator order iota preserve its unnormalized moments against
$$
\prod_{j<s}\binom{v_j}{\alpha_j},\qquad |\alpha|\le\min(d,r),
$$
on the simplex of gaps Σ_j v_j=r. If only h=|S∖V| symbols are available, d can be replaced by min(d,h). The omitted gap is v_s=r−Σ_{j<s}v_j. A query using only retained old symbols and e≤d new present symbols is evaluated by first forming the law of the order on I plus these e labels. Its kernel is proportional to a product of shifted binomials of total polynomial degree e. Delete unused retained letters only from this projected order, and evaluate the actual LCS of the literal word. Repeated present digits in the word need not be deleted. When e>r, polynomial functions on the finite simplex already have a basis at degree r. Sum unnormalized per-support reply masses for the same literal word; for an arena price cap that requires actual per-class counts, store those counts as well. Carry the balance and all literal lengths used as separate state.

For every fixed support, put d'=min(d,r,h). The linear span of all one-shot reply-mass functionals in the complete allowed dictionary has dimension binom(s+d',s) for each separator order. For the reverse direction, choose e≤d' distinct genuine new labels and ask a word that lists them and I once in a prescribed order. Full-length L reply occurs exactly for that projected order. Choosing novelty gaps (u_0,…,u_{s−1},0) with total e, the corresponding product of shifted binomials evaluates the raw moment with multi-index u plus moments of lower order: Vandermonde gives binom(v+u,u)=Σ_{a=0}^u binom(u,a) binom(v,a), whose diagonal coefficient is 1. Thus all retained moments are recoverable. On grid nodes v' in N^s with |v'|≤r the full degree-r evaluation matrix is triangular in total degree with ones on the diagonal; any truncated subset of columns is independent. If the only required coordinate is mass and the word would be empty, mass is already available from the total of any legal distribution. The actual arena width bound for nonempty recovery words is satisfied since s+d'≤|V|≤9. This is a per-support linear rank on arbitrary gap mixtures, not a claim about dimension among reachable states or identifiability of individual support distributions in a mixture.

For an adaptive L/Y subtree, the original row can evaluate every path if the union of present new labels exposed along it is at most d, and no path uses a forgotten old label. For a fixed path reconstruct the law on the union once and evaluate all predicates together. A per-action novelty condition alone does not justify a recursion. A continuation cap using only reconstructed quantities and separate legal fee state remains admissible; exact reply counts alone do not give an exact Bellman optimum, an exact individual terminal value, or unrestricted G/R pruning.

## Actual checks

In class 8, L01234 then L05679 has true count **80,326** at replies (2,2); the support-aware independent-visible-order approximation gives **71,526**. These are counts over the 362,880 class-8 targets, not full-prior counts. Their fees are 1 then 2. Two other second queries give exact versus shortcut 50,338 versus 1,844,137,344/40,320 (L405167, responses (3,2), fee 1) and 68,592 versus 3,013,984,512/40,320 (L40516, responses (2,2), fee 2). L5679 has disjoint present alphabets and every cell equals its conditional product sum.

For an actual shared fee state, Y01234=5 then Y56789=0 forces support 01234; either L00120=3 or L01210=2 leaves balance 5, used literal-width set {5}, and 40 worlds of weight 24 each. The old orders on V=012 are {012,120} versus {102,201}; keep I={0}. The ranks minus one are {0,2} versus {1,1} with equal mass on the respective two orders. Their degree-one rows agree, so all one-shot words over 03456789 omitting at least one of 3 and 4 have identical response counts, at every literal width 1–9 and its genuine price. Nevertheless L034 has reply counts (7,26,7) versus (6,28,6); and two queries L03 then L04 have joint response (2,2) in 14 versus 12 worlds. The latter queries cost 1 then 2, leaving 2 points. This is a counterexample to refreshing the same one-step statistic after every action, not a separation of optimal scores.

## Attribution

Uniform merges of packet orders and the binomial counts are classical; see [Bayer–Diaconis 1992, pp. 294–296 and Lemma 1](https://www2.stat.duke.edu/~scs/Courses/Stat376/Papers/ConvergeRates/Shuffling/BayerDiaconis1992.pdf). The exact unlabeled gap law is a Dirichlet–multinomial law with parameters v_j+1, as in [O’Neill 2025, §3, especially Theorem 10](https://link.springer.com/article/10.1007/s44199-025-00125-y). Its probability divided by e! is exactly the labelled kernel above. Falling-binomial expansion and interpolation are classical as well. The contribution is the arena-specific posterior and finite-novelty interface, its precise linear rank via the full physical dictionary, and the concrete conditional histories diagnosing its limit.

## Replay and sequential use

Run `node audit-L-rank-gap-bitset.js` to reproduce the included [exact results](EXACT-RESULTS.json), with no dependencies or contestant source. This implementation computes LCS by bitset updates rather than by the authors’ ordered-shuffle counts. See [the sequential moment update](SEQUENTIAL-UPDATE.md) for a separately checked observation recursion under an explicit cumulative alphabet restriction.
