# A 38-term obstruction in Liu's dimension-nine Fourier problem

**Historical note:** The [subsequent exact dimension-nine result](../four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

We prove $\nu(9)\ge41$, where $\nu(d)$ is the least full Fourier support of an $\mathbb F_3$-valued function on $\mathbb F_2^d$ whose only zero is the origin. Combined with the signed 44-term construction in the accompanying note this gives $\nu(9)\in\{41,44\}$. This still does not determine $\nu(9)$ exactly. The exact resulting Davenport constants are proved separately in [Davenport corollaries](davenport-corollaries.md).

The starting inequalities are [Chao Liu, arXiv:2610.38447v1, Lemma 5.1](https://arxiv.org/pdf/2610.38447v1#page=11), and the old lower bound was 38. Only the exclusion of 38 is new here. The support includes the constant coefficient.

## 1. Defect directions and integer characters

Write $P,Q$ for the positive and negative subsets of the Fourier support as well as $p_0,q_0$ for their cardinalities; reverse all signs if needed to have $p_0\le q_0$. Since $f^2=1-\delta_0$, the full support size $n$ is $2\bmod3$; for a nonzero direction $t$, the numbers $s_t,o_t$ of unordered same-sign and opposite-sign pairs with difference $t$ satisfy $s_t-o_t\equiv -1\bmod3$. Therefore

$$
                       s_t+2o_t=2+3k_t,\qquad k_t\ge0 .
$$

Summing over $t\ne0$ gives $\binom n2+p_0q_0\ge2(2^9-1)$, which excludes $n\le35$. Since $p_0-q_0\equiv f(0)=0\bmod3$, the possibilities for $n=38$ are

$$
 (p_0,q_0,L)=(13,25,2),\ (16,22,11),\ (19,19,14),\qquad
 L=\sum_t k_t=(p_0q_0-319)/3 .
$$

Let $K$ be the binary span of the multiset with $k_t$ copies of each $t\ne0$. For a binary character $\chi$ let $p=\sum_{u\in P}\chi(u)$, $q=\sum_{u\in Q}\chi(u)$ as **integer** sums, and $w=\sum_{\chi(t)=-1}k_t$. For every nontrivial character,

$$
                         p^2+4pq+q^2=34+6L-12w.                 \tag{1}
$$

Indeed the left side has constant contribution $n=38$ and the coefficient for each nonzero direction is $2(s_t+2o_t)=4+6k_t$. The list of possible integer $(p,q,w)$ is obtained by checking $|p|\le p_0,\ |q|\le q_0$, the prescribed parities, and $0\le w\le L$.

The length-$L$ binary linear code obtained by evaluating characters on the multiset has dimension $\dim K$. Its possible nonzero weights are restricted by (1); a nontrivial character of $K$ extends to a nontrivial character of the original space.

## 2. The 13/25 profile

For $(p_0,q_0,L)=(13,25,2)$, both $p,q$ are odd, so the left side of (1) is $6\bmod8$. The right side $46-12w$ then forces $w$ even. Consequently the two copies in the multiset represent a single nonzero direction $t$, with $k_t=2$.

Split the frequency space into two-element cosets of $\langle t\rangle$. Call one a doublet if both of its points are supported. Two distinct cosets contribute at most 4 to the weighted pair count: they contribute to two directions outside $\langle t\rangle$, each with weighted count 2. If one doublet is mixed-sign, pairing it with any other doublet contributes at least 6, so such a doublet would be the only one. This cannot give the required weight $s_t+2o_t=8$. Two opposite-sign pure doublets likewise contribute 8, also impossible. Hence there are eight pure doublets of the same sign. The group $P$ has only 13 members, so all are in $Q$.

Over the 256 characters with $\chi(t)=-1$, the doublets contribute zero to $q$, leaving at most nine singleton terms. By orthogonality on the quotient by $\langle t\rangle$, the sums of $p^2$ and $q^2$ over these characters are $256\cdot13=3328$ and $256\cdot9=2304$, respectively: in either sign group the surviving singleton points project to distinct quotient points. For (1) with $w=2$ and $|q|\le9$, the possibilities for $(p^2,q^2)$, found by the elementary finite check described above, are

$$
             (1,49),\ (1,9),\ (9,1),\ (49,1),\ (169,9).
$$

Let their counts be $A,B,C,D,E$ in that order. The two moments and the count 256 give $C+6D+21E=384$ and $6A+B+E=256$; eliminating $B,C$ gives $5(A+D)+21E=384$. Thus $E\equiv4\bmod5$, in particular $E\ge4$. At least two distinct characters with $\chi(t)=-1$ attain $|p|=13$, meaning each has constant sign on all $P$. Their product is a nontrivial character with $\chi(t)=1$ and also $|p|=13$. But $|p|=13$ is impossible in (1) at $w=0$ with this profile. Contradiction.

## 3. The 16/22 profile

For $(16,22,11)$, equation (1) admits only weights $0,1,3,4,7,8,9,11$. At weight zero its pairs are $(\pm10,0),(0,\pm10)$. In particular, at every nontrivial character annihilating $K$, the integer $q$ is divisible by 5. If $K$ has codimension at least 3, choose a three-dimensional quotient annihilating $K$. The count of $Q$ in each of its eight fibers, by integer character inversion, is $22/8\equiv4\bmod5$, giving at least 32 points of $Q$, impossible. Thus $\dim K\ge7$.

The binary length-eleven code on the multiset has no weight 2. If it has no weight 1 either, the radius-one Hamming bound gives dimension at most 7. Otherwise it has just one weight-one word (two would sum to weight 2); shorten on that coordinate to a length-ten code of minimum distance at least 3 and use the same bound, giving original dimension at most 7. So its dimension is exactly 7 and it has a four-row parity-check matrix with distinct columns, at least ten nonzero. Any ten distinct nonzero vectors in $\mathbb F_2^4$ contain five summing to zero, which would give a forbidden weight 5.

Here is a short proof of that last fact. Take a linear hyperplane containing at least five of the ten vectors, which exists by averaging over the 15 hyperplanes (each nonzero vector belongs to seven). There are at least three outside. In the hyperplane, pick five vectors, necessarily of the form $H\setminus\{0,a,b\}$ with $a,b$ distinct nonzero. Their triple sums include all of $H$ except possibly $a+b$: if the target $u$ is not among the five, translate by $u$ and use that any five nonzero vectors of $\mathbb F_2^3$ contain a zero triple; if $u$ is among the five, the translate has zero and four other points, and the four others can have no zero triple only if they sum to zero. The latter fact follows because any three must then be an independent basis and the fourth cannot be any of their pair sums. The sum of those four others is $a+b+u$. The earlier assertion about five points follows from the same argument: if there is no zero triple, even four points must already be a basis plus their sum, and every remaining nonzero point is a pair sum of basis points. Now the pair differences of three distinct outside points are three distinct nonzero points of $H$. Match one of them to a triple sum from the five inside. This proves the fact.

## 4. The 19/19 profile: an integer-character obstruction

Here the weight list from (1) is $0,2,6,8,10,12,14$; in particular it is even and has no weight 4. The length-fourteen evaluation code has dimension at most 6. If there is no word of weight 2 this follows from the binary Griesmer bound for distance at least 6, since length 14 cannot support dimension 7 at that distance. If there is such a word, shorten on its two positions. The shortened length-twelve code cannot have weight 2, since summing its preimage with the chosen word would give weight 4. It is even with no weight 4, so the Griesmer bound for distance 6 gives dimension at most 4. Shortening on two positions loses at most two dimensions, proving the claim. For completeness, the bound used here is $\sum_{i=0}^{k-1}\lceil d/2^i\rceil\le n$: puncturing the positions of a minimum word of weight $d'\ge d$ gives a code of dimension one less and distance at least $\lceil d'/2\rceil$, since any word and its sum with the removed word have outside weight equal and combined inside weight $d'$. Induction gives the bound.

Choose a three-dimensional quotient annihilating $K$. On every nontrivial character of this quotient $w=0$ in (1), so the two Fourier values of the two fiber-count vectors are restricted to

$$
                    (p,q)\in\{\pm(13,-1),\ \pm(9,1),\
                                     \pm(1,9),\ \pm(1,-13)\}.
$$

At the trivial character the pair is $(19,19)$. For a nonnegative integer fiber-count vector $B$ in this quotient, with total 19 and integer Fourier coefficients $b_k$, put $h_B=\sum_x(B_x\bmod2)x$ in $\mathbb F_2^3$. Then

$$
 b_k=19-2\sum_{x:k\cdot x=1} B_x,
 \qquad b_k(-1)^{k\cdot h_B}\equiv 19\equiv -1\pmod4.
$$

For each $k\ne0$, the displayed pair list implies $|b_k|\in\{1,9,13\}$, all congruent to 1 modulo 4. Therefore $b_k(-1)^{k\cdot h_B}=-|b_k|$. Invert at $h_B$ to obtain

$$
 0\le 8B_{h_B}=19-\sum_{k\ne0}|b_k|.
$$

Apply this separately to the two vectors for $P$ and $Q$; their $h_B$ need not agree. It follows that $\sum_{k\ne0}(|p_k|+|q_k|)\le38$. But each of the seven nontrivial characters contributes at least 10 by the pair list, a contradiction. This finishes the exclusion without a computational search.

### Optional replay

The small weight and signed-value lists come from (1) by testing the stated parity and size ranges, or by checking $p=-2q\pm\sqrt{3q^2+34+6L-12w}$. Run `node check.js` to verify the lists and separately replay the original exhaustive balanced-profile check: there are $8^7=2{,}097{,}152$ candidate pairs of fiber vectors, none with both inverse transforms nonnegative and integral. The replay is not needed for the modulo-four argument.

## Follow-up: partial exclusion at 41 terms

The independently AI-audited [41-term 7/34 profile exclusion](D9-41-7-34-CLOSURE.md) closes that one sign profile (and its swapped-sign counterpart), by separate ordinary/exceptional and defect-rank cases with actual difference constraints. Other 41-term profiles are not excluded by that result; the stated interval $\nu(9)\in\{41,44\}$ is unchanged. The accompanying audits are independent AI checks, not human peer review.
