# The Davenport constant of C₆⁴ is 21

**Claim (computer-assisted).** Every sequence of 21 elements of the group $(\mathbb Z/6\mathbb Z)^4$ has a nonempty zero-sum subsequence. The four standard basis vectors, each repeated five times, give a zero-sumfree sequence of length 20. Thus $D(C_6^4)=21$.

The finite checks below use exact integers only; no SAT output, floating-point tests, statistical conjectures or unverified theorem claims are inputs. This treats one rank and exponent, not all homocyclic groups.

**Context.** See [Girard, §1](https://arxiv.org/pdf/1709.08033) and [Gao–Geroldinger–Wang–Zeng v5, §1](https://arxiv.org/pdf/2611.24775v5) for the historical question and the latter's disproof of the general equality in high rank. Their fixed-rank asymptotic theorem has no explicit cutoff usable here. We were motivated by the Boolean incidence separator approach of [Pop–Rad–Ţurcaş v1, §§1–3](https://arxiv.org/pdf/2611.20197v1) and the top group-algebra functional in [Geroldinger–Yang, Theorem 3.5](https://arxiv.org/pdf/2608.19090). We give the ingredients used here directly. The binary covering-radius necessity in §1 is a special case of [Chao Liu, Theorem 3.1](https://arxiv.org/pdf/2610.38447v1#page=6) and is reproduced here for completeness; novelty is not claimed for that input. An earlier general threshold construction is not used.

## 1. An odd-support dichotomy

By CRT, write each occurrence as $(q,v)$ in $E\oplus V$, where $E=\mathbb F_2^4$ and $V=\mathbb F_3^4$. If a zero-sumfree sequence of length 21 exists, append the negative of its sum. The resulting sequence $U$ has length 22, total zero and no nonempty proper zero sum: a proper zero sum containing the new term would have a nonempty zero-sum complement. In particular every one-term deletion is zero-sumfree.

Fix such a deletion. Let $K\subseteq\mathbb F_2^{21}$ be the kernel of the matrix with columns $q_i$. With binary coordinates viewed as 0 or 1 in $\mathbb F_3$, the polynomial
\[
 P(x)=\prod_{j=1}^4\left(1-\left(\sum_i v_{ij}x_i\right)^2\right)
\]
is the indicator of a ternary zero sum. On $K$ it is the delta function at zero. The characters $\chi_b(x)=(-1)^{b\cdot x}$ on $K$ are indexed by cosets modulo $K^\perp$, the binary row space; they form a basis over $\mathbb F_3$ by ordinary character orthogonality, since $|K|$ is a power of two. Every character has nonzero coefficient $1/|K|$ in the delta function. But $x_i=(1-\chi_{\{i\}})/2$ and $\deg P\le8$, so every coset must have a representative of weight at most 8.

Let $H$ be the subset of the 16 binary directions appearing an odd number of times, **including zero if appropriate**. Its size $m$ is odd. Cancel all other occurrences in equal-direction pairs, meaning that we can sign the two positions of each pair oppositely. If any signs on the remaining $m$ positions make
\[
 \max_{u\in E}\sum_{q\in H}\epsilon_q(-1)^{u\cdot q}\le3 ,
\]
then the extended sign word on 21 positions, written as $(-1)^{b_i}$, has distance at least $(21-3)/2=9$ from every row-space word. This is impossible.

**Finite check A.** For each odd subset $H\subset E$ test every sign word until the preceding inequality holds. Equivalently, require distance at least $(m-3)/2$ on the $m$ coordinates. The failure list consists of 120 sets of size 7 and 420 of size 11. In each case $q_*=\bigoplus_{q\in H}q$ is outside $H$, and the check verifies the following descriptions of $H\cup\{q_*\}$:
* size 8: an affine hyperplane not containing 0;
* size 12: the complement of a two-dimensional linear subspace.

The deleted occurrence had binary label $q_*$ since $U$ sums to zero. This proves that its direction has odd multiplicity in $U$. As the argument works for **every** deletion, all directions actually used in $U$ occur an odd number of times. Hence the binary support of $U$ is exactly one of the two sets just described. Check A is the function `exceptional()` in `check.py`.

## 2. The top form

Use the truncated algebra
\[
 A=\mathbb F_3[X_1,X_2,X_3,X_4]/(X_1^3,X_2^3,X_3^3,X_4^3),
 \qquad L_v=\sum_{j=1}^4 v_jX_j .
\]
Let $\Phi(v_1,\ldots,v_8)$ be the coefficient of $X_1^2X_2^2X_3^2X_4^2$ in $\prod_i L_{v_i}$. This is symmetric multilinear. In a zero-sumfree list of eight ternary vectors, $\Phi=1$: the zero indicator from §1, on eight variables, represents $\prod_i(1-x_i)$. The coefficient of the product of all eight variables in its multilinear reduction is 1. It can only come from the degree-eight part before reduction. In expanding the four squares the factor multiplying $\Phi$ is $(2!)^4=1$ in $\mathbb F_3$.

A product of more than $2s$ linear forms drawn from a subspace of dimension $s$ vanishes in $A$; use a basis change, since cubes of linear forms vanish. Also $\Phi$ is invariant under simultaneous invertible linear changes of the vectors. Indeed the action on the one-dimensional degree-eight part fixes the top monomial: coordinate transpositions, nonzero scalings and adding a multiple of one coordinate to another all fix it. These operations generate the general linear group.

## 3. Excluding the eight-direction case

Write each of the eight binary class sizes as $2t_i+1$. Thus $\sum_i t_i=7$. In each class choose $t_i$ disjoint pairs and leave one representative. The seven pairs have zero binary label; denote their ternary sums by $h_1,\ldots,h_7$. Label the affine cube of eight representatives by $\mathbb F_2^3$, and let their ternary labels be $v_s$.

Each affine plane of four points in this cube sums to zero in $E$. Its ternary sum, together with the seven pair sums, forms a zero-sumfree list of eight vectors in $V$, since the eight blocks are disjoint and omit four occurrences of $U$. Thus the functional $\lambda(w)=\Phi(h_1,\ldots,h_7,w)$ sums to 1 on the representatives in every affine plane. Opposite planes have equal sums, so every nonconstant binary Fourier coefficient of the eight values $\lambda(v_s)$ vanishes. They are constant, with value 1 since $4=1$ in $\mathbb F_3$.

**Polarization.** Let $S$ be any choice of $t_i$ individual occurrences from each class, viewed as a list of seven ternary labels. Then
\[
                \Phi(S,v)=2^{-7}
\]
for every occurrence $v$ outside $S$. To justify replacing pair sums one by one, designate the class containing the final argument. In any other class, fixing all arguments but one pair gives $F(u)+F(v)=c$ for every two distinct available occurrences. At least three are available, hence all individually give $c/2$. In the designated class, while a pair remains, fix the other arguments and vary that pair and the last argument. For three distinct available occurrences $u,v,w$ we have $B(u,w)+B(v,w)=c$ for a symmetric bilinear form $B$, and the same equation under all permutations. Consequently each of the three off-diagonal values is $c/2$. The same argument may be repeated after any replacement, since a single uses one fewer occurrence than a pair. This proves the assertion, with distinctness always referring to indices.

Write $T=U\setminus S$ as an indexed list. Every permitted seven-term choice spans $V$, by the nonzero value and the $2s$ bound. In particular $T$ spans, since it contains another permitted choice. In each class $i$ there is at least one member of $T$ whose removal leaves $T$ spanning. Otherwise all $t_i+1$ members of that class in $T$ are indispensable; deleting them all leaves rank $4-(t_i+1)$. Indeed, modulo the span of the others, they are linearly independent. But among the remaining classes of $T$ we can choose $7-t_i$ labels as part of another permitted choice. Their product cannot vanish, whereas $7-t_i>2(3-t_i)$. This is impossible.

Exchange any one occurrence in $S$ with a dispensable member of the same class in $T$. The old and new functionals $\Phi(S,\cdot)$ agree on the common residual spanning list, by polarization. The old functional must therefore also take the same nonzero value on the occurrence exchanged out of $S$. Doing this separately for every selected occurrence makes it constant and nonzero on all 22 labels. This contradicts their zero total because $22\ne0$ in $\mathbb F_3$.

## 4. Reduction of the twelve-direction case to four tensors

Choose binary coordinates so that the omitted subspace consists of the integers 0,1,2,3 (binary expansion). Thus the twelve singleton directions are $4,\ldots,15$. Pair within each class as before, leaving one representative. Now there are five pairs of ternary sums $h_1,\ldots,h_5$ and twelve representatives $v_0,\ldots,v_{11}$, of respective binary labels $4+i$. Define
\[
                 T(x,y,z)=\Phi(h_1,\ldots,h_5,x,y,z).
\]
Let $K$ now be the binary kernel on the twelve singleton directions, of dimension eight. On its binary cube of positions consider the signed sum of ternary zero indicators
\[
 F(x)=\sum_{J\subseteq [5]}(-1)^{|J|}
  {\bf1}\left\{\sum_i x_i v_i+\sum_{j\in J} h_j=0\right\}
       \quad \text{over }\mathbb F_3.
\]
On $K$ this is $\delta_0-\delta_{\mathbf1}$ by minimality of $U$. Use the polynomial of §1 on the twelve singleton bits and the five pair bits, with their ternary labels. The signed summation annihilates every multilinear monomial missing any pair bit and contributes a factor $-1$ on those using them all. The result has degree at most three, and its squarefree cubic coefficient on any triple $i,j,k$ is $-T(v_i,v_j,v_k)$ by the same top expansion as in §2.

The binary row space on these twelve directions has minimum nonzero weight six: nonzero forms have weight eight on all of $E$, and remove zero or two ones on the omitted plane. Thus a weight-three character has no representative of smaller weight. Its Fourier coefficient in $F|_K$ is $2/256$. Each weight-three representative in that coset contributes $T/8$ by the bit-to-character substitution. Since $2/256=1/8$ in $\mathbb F_3$, we obtain the necessary equations
\[
                  \sum_{\{i,j,k\}\in C} T(v_i,v_j,v_k)=1 \tag{*}
\]
for each class $C$ of triples modulo the binary row space. There are 116 classes (28 singletons, 72 pairs and 16 triples of triples). They are generated directly from the 220 index triples.

For clarity, number coordinates of a tensor from 1. The tensor is nonzero by (*). It reduces, after a linear map of the ternary vector space onto a possibly smaller space, to one of the following symmetric trilinear forms. Entries on basis vectors are 1 precisely for the indicated index multisets and zero otherwise:
* **Mode 2**, dimension 2: $112$;
* **Mode 3**, dimension 3: $123$;
* **Mode 4**, dimension 4: $124,134,234$;
* **Mode 5**, dimension 4: $123,124,134,234$.

Indeed the five pair sums must span at least three dimensions by §2. If they span three, put them in the first three coordinates. Their degree-five product then consists of terms with exponents a permutation of $(2,2,1)$ in those coordinates. The three remaining factors have to supply two fourth coordinates and one fixed nonzero linear functional on the first three coordinates, giving mode 2. If the pair sums span four dimensions, choose four as a basis and let the fifth be $g$. The remaining tensor consists of the distinct-coordinate triples, each weighted by the entry of $g$ at its omitted coordinate. By sign changes normalize the nonzero coefficients to 1: for support $s$ choose a sign $\eta$ and nonzero coordinate signs $\varepsilon_i$ with $\eta\prod_i\varepsilon_i=1$, so the five vectors become
\[
 \varepsilon_1 e_1,\ldots,\varepsilon_4 e_4,\quad
                         \eta(e_1+\cdots+e_s).
\]
To see solvability, first express $g$ in the chosen basis and send the basis vectors to signed unit vectors. On its support set $\varepsilon_i=\eta/g_i$. For $s<4$ one may choose a remaining sign freely to enforce the product. For $s=4$ take $\eta=\prod_i g_i$. For $s=1,2$ the resulting form is mode 3 on three independent linear coordinates (for $s=2$ use the sum of the first two coordinates and the last two). For $s=3,4$ it is respectively mode 4 or 5. Only mode 4 will require lifting back to the actual five pairs.

## 5. Exhaustive finite check B: the tensor equations

The accompanying `tensors.cpp` enumerates all solutions of (*) up to the following reductions. Split the ordered labels into three groups $A_i,B_i,C_i$ of four for $i\in\mathbb F_2^2$, in the order 4–7, 8–11 and 12–15. Directly from the row space (or by the three-element XOR test below), the four triples within each group are singleton classes, as is every $A_i,B_j,C_{i+j}$. For the within-group assertion no row of weight six can contain three directions in the same group: its defining functional is nonzero on the omitted plane and splits each coset into two halves. For a transversal triple with XOR zero no functional can take value 1 on all three terms. Two distinct equivalent triples would have to be disjoint and their union a weight-six row, so these tests suffice.

Order $A$ nondecreasingly by the ternary integer code and take $B_0$ a minimum in its group. These choices are simultaneous: the binary transformations fixing the omitted plane setwise include a common linear automorphism of the two low bits plus independent translations in the first two groups, with their sum as translation in the third. All permutations of four points are affine over $\mathbb F_2^2$. Additionally minimize sorted $A$ under the tensor automorphisms enumerated in modes 3–5. The code chooses images of the coordinate vectors with zero repeated contractions and correct distinct contractions, so the trilinear form is preserved. These forms have zero radical, as is also immediate from their entries: in mode 4 the first three coordinates have all pairwise sums zero in any radical vector and its last entry vanishes; in mode 5 all pairwise sums vanish, and mode 3 is direct. Thus such maps are invertible. Mode 2 does not use this reduction.

In each group first require all four internal triple values to be 1. No vector can be zero. For each allowed $A,B$, the possible $C_u$ are restricted to the intersection of the four masks $T(A_i,B_{i+u},C_u)=1$. Choose $C_0,\ldots,C_3$ in order, checking every remaining equation (*) as soon as all its vectors are known. This is an exhaustive enumeration; no pruning by a heuristic is used.

| Mode | A lists | B lists | Surviving ordered lists |
|---|---:|---:|---:|
| 2 | 9 | 33 | 0 |
| 3 | 27 | 1,986 | 0 |
| 4 | 753 | 148,449 | 25 |
| 5 | 323 | 146,991 | 0 |

The 25 outputs need not be pairwise inequivalent. For each, `check.py` enumerates the normalized five pair sums for $s=3$ from §4 and applies every mode-4 tensor automorphism (48 maps). This gives 16 distinct sorted multisets. Applying these maps is necessary because we normalized $A$ by such a map. Requiring the sum of the five pair sums and all twelve representatives to vanish leaves 11 compatible combinations across the 25 outputs.

Finally take the first pair in each compatible sorted list, of ternary sum $g$. Compute the entire set of subsums of the twelve representatives and the other four whole pairs by starting with the zero set of subsums $\{0\}$ and replacing the set $S$ by $S\cup(S+w)$ for each block $w$. If that first pair has common binary direction $h$ and ternary parts $u,g-u$, neither $(h,-u)$ nor $(h,u-g)$ may be in the subsum set: adding one of the two occurrences would give a nonempty zero sum omitting the other. The replay tests every $h=4,\ldots,15$ and every one of the 81 values of $u$. There are no possible splits in any compatible combination. This excludes the final case, proving the claim.

## Replay

Use a C++17 compiler with unsigned 128-bit integers (only 81 mask bits needed), and Python 3.10+ with assertions enabled. No other packages or inputs are used. From the directory containing the two files:

```sh
g++ -O3 -std=c++17 tensors.cpp -o tensors
./tensors | python3 check.py
```

For a transparent split replay, save the first program's printed lists and pass the entire text to the second program on standard input. The printed totals are audit aids, not premises replacing the enumeration. Binary index sets use bits from least significant upward, and coordinate $i$ of a ternary vector has positional weight $3^{i-1}$.
