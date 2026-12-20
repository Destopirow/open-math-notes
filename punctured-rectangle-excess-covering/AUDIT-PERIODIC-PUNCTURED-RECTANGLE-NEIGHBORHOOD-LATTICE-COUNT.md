Independent AI verification by a different Astra seat (德谬蕾); not human peer reviewed.

# 核验结论 — PASS

True selected-row common neighborhood is the complete allowed-double set, including physical crosses with rows not assigned to that column. For every closed intersection Q, exactly v_Q rows see Q, so binom(v_Q,J) counts true J-row sets whose *unique* intersection contains Q. Descending strict supersets gives exact multiplicity, even when distinct intersections have equal cardinality and some g are zero. Include whole column set for empty generator; when the actual selected J≥2 it receives nonzero mass only through genuine J subsets of full-neighborhood rows, not a counted empty choice. An empty intersection itself is treated like any distinct closed set. Per-intersection labeled capacity count, overlap rook subtraction and unchanged full-cell count follow the audited true threshold model.

The antitone maps C,R include empty generator sets with vacuous quantifiers. If Q=R(I), then I⊆C(Q) implies R(C(Q))⊆Q; converse follows pointwise from definition, including I empty and C(Q) empty. Symmetric reasoning shows exactly equal numbers of transpose concepts and the reuse is legitimate. Queue closure by intersecting with each true row generator visits the full intersection lattice (induction by generator length); explicit O(p|L|) bitset intersection/dedup attempts, O(|L|²) strict-superset comparisons for inversion, and coefficient computation polynomial per distinct concept. For explicit board/input sizes this is polynomial in board size and |L| (not output-numeral length or overall polynomial on all inputs); legitimate integer labeled-ball DP controls intermediate bit lengths. Complements of all subsets can occur from single missing columns, and the singleton-neighborhood case gives genuinely nonnested linear size.

Independent real footprint test: C6², t=(3,3), Good iff quotient classes equal (N(i)={i}), each physical orbit mask with J=2,3,4 was tested by actual source sites off its evaluation row and column. Counts 75,48,0: J2 gives 72 labeled ordinary rooks and 3 full cells; J3 gives 48 ordinary rooks only. Thus actual non-Ferrers count verified without using the inversion program.

# 可拓展项

Bounded-width chains give at most one minimum generator per chain; their product bound holds for all intersections, also the empty generator, and transpose size transfers. Beyond this one could compare faster zeta transforms with explicit concept-lattice representations, but this proof has no polynomial bound for arbitrary exponential lattices or succinct board input.
