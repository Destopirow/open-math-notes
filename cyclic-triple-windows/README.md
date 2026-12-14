# Shortest cyclic progression windows for three residues: a universal bound and exact semiprime test

Let $M(m)$ be the largest, over all generating triples in $\mathbb Z/m\mathbb Z$, of the smallest number of steps in a covering arithmetic progression whose step is a unit modulo $m$. If $p$ is the least prime factor of $m$, then
\[
 M(m)\le \max\{m/p,\lfloor 2\sqrt{m/3}\rfloor\}\quad (m\ge3).
\]
When $m$ is composite and the divisor bound dominates, equality holds at $m/p$, and all extremizers have a pair whose difference is a nonzero multiple of $m/p$. In the remaining semiprime window (including prime squares) we give a finite exact arithmetic test for $M(m)$ and all extremal affine orbits. The test is not a short closed form in the two primes.

**Proof and reproducibility**
- [Theorem and complete proof](THEOREM.md)
- [Independent proof audit](AUDIT.md)
- Author regression: `node verify-kadlec-4-1.js` (Node.js 18+, no packages).
- Independent regression: `g++ -O3 -std=c++17 verify-kadlec-visible-audit.cpp -o verify-kadlec && ./verify-kadlec`, with assertions enabled.

This answers the universal inequality and gives an exact arithmetic characterization for the remaining cases in [Robert Kadlec's Open Problem 4.1](https://hexagonmath.org/pdf/2611.01310v2#page=17), manuscript v2.2. Kadlec's earlier even-modulus theorem is a cited upstream result with its own Lean verification. This new odd-composite proof is analytic and independently reviewed; no claim is made that it has been formalized in Lean. The finite replays only check the arithmetic criterion and its affine-orbit output against direct enumeration.

中文摘要：任给循环群中的生成三点集，要求用公差可逆的等差数列覆盖。本文证明所需步数的最坏值至多是「模数除以最小素因子」与「六角格上界」的较大者；前者占优的合数情形达到上界。对剩余半素数（含素数平方）给出精确的整除判据和全部极值仿射轨道的搜索公式，不宣称得到简洁闭式。

Keywords: progression windows, unit difference, generating triples, odd composite modulus, semiprime, hexagonal norm, primitive congruence lattice, Kadlec Open Problem 4.1.
