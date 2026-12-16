# Exactly three same-walk spectral factors recover anonymous Pauli EB counts

Developed with AI assistance, with a separate independent AI proof check; not human peer reviewed.

An entanglement-breaking (EB) quantum channel destroys entanglement with any ancillary system. Consider a finite directed multigraph carrying unital qubit channels \(\Phi_e\) that are diagonal in a common Pauli basis. Count based closed edge walks with their multiplicities, retaining distinct parallel edges. At length \(n\) the target is the number of walks whose product channel is EB, or its fraction of the total when there is at least one such walk.

The observation with \(m\) factors is the complete formal series
\[
 Z_m(s_1,\ldots,s_m,t)=\sum_{n\ge1}t^{n-1}
   \sum_{|w|=n,\ {\rm closed}}\prod_{a=1}^m\det(I-s_a\Phi_w)^{-1}.
\]
All factors inside the product concern the **same** walk. There is no information linking a detected spectral tuple to a particular labelled walk. A factor is a variable of this formal statistic, not a physical copy, channel use, or sample.

**Theorem.** Three such factors suffice to determine the EB counts at every length for every model in this class. Two do not suffice, even for two labellings of the same graph by rational invertible Pauli channels strictly inside the CPTP tetrahedron. The lower bound also applies to fewer than two factors, by setting an extra spatial variable to zero.

### Sufficiency

In the unital Pauli representation the fixed identity eigenvalue contributes a known factor \((1-s_a)^{-1}\) per replica. Remove these factors and let \(z(w)=(z_1(w),z_2(w),z_3(w))\) be the Bloch diagonal of the product. Closure under diagonality here uses the **common** Pauli basis, not independent input/output rotations for individual channels. By [Ruskai, arXiv:quant-ph/0302032v3, Theorems 4 and 8](https://arxiv.org/pdf/quant-ph/0302032v3), the physical EB condition is \(\sum_i|z_i(w)|\le1\), including equality and negative eigenvalues.

The classical Cauchy identity on the three replica variables gives all the Schur sums, and hence all symmetric polynomial sums at each length \(n\), because no partition in three eigenvalue variables has more than three parts. This identifies the finite multiset of unordered Bloch triples with multiplicities. For example the vector \(a(w)=(e_1(z(w)),e_2(z(w)),e_3(z(w)))\) determines the unordered triple. For the union of any two finite sets of possible such vectors, polynomial interpolation in those vectors separates their atoms and thus distinguishes multiplicities. The actual EB count and total number of walks therefore follow. For nonnegative Bloch diagonals, it is enough to recover the multiset of \(e_1(z(w))\): with \(N\) walks, its first \(N\) power sums give it by Newton identities. This does not bound the number of required coefficients independently of the number of walks, or identify individual labels.

### Exact same-graph two-factor collision

Use ordered pairs
\[
 x=(100,120,140)/390,\qquad y=(110,132,154)/390=(11/10)x.
\]
Each choice \(z_i=x_i\) or \(y_i\) is a physical unital Pauli channel. Explicitly the Pauli-conjugation weights are \((1+z_1+z_2+z_3)/4\) and \((1+z_i-z_j-z_k)/4\) for \(i=1,2,3\), where \(j,k\) are the two other indices. All four are strictly positive: the three possibly smaller numerators are bounded below by \(1+100/390-2(154/390)>0\). The matrices have all Bloch entries on their diagonal nonzero, hence are invertible as linear maps; their inverses are not required to be CPTP.

For every choice \(z\) and permutation \(\pi\) of \(\{1,2,3\}\), create a state with \(b=390^3\prod_{i=1}^3z_i^{3-\pi(i)}\) parallel self-loops carrying that channel. The exponent sum is three, so \(b\) is an actual positive integer. Let \(\sigma(z)\) be \((-1)\) to the number of \(y\) choices. Put the state in the positive or negative model according to \(\sigma(z)\operatorname{sgn}(\pi)\). Switching the \(x/y\) choice in the unique row with exponent zero preserves \(b\) and reverses the sign. Thus these are two labellings of exactly the same multigraph after matching the loop lists. In either model a state contributes \(b^n\) genuine based length-\(n\) walks with Bloch triple \(z^n\), with coordinatewise power.

For a Schur shape \(\lambda\) write \(k_j=\lambda_j+3-j\). The difference of its summed values is
\[
 390^{3n}\det\!\left[x_i^{nk_j}(1-(11/10)^{nk_j})\right]_{i,j}.
\]
Indeed the permutation sign sums expand the Vandermonde at \(z^n\), the Schur bialternant multiplies it to the alternant with exponents \(k_j\), and multilinearity in rows sums the two possible values at each coordinate. For shapes of at most two parts \(k_3=0\), so the difference vanishes for **every** length. Cauchy proves full two-factor equality, with no truncation.

At length one only the all-\(y\) choice fails EB: its sum is \(396/390>1\); the nearest other sum is at most \(386/390<1\). Its signed difference of multiplicities (positive minus negative) is \((-1)^3\,390^3\det[y_i^{3-j}]=(132-110)(154-132)(154-110)=21{,}296\). Thus the EB counts differ by this magnitude while total counts agree. In fact the two totals are both \(48{,}117{,}888\), and the EB counts are \(41{,}207{,}336\) and \(41{,}228{,}632\), respectively. These are multiplicities of actual edges and their length-one walks, not experimental sampling counts. If strong connectivity is desired, add an identical directed cycle of completely depolarizing connector channels on the matched states. Any closed walk using a connector then has the same depolarizing product, by unitality and trace preservation, and is EB on both sides. These connectors are singular; the all-invertible witness above has separate loop components.

### Scope and provenance

The physical EB criterion and the CPTP tetrahedron are classical (Ruskai, loc. cit., Eq. (5) and Theorems 4 and 8). The Cauchy identity is classical and the integer loop zero-column construction is the earlier general same-walk Schur-threshold method. The additional step here is placing exactly one sign choice on the other side of the actual Pauli EB boundary while keeping all edge maps strictly CPTP, giving an EB-specific lower bound within that physical class. [Helsen–Battistel–Terhal, *Spectral Quantum Tomography*, §II, Eqs. (12)–(13)](https://arxiv.org/abs/1904.00177) and [Gu–Zhuang–Chai–Liu, *Benchmarking universal quantum gates via channel spectrum*](https://doi.org/10.1038/s41467-023-41598-8) concern spectra of gates under different acquisition protocols. The present result is for the defined anonymous exact history statistic, not a proposed experimental copy count, noise estimate, assertion about raw signal amplitudes, or lower bound for path-resolved tomography. It does not address filtered EB indices.

[Companion result on adjacent direct EB indices](UNITAL-ISOSPECTRAL-ADJACENT-EB-INDICES.md). Run `node audit-spectral-tensor-pauli-eb.js` (no packages) for exact finite checks of both statements.
