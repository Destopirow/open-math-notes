# Weighted two-face discrepancy on a ternary product grid: exact scalar optimum versus zero vector optimum
Cross-domain application in finite discrepancy theory; see the [independent audit](AUDIT-QUANTUM-HEDGING-TOOL.md).

## Statement
For any n≥2, put integer weights A=8n on letter 0 and B=4n−1 on each of letters 1,2. For each two-dimensional coordinate face of {0,1,2}^n (fix other coordinates, let these two vary), weight its nine points by the products of the two corresponding letter weights. Define scalar discrepancy as the minimum over global sign assignments of the maximum absolute weighted face sum; define vector discrepancy analogously with real unit vectors and Euclidean norms (arbitrary finite dimension).
- Scalar optimum is exactly 4. The only global minimizers are the two signs ±(−1)^(number of nonzero letters).
- Vector optimum is zero, with the explicit field from Weighted Tensor Gram Lift, no SDP or search needed.
- Divide face sums by (A+2B)^2 if using conditional-probability normalization; the scalar optimum is 1/(8n−1)^2 and the vector optimum is still zero.

More generally for A=2B+delta with 0<delta/B<(sqrt(5)−1)/2, the scalar face optimum is delta² with the same unique checkerboard pattern up to sign. If additionally 1−(2B/A)^2≤1/(2n), the same vector optimum zero holds. Thus primitive integer weights gcd(A,B)=1 also allow arbitrarily large unnormalized scalar gap at fixed n (e.g. choose prime B large and delta a fixed small positive fraction of B below the strict sufficient threshold). This is not a claim about uniform unweighted discrepancy or large normalized gaps.

## Proof of exact scalar optimum and uniqueness
Fix an arbitrary face, multiply its pattern by an overall sign so the high-high entry is +1. Write the sums of four mixed signs and four low-low signs as 2u and 2v respectively, where u,v∈{−2,−1,0,1,2}. The exact weighted sum is
  F=A²+2AB u+2B² v
   =2B²(2+2u+v)+2B delta(2+u)+delta².
If u=−2, this is delta² when v=2; otherwise |F|≥2B²−delta²>delta². If u=−1,v=0, it is 2B delta+delta²>delta². For u=−1,v≤−1 it has absolute value ≥2B²−2B delta−delta²>delta², the strict inequality being exactly delta/B+(delta/B)^2<1; v≥1 is larger positive. If u≥0, then 2+2u+v≥0 and the second term is already positive. Thus equality occurs only at u=−2,v=2, forcing every mixed sign −1 and every low-low sign +1, relative to the high-high sign. Global low-count parity gives this pattern on every face. Conversely a minimizer forces equality on every face since no face admits a smaller absolute sum; for any coordinate move between 0 and a low letter it forces opposite signs (use any second varying coordinate), and a move between the two low letters keeps the sign. Connectivity then gives the two stated minimizers.

For the vector result normalize to a=A/(A+2B), low weights b/2=B/(A+2B). The conditions of the tool are R=a/b=A/(2B) and n[1−R^(−2)]≤1/2, which hold at A=8n,B=4n−1. Its unit field cancels every normalized face sum, hence unnormalized too.

## Mathematical scale and limits
At n=12, 531,441 variables and 3,897,234 weighted nine-point faces admit the symbolic zero-vector certificate, whereas every scalar choice incurs at least 4 on each face, with equality only as above. Treating a full Gram as a dense matrix here would give 282,429,536,481 entries. This compares mathematical description sizes, not a benchmark against the best existing symmetry-aware algorithms. The vector output dimension grows with n; no dimension-two or fixed-vector-rank assertion. The elementary scalar computation plus general vector synthesis makes this a genuinely different optimization problem from a quantum tester, albeit with the same cancellation equations on the vector side. Discrepancy and vector discrepancy are classical; bounded targeted searches did not locate this exact sharp two-face product-bias comparison. No claim to improve general discrepancy inequalities or to have exhaustive priority.