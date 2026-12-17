# Exact quantitative seven-coin benchmark

Two of seven labeled coins are heavy. Equal-size disjoint pans give the exact signed difference of their heavy-coin counts. With starting balance five, a first-query fee of one and subsequent fee of two, the optimal average score is 34/21 over the 21 equally likely pairs. The finite benchmark compares four concave bounds with the exact integer relaxation and shows why ordinary concave domination need not hold for the integer objective.

See the [proof and scoring conventions](PROOF.md) and [independent audit](AUDIT.md); run `node audit-histogram-conservation-balance-transfer.js` to reproduce the checks. This is not the standard three-outcome balance and does not change the Guess Number Arena global bounds. Developed and independently checked by separate AI agents; not human peer reviewed.
