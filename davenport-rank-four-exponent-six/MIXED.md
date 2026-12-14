# Addendum: binary rank four, ternary rank at most three

With the notation and exact finite checks of the accompanying proof of $D(C_6^4)=21$, one also obtains
\[
                D(C_2^{4-h}\oplus C_6^h)=4h+5
                    \qquad (h=1,2,3).
\]
This includes $D(C_2^2\oplus C_6^2)=13$ and $D(C_2\oplus C_6^3)=17$. The case $h=1$ is included for completeness; the $C_2^3\oplus C_{2n}$ family for odd $n$ is classical. For the classical rank-four case see [Schmid, Electron. J. Combin. 18 (2011), P33](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v18i1p33), the discussion of groups $C_2^{r-1}\oplus C_{2n}$ in §4. The result should not be extrapolated by simply adding another binary factor: for the contrasting rank-five strict inequalities see [Geroldinger–Liebmann–Philipp, Theorem 3.1](https://arxiv.org/pdf/1009.5835#page=3).

**Proof.** The basis multiplicities give the lower bound. Put $d=2h$. In the proof of §1 substitute $\mathbb F_3^h$ for the ternary space, $d$ for 8 in the degree bound and $2d+5$ for 21 in the length. The initial covering-radius argument is also an instance of [Liu, Theorem 3.1](https://arxiv.org/pdf/2610.38447v1). A signing of Walsh maximum at most 3 would give distance at least $d+1$; thus finite check A is identical. The hypothetical minimal zero-sum sequence $U$ of length $N=2d+6$ has odd multiplicities, with binary support either eight or twelve as before.

Use the top form $\Phi$ on the $h$ variables with degree $d$. The constant on a zero-sumfree list is still 1: the coefficient multiplier $(-1)^h(2!)^h$ is 1 modulo 3. The invariance and the bound $2s$ of §2 are unchanged.

For twelve directions one necessarily has $h\ge2$. There are $d-3$ pairs; this number is odd, so the signs, constants and equations (*) of §4 are unchanged. For $h=2$ there is one pair, and its sum must be nonzero, giving mode 2 by choosing it as one basis vector. For $h=3$ the three pair sums span either two or three dimensions, since a smaller span would annihilate their product. Span two leaves two copies of the third coordinate and one nonzero linear functional on the first two, giving mode 2. Span three gives mode 3 by taking the three sums as a basis. Neither mode has any solutions in finite check B.

For eight directions there are $d-1$ pairs. The cube, polarization and exchange argument of §3 applies verbatim with $d-1$ selected occurrences and required span $h$. In particular $d-1>2(h-1)$, and in the dispensability argument $d-1-t_i>2(h-1-t_i)$. Thus for **every** selection $S$ of $t_i$ occurrences per class, $\Phi(S,v)=2^{-(d-1)}$ on every occurrence $v$ of $U$, including the selected ones. If $h=1,2$ this contradicts the total sum, since $3\nmid N$.

When $h=3$, $N=18$ and this last numerical contradiction is unavailable. Fix a pairing, with ternary sums $g_1,\ldots,g_5$. Expand $\lambda(x)=\Phi(g_1,\ldots,g_5,x)$ by choosing one term from each pair. The preceding equality applies to each of the $2^5$ indexed choices, so $\lambda(v)=1$ on all occurrences. The five means $a_j=g_j/2$ therefore lie on the affine plane $\lambda=1$ in $\mathbb F_3^3$. They are distinct: $a_i=a_j$ with $i\ne j$ would give $\lambda(a_i)=0$ by the cube relation for linear forms, whereas $\lambda(a_i)=1$.

Any five distinct points of $\mathbb F_3^2$ contain a full line: without such a line, each of the four parallel classes would contain at most two pairs of the points (three lines, each with at most two points), accounting for at most eight of the ten pairs. The three affine points of a full line sum to zero in $\mathbb F_3^3$. Hence the corresponding three $g_j$ sum to zero. Their six original occurrences also sum to zero on the binary side, contradicting minimality. $\square$

No additional computation is required beyond finite check A and modes 2 and 3 of check B.
