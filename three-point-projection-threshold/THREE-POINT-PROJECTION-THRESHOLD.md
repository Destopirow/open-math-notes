# Exactly 2k sorted projections for three-point multisets

Independently reviewed. The new general-dimensional upper bound is paired with the lower bound of Lester–Sørensen, who also had the values in dimensions at most four.

## Exact statement and source
For every k>=2, generic lists of 2k directions in R^k separate **all** multisets of three points, including repeated points. Combined with Lester–Sørensen's universal lower bound this proves m_k(3)=2k. Source Christopher Gorham Lester and Raymond Hau Sørensen, *How many sorted projections determine any n points in R^k?*, arXiv:2611.06470v4 (24 November 2026, current checked 15 December), https://arxiv.org/html/2611.06470v4#S7. Their Theorem 1.2 rules out 2k-1 directions for every list; their remark following that theorem and §7 report k<=4 as known and ask for all k. Their Lemma 2.7 and Theorem 1.4 use matching permutations and generic rank witnesses, credited here. This is not an assertion that every list in general position works; the paper provides contrary examples. The targeted updated-paper/title/query checks did not locate an independent proof of the exact all-k result; not an exhaustive priority claim.

The argument in fact gives an exact generic centered nullity law. For a fixed list of labels pi_j∈S3, j=1,…,2k, let E,O be the total counts of even and odd permutations, and e,o be the largest count of a single even or odd permutation (zero when its class is absent). Then
  generic dim K_pi = max(0, 2e−E, 2o−O).
If positive, choose any permutation sigma attaining the maximum via its own parity majority: generically every solution has X=sigma Y in the centered representation. This is stronger than simply producing one good input for a fixed list of permutations.

## Proof
Let W={(u1,u2,u3)∈R³:u1+u2+u3=0}, the real standard representation of S3. Generic lists span R^k, so equality of projections gives equality of barycenters (sum the three projected values on all directions). After subtracting the common barycenter, a labelled triple is a linear map X:R^k→W that takes d to its three centered projected coordinates in label order. Likewise Y. The two multisets have the same projections exactly when there exists a choice pi_j with X d_j=pi_j Y d_j for each j (permutation convention immaterial; use the same action throughout). Even when several projected numbers coincide or when original vertices coincide, some matching permutation exists, and all permutations were included. Define K_pi(D) by these homogeneous equations on a real vector space of dimension 4k. Replacing all directions by an invertible transform is not required.

Distinct permutations of the same parity have relative permutation a 3-cycle, with no fixed vector on W; opposite parity have relative permutation a transposition, fixed dimension one. Identical labels have relative fixed dimension two. Thus:
- Put a pair of same-parity **different** labels on the same coordinate axis of R^k. Their joint two constraints force both X and Y to vanish on that axis.
- A pair of opposite parity on one axis leaves dimension one in K on that axis.
- A pair of identical labels leaves dimension two there.
Specializing directions to coincident axes is allowed for a rank witness; the final assertion is about the generic open set.

For any fixed sigma, restrict beforehand to Z_sigma={X=sigma Y}, of dimension 2k. With sigma even of count c, among the equations: those of sigma lose no dimension, each other even imposes at most two independent scalar constraints, each odd imposes at most one. So dim(K_pi(D) intersect Z_sigma)>=2k−2(E−c)−O=2c−E for every D. Analogously for odd sigma. This proves the stated universal lower bound on any kernel dimension. It is critical: a witness whose kernel merely happens to be contained in some Z_sigma would not itself imply generic containment.

For each parity class, pair as many different labels as possible. For a class of size b and largest label count a, the maximum number of disjoint unequal pairs is min(floor(b/2),b−a). If a>b/2, pair every non-majority entry with a majority entry; the excess is 2a−b. Otherwise arrange labels consecutively in groups, drop one arbitrary entry if b is odd (remaining counts <=floor(b/2)), and pair position i with position i+b'/2 in the remaining list of even length b'. No identical pair results since a consecutive label group has length at most b'/2. Thus the two unpaired counts are u=max(E mod 2,2e−E) and v=max(O mod 2,2o−O), each class homogeneous when nonempty. The parity counts E,O have the same parity.

Case L=max(0,2e−E,2o−O)>0. Here max(u,v)=L and choose a parity-majority permutation sigma from a class with residual L. Assign each already paired distinct-parity-class-internal pair its own separate axis. Pair the remaining labels across parity on min(u,v) additional axes, then pair the surplus identical majority labels on |u−v|/2 axes. All k axes have exactly two constraints. By the earlier dimension counts the specialized total kernel dimension is min(u,v)+|u−v|=L. (If the smaller residual is zero, there are only same-label axes in this residue.) Generic rank is maximal and witnessed here since no D can have nullity below L. For every generic D the L-dimensional K has intersection with Z_sigma of dimension at least L by the universal bound, so it is fully contained in that Z_sigma.

Case L=0 and both parity counts even. All directions can be completely paired within parity with distinct labels. The separate-axis witness has zero kernel, so generic rank is full.

Case L=0 and both odd. Each parity class must contain all its three permutations, as two counts cannot both be <=floor(b/2) while summing to an odd b. Remove one of each of the six labels. The remaining counts in each class are at most (b−3)/2, so the remaining even-sized lists can be completely paired into distinct same-parity pairs. Put those pairs on k−3 axes. On the remaining 3-space, assign the six removed labels and directions in the following order (permutation expressed as pullback of coordinates):
  (0,1,2): (1,0,0)
  (1,2,0): (0,1,0)
  (2,0,1): (0,0,1)
  (1,0,2): (1,1,1)
  (2,1,0): (1,2,3)
  (0,2,1): (2,3,5).
Using coordinates (u,v) for (u,v,−u−v) on W, unknowns ordered as coefficients of X_u, X_v, Y_u, Y_v, the 12x12 matrix has determinant 189 (integer Bareiss replay). Thus full rank is possible and generic. This case needs k>=3, automatically since it has at least six rows of directions.

There are finitely many 6^(2k) label lists; generic means outside the zero set of the product of one nonzero rank witness minor for each (and a nonzero spanning minor), so a single generic list works for every pair of triples. The same matchings proof yields the stated stronger generic nullity law. It does not assume adversarial points are generic or distinct. For k=1, a single nonzero direction determines the multiset, hence the k>=2 restriction matters.

## Check and limitation
The checker check-three-projection-rank.js reproduces the exact exceptional determinant, explicitly constructs the separate-axis witness from every unordered count profile up to k=7, and calculates full centered rank via exact integer-preserving elimination. This is an author regression and does not prove the universal matching argument or verify all actual projection lists. The parity argument uses the special two-dimensional standard representation of S3: multiple nontrivial fixed-space dimensions inside an even class appear already for S4, so simply pairing different same-parity labels is not valid for n>=4.
