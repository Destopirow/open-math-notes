# A strict root annulus for zero-divisor graphs of modulus \(p^h q\)

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

**Theorem.** Let \(p<q\) be primes and \(h\ge3\). In the simple graph on the nonzero nonunits of \(\mathbb Z/(p^h q)\), join distinct residues whose product is zero. If \(I(x)\) is its ordinary independence polynomial, every zero other than \(-1\) satisfies
\[
\tfrac12<|1+x|<2.
\]
The zero \(-1\) has order \((p-1)p^{h-1}\). This proves the annulus assertion asked for in [Rather, arXiv:2606.04789v2, Remark 3.6](https://arxiv.org/html/2606.04789v2). The case \(h=2\) is Rather's Theorem 3.3, and the order at \(-1\) is already Rather's Theorem 3.5. We do not address the separate log-concavity question.

## Valuation expansion and coefficient bound

Put \(y=1+x\), \(X=p^{h-1}\), \(D_0=(q-1)X\), \(S=p^h+D_0\), and \(P(y)=I(y-1)\). The gcd classes of sizes \(B_j=(p-1)p^{h-j-1}\) with gcd \(p^j q\), \(0\le j<h\), will be called \(Q_j\); the classes of gcd \(p^i\), \(1\le i\le h\), will be called \(P_i\). The union of the \(P_i\) is independent and has size \(D_0\), by the missing \(q\)-factor. \(Q_j\) conflicts with \(P_i\) exactly when \(i+j\ge h\). Two distinct residues in \(Q_j,Q_k\) conflict exactly when \(j+k\ge h\), including the same-class test. If the highest occupied \(Q\)-index is \(j\), the eligible \(P\)-vertices count \(T_j=(q-1)(X-p^j)\). Write \(U_j=\sum_{i<j}B_i=p^h-p^{h-j}\). For \(2j<h\) the lower \(Q\)-classes are unrestricted and \(Q_j\) is nonempty, giving \(y^{T_j+U_j}(y^{B_j}-1)\). For \(2j\ge h\) only one vertex of \(Q_j\) is chosen, and the eligible earlier classes have indices \(<h-j\), giving \(B_j(y-1)y^{T_j+U_{h-j}}\). This recovers Rather's Theorem 3.4 in the form
\[
 P=A+C,\quad
 A=y^{D_0}+\sum_{2j<h}(y^{M_j}-y^{N_j}),\quad
 C=\sum_{2j\ge h} B_j(y-1)y^{E_j},
\]
where \(M_j=S-p^{h-j-1}-(q-1)p^j\), \(N_j=M_j-B_j=S-p^{h-j}-(q-1)p^j\), and \(E_j=S-qp^j\).

All exponents in \(A\), and \(m=(p-1)X\), are even. For \(p\) odd this follows from the odd powers of \(p\) and even \(q-1\); for \(p=2\) it follows from \(h\ge3,\ 2j<h\). For \(j<k\), direct subtraction gives \(M_j=M_k\) exactly when \(q-1=p^{h-j-k-1}\), and \(N_j=N_k\) exactly when \(q-1=p^{h-j-k}\). Thus neither family has a repeated value more than twice. Its only potential same-sign triple in \(A\) would be \(D_0=M_j=M_k\). The \(M\)-collision is impossible at odd \(p\) by parity. At \(p=2\), the equation \(M_j=D_0\) reads \(q-1=2^{h-2j-1}(2^{j+1}-1)\); if \(q-1\) is a power of two it forces \(j=0\) and cannot hold at two indices. Opposite-sign collisions only reduce the absolute coefficient. Consequently all coefficients of \(A\) have absolute value at most \(2\); at \(D=\max(D_0,\max M_j)\) the coefficient is at least \(1\), since \(N_j<M_j\le D\).

## Outer exclusion

For \(r=|y|\ge2\), the absolute contribution of the lower powers of \(A\), divided by \(r^D\), is at most \(2/(r^2-1)\le2/3\). Let \(j_0=\lceil h/2\rceil\), \(B=B_{j_0}\), \(L=E_{j_0}+1\). Then \(L\) is the largest exponent in \(C\). Since \(\sum_{j\ge j_0}B_j<2B\) and \((r+1)/r\le3/2\), the remaining normalized contribution is less than \(3B\,2^{-(D-L)}\) whenever \(D>L\). Comparing \(D\) to \(M_{\lfloor(h-1)/2\rfloor}\) gives \(D-L\ge(q-1)B-1\) at even \(h\), and \(D-L\ge qpB-1\) at odd \(h\).

If \(B\ge3\), the bound on the late contribution is at most \(3B\,2^{-(2B-1)}\le9/32\). For \(B=1\), necessarily \(p=2,\ h=3\), and the gap is at least 5. For \(B=2\) and odd \(h\) the gap is at least 11. For \(B=2\) and even \(h\), necessarily \(p=2,\ h=4\), and the gap is at least 7 unless \(q=3\). Each bound in these cases is \(<1/3\). In the sole exception \((p,q,h)=(2,3,4)\), the expansion gives
\[
P=y^{24}+y^{22}+2y^{21}-3y^{20}+y^{16}-y^{14}+y^9-y^8.
\]
Dividing all absolute lower terms by \(r^{24}\) at \(r=2\) gives at most \(1/4+2/8+3/16+1/256+1/1024+1/32768+1/65536<1\), and this bound improves for larger \(r\). Thus the leading term dominates on the whole closed exterior. Equivalently, Rouché on the reciprocal polynomial excludes nonzero roots with \(|y|\ge2\), including its boundary.

## Inner exclusion

In \(C\), \(j=h-1\) has \(E_j=m\) and contributes \((p-1)(y-1)y^m\). The other \(E_j-m\) are at least \(q(1-1/p)X\ge3X/2\), and \(\sum_{j<h-1} B_j/(p-1)<2X\). On \(|y|\le1/2\), their total magnitude after division by \((p-1)y^m\) is therefore at most \(3X\,2^{-3X/2}\le3/16\) (\(X\ge4\)).

For the bulk, \(D_0-m=(q-p)X\ge X\). If \(j\ge1\) and \(2j<h\), then \(U_j\ge m\) and \(T_j\ge (q-1)X(1-1/p)\ge m\), so \(N_j=U_j+T_j\ge2m\). At \(j=0\),
\[
N_0-m=(q-p)X-(q-1)\ge X-p.
\]
Hence every bulk gap is at least 6 unless \(p=2,\ h=3\). In that case, if \(q\ge5\), then \(D_0-m\ge12\), \(N_0-m=3q-7\ge8\), and \(N_1-m=2(q-1)\ge8\). On the indicated disk, even exponents and the coefficient bound give a normalized bulk contribution at most \(2\cdot2^{-6}/(1-1/4)=1/24\). Including the linear term, the nonconstant contribution to \(P/((p-1)y^m)\) is at most \(1/2+3/16+1/24<1\). For the sole exception \((p,q,h)=(2,3,3)\), the polynomial is \(P=y^4(-1+y-y^2+2y^6)\), and the sum of absolute nonconstant terms on the disk is at most \(1/2+1/4+2/64<1\). Thus in all cases \(P/y^m\) is a polynomial with nonzero constant and has no zeros on the entire closed inner disk. This proves both strict inequalities.

The accompanying JavaScript checker uses exact integer comparisons and the original residue graph for small regressions. The proof above, not finite verification, covers all \(p,q,h\).

[Companion formula and classification of maximum sets](MAXIMUM-SETS.md). Run `node audit-zero-divisor-annulus-and-maxima.js` (Node.js 18+, no packages) for independent finite checks of both statements.
