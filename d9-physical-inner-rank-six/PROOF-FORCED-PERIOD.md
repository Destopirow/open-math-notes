# Proof modules for the inner-rank-six obstruction

The main manuscript governs coverage and scope. Transitional statements of open cases are superseded by subsequent closures. Section labels are retained to match the manuscript.

<a id="periodic-six-certificate"></a>

## A common quotient-and-lift feasibility certificate for the original six named forced-period records

Choose a linear splitting J=(J/<t>)⊕<t>. Write M=J/<t>, with N=L/<t> of dimension five, and V=M/N of order four. A shift in the Q coordinate sets C=Q/<t> to an arbitrary affine basis of N; by an affine normalization one may fix C={0,e1,...,e5}. The Q pair is occupied in full at each point of C and absent elsewhere. Keep a single actual normalization for all six macro rows, not independent translations of physical defect boxes.

For X=A,P and each x∈M use a_X(x)=X(x,0)+X(x,1), and b_X(x)=X(x,0)−X(x,1). The allowed site pairs are exactly (a,b)=(0,0),(1,±1),(2,0). In addition a_P vanishes on C (P and Q are disjoint). The plus and minus Fourier-algebra coordinates of Q are respectively 2C and zero. Macro masses of a_A,a_P are fixed by the six records; physical affine ranks are checked on the actual lifted arrays, not on independent projected supports.

Let U=a_A*(a_P+C), W=b_A*b_P, and
S=a_A*a_A+a_P*a_P+4C*C+8a_P*C,
T=b_A*b_A+b_P*b_P.
All are ordinary integer convolutions on the same M. The original two physical exterior outputs at x are U(x)±W(x), since the projected sum of 2A*P+A*Q is 2U and the signed difference is 2W. Thus write
U=2+3E, W=3Z,
where E and Z integer, E≥0 and |Z|≤E pointwise (no parity restriction between E and Z). Then the two physical defect entries are E±Z, agreeing with the actual permitted exterior coefficients. The macro E masses are exactly the previously frozen four numbers, sum10. In particular every zero macro box makes *both* projected capacity flat and anti coefficient zero. At a tight odd macro box, if its actual parity support already has size 2E_i (macro), the physical excess is its actual t-invariant indicator and W vanishes throughout the box. In a true zero pair box its collapsed A pair is a weight-two monomial, so at the corresponding zero label of Q contributions it forces a_P+C≤1 sitewise; the same reasoning bounds a_P+C on any compatible partner label contributing to a flat box. These are positive integral restrictions, not Fourier absolutes.

The original central outputs at (x,0),(x,1) are (S±T)/2. Require
(S(x)+T(x))/2 = 4+37·1_(x=0)+6Kplus(x),
(S(x)−T(x))/2 = 4+6Kminus(x),
with Kplus,Kminus nonnegative integers. This requires actual integrality and positivity at every point; in particular the central diagonal is not split into two halves. At t specifically, if r_A,r_P count the actual t-pairs, the central equation reduces to r_A+r_P≡2 mod3 and Kminus(0)=(r_A+r_P+4)/3. This follows from Q(t) convolution=12 and P*Q(t)=0. Thus the two phases cannot be chosen only after estimating central quotient capacities.

A pruning implication independent of which six rows is used: at every anti t-character the Q term vanishes and the constant and δ terms yield b_A²+b_P²=1 mod3 in Fourier coordinates on M, while exterior forces b_A b_P=0 mod3. Exactly one of the anti coefficients is nonzero modulo three. If all but one actual A macro fibres are t-periodic, that sole odd fibre's Walsh-zero mask governs *every* P macro fibre simultaneously: apply invertibility of the four-point Walsh transform over F3 in V to eliminate all P coefficients at each inner anti frequency where the odd fibre is nonzero. This handles the all-pair A records directly, but not a priori the mixed records with an unconstrained even fibre. Parity and integer bounds must still be checked in real sites.

These finite constraints are necessary and sufficient for lifting the two stated original convolution equations with their correct nonnegative defects, given the same rank, mass, phase and disjointness requirements: reconstruct X(x,0/1)=(a_X±b_X)/2 from the allowed site pairs, and recover the physical defects as above. They are not equivalently replaced by projected supports or merely mod-three feasibility. The remaining computational/structural gap is selecting the nonzero a and signed b simultaneously on 128 physical quotient labels: no count of solutions or feasible exhaustive strategy is claimed. Already checked local anti-row consequences by record reside in CROSS-PROFILE-ENTRY.

<a id="periodic-zero-pair-capacity"></a>

## Forced-period records: zero-box positive capacity meets the true t-centre

## Shared positive observation
At a flat exterior macro output, U(x)=2 identically. If a positive convolution term a_X*a_Y occurs in that box, the two nonempty source fibres cannot both contain true t-pairs, as those produce coefficient at least 2·2=4 at their sum. Moreover, a collapsed A doubleton at its own zero label forces a_P0+C≤1, so P0 has no true t-pair and is disjoint from C. This uses the quotient as an integer positive convolution and does not rely on values being interchangeable across targets. The actual central t equation is r_A+r_P≡2 mod3.

1. For (2,2,2,7) with E=(0,0,0,10) the three zero anti rows already force P1,P2,P3 t-periodic, so a nonempty one of them meets A7 in a flat row. Consequently A7 cannot contain *any* t-pair. Yet r_P=6 (P0 pair-free) and r_A=3 if A7 is pair-free, violating the central t congruence, or equivalently the earlier central plane lock forced two pairs in A7. Thus this entire surviving record is impossible; no multiply-labelled packing search is needed.
2. For (2,2,4,5), two zero anti rows force P2,P3 t-periodic by their odd/even determinant. Each is nonempty, and each higher A fibre meets one of them in a flat row. Thus both higher A fibres are pair-free, r_A=2. Also P0 is pair-free. The two periodic P fibres already give r_P=4+r(P1), so r(P1)≡2 mod3. In the P=(7,1,4,4) record r(P1)=0, impossible: this entire record is excluded. In P=(4,4,4,4), r(P1)≤2, hence r(P1)=2: P1 is fully periodic, and P0 occupies four distinct orbits. This record remains.
3. For (2,2,3,6) the same two-row determinant and flat capacity make both higher A fibres pair-free. Thus r_A=2; P0 is empty, P2,P3 periodic give four pairs, and P1 has eight points. The central t congruence forces exactly two t-pairs in P1 (r(P1)≤4 and ≡2 mod3). This record remains.
4. For (0,2,2,9), the only nonperiodic A macro fibre can be A9. The two zero rows imply P1,P2 are t-periodic by cancellation of the real nonvanishing anti odd source. Their flat rows then force A9 pair-free. The periodic P1,P2 give four pairs; P0 is pair-free and P3 has six points. Thus r_A=2 and r(P3)=2 by the same congruence. This record remains.
5. The single-flat-row (0,2,5,6) has no analogous two-row cancellation; no extra exclusion here.

These statements remove two of the original six named forced-period records and genuinely constrain three others. The four remaining records are not claimed realizable. Label phase and positivity are preserved throughout.
## Further lock on the surviving (2,2,4,5), P=(4,4,4,4)
Only P0 has anti support, and only the four- and five-point A fibres may have anti support. At each inner anti frequency, the full central/exterior mod-three partition on the four macro characters forces exactly one of the three section anti values to be nonzero: if p0 is nonzero both A values vanish; otherwise precisely one A value is nonzero, because two nonzero values would cancel on some macro character. Both four-sets have at least quarter spectral support, with equality only if they are true planes on four distinct t-orbits. The five-point A set occupies five distinct t-orbits; if those labels are independent, its mod-three zero fraction is 5/16 (exactly one minority sign). If dependent, the only relation up to basis is a four-point affine plane plus a fifth point outside that plane: the projected affine rank is at least 3 and a dependency among five distinct points has even size, hence size four. On the four-point plane, an even lift sign product gives sum 0 with probability 3/4 and ±4 otherwise, independently of the relative fifth sign, so total zero fraction modulo 3 is 1/8. An odd lift sign product gives sum ±2 and total zero fraction 1/2. Therefore A5 has support at least half, and partition forces the two other supports to be exactly quarters, A5 exactly half. In physical terms A4 and P0 are true planes; A5 is a projection plane plus singleton with its four plane points lifted nonplanarly. Their actual complementary Walsh sectors and positive box coverage remain to be matched. This is not a full exclusion of the surviving record.

<a id="periodic-tight-odd-stop"></a>

## Periodic tight-odd capacity: one exclusion and one exact planar residual

At any odd A macro fibre with E_i=6, the periodic gate gives at least twelve true odd sites, and the true K mass is twelve. Thus K is precisely the indicator of its actual t-invariant parity output. The signed difference vanishes in this box. The exterior anti identity there is therefore exactly zero over the real or integer algebra.

* Remaining (2,2,4,5), P=(4,4,4,4), E=(0,0,4,6): only P0 has anti support, since P1,P2,P3 are periodic. In the tight odd macro label of A5 the exact anti row is a5 p0=0. The Walsh coefficients of the actual odd A5 are odd integers and never zero over the reals. Consequently p0=0, contradicting the four distinct singleton t-orbits of P0. This excludes the last forced-period record of this population profile; the unforced rows are untouched.

* (2,2,3,6), P=(0,8,4,4), E=(0,0,6,4): the only P anti contribution is p1, consisting of four singletons (and two cancelling t-pairs in P1). The tight triple box gives a6 p1=0 exactly. In the six-point box, exterior modulo three gives a3 p1=0. A3 occupies three distinct t-orbits, hence its mod-three zero set is exactly a quarter of the anti characters. The four singletons of P1 have support at least a quarter, equality only in the actual-plane case (see ZERO-PAIR-CAPACITY). Their plane direction must be exactly the actual difference plane of A3; the equality-of-slices lift argument is as in PERIODIC-2227-PLANE-LOCK. Therefore a3 p1 is ±3 times an anti signed plane indicator, because convolving the actual triple with the actual parallel plane gives 3 on their summed plane before taking anti, and that plane is transverse to t. Its L1 coefficient norm is 12. The six-point macro box has E mass four, hence in U=2+3E, W=3Z it must have E=|Z| precisely on those four quotient positions, with both zero elsewhere. In physical coordinates the corresponding K has four double defects (K=2) on one true plane, no odd sites. In particular the *true binary* product of A6's six-point projection with C vanishes. Also a6 p1=0 over the reals means its signed A6 occupation sums to zero within every coset of the projected direction plane, after signs are transported by the actual plane lift; every such fibre has even population. This is a joint signed and positive restriction. We do not yet exclude that projected six-set, nor show a lift.

Forced-period survivors now only (0,2,2,9), (0,2,5,6), (2,2,3,6). No unforced branches or overall rank-six claim follows.

<a id="periodic-236-six-annihilator"></a>

## Forced-period (2,2,3,6): exact six-point binary annihilator obstruction

Lemma: with C={0,1,2,4,8,16} in binary coordinates for F2^5, every six-set R with binary convolution R*C=0 is a translate of C. Translate by a point of R to pin 0 (translation preserves zero) and enumerate all binomial(31,5)=169911 distinct sets containing zero. Record each translate of C as a 32-site bit mask. Binary convolution uses XOR of these masks. The following exhaustive, standalone replay checks no other normalized R occurs. Includes signed high bit: JS bitwise XOR and strict comparison to zero operate on the full 32-bit pattern.
```js
const C=[0,1,2,4,8,16], mask=(A)=>A.reduce((m,x)=>m^(1<<x),0);
const shift=Array.from({length:32},(_,u)=>mask(C.map(x=>u^x)));
const expected=new Set(C.map(u=>shift[u]));
let tested=0, found=new Set();
function visit(A,next,prod) {
  if(A.length===6) {
    ++tested;
    if(prod===0){const m=mask(A); if(!expected.has(m))throw Error('extra annihilator');found.add(m);}
    return;
  }
  for(let j=next;j<=32-(6-A.length);++j)visit([...A,j],j+1,prod^shift[j]);
}
visit([0],1,shift[0]);
if(tested!==169911||expected.size!==6||found.size!==6)throw Error('coverage');
```
Then R has affine rank five. Its projection modulo the actual two-plane H has affine rank at least three, hence at least four occupied H-cosets. But the exact real anti constraint forces even occupancy in each, so six points occupy at most three. Contradiction. This excludes the sole forced-period (2,2,3,6) record and leaves only (0,2,2,9) and (0,2,5,6). The replay covers the whole six-set universe after a valid normalization, not merely projected rows prefiltered by expected shape.

<a id="periodic-last-two-stop"></a>

## Inner rank six: final two forced-period records

## (0,2,2,9), E=(2,0,0,8), P=(2,4,4,6)
As previously proved A9 is pair-free, P1/P2 periodic, P0 has two singles, and P3 has exactly two t-pairs and two singles. Thus P0 and P3 anti spectra each have support exactly half the inner characters. They cannot overlap: if both P coefficients are nonzero at an inner character, the four macro evaluations include zero and nonzero P values (sum and difference up to signs); A has only A9 antiperiodic, so its status cannot vary across macro characters. This contradicts exact exclusive partition. Hence their two supports cover all inner characters, and A9 is zero on all of them modulo three. Invert the Walsh transform modulo three; impossible for the nine actual singleton coefficients ±1. The record is excluded.

## (0,2,5,6), E=(2,0,7,1), P=(1,5,0,10)
At the exterior zero label 1, the anti equation is b_A2 b_P3=0 because P2 is empty and the actual A1 pair has direction t (A0 empty; macro subscripts used throughout). A2 is the five-point odd set, invertible over real Walsh. Thus P3 periodic. The same flat row and the positive pair-times-pair cap force A2 pair-free. At label3 the true K mass is two. Its parity is inherited from true A3*Q, so the binary quotient product R*C has support at most one, where R is the singleton-t-orbit projection of A3. This support has even cardinality (C has even mass), hence is empty. The pinned-mask replay in PERIODIC-236-SIX-ANNIHILATOR, using the identical recursion separately with target lengths 2,4,6 instead of 6, gives respectively 0,0,6 solutions. For lengths 2,4 test all 31 and 4495 pinned sets (change the expected set check to count and require zero when n<6). Thus A3 either is fully t-periodic, or has six singleton sites forming a translate of the affine basis C.

At every inner anti frequency P0 is a nonzero signed monomial; P2 and P3 vanish in anti coordinates. If P1 is nonzero modulo three, P has both zero and nonzero full macro evaluations; therefore both A2 and A3 must be nonzero at that inner frequency (otherwise A would have constant zero/nonzero status across macro characters). If P1 vanishes, then P is nonzero on every macro character, hence both A coordinates vanish. If A3 periodic, this would force P1 identically zero mod3, impossible since its odd-size set has a nonzero anti polynomial with coefficients ±1. Hence A3 is pair-free and a translate of C in the quotient. Now r_A=1 and r_P=5+r(P1), so the central t congruence forces r(P1)=2 (range 0..2). Its anti polynomial is a single monomial and never zero. Thus A3 would have to be nonzero at every inner anti frequency. But the six affinely independent singleton labels of A3 have freely specifiable five relative signs, irrespective of the physical lifts. In particular three signs can be positive and three negative, giving zero even over the integers. Contradiction.

Together with the preceding four forced-period exclusions, this closes all original six named forced-period records at author level. Rows not forcing a period by a doubleton of defect ≤1 remain separate; this is not all actual rank six or all D9.

<a id="periodic-seventh-stop"></a>

## Repair of the seventh forced-period record

At label3, the physical K mass is four and its parity is inherited from true A3*Q. In the t-quotient the binary product R*C has support at most 2, where R is the singleton-t-orbit projection of A3. This support has cardinality divisible by four: R has even size, C has size six, so total representations divisible by four, and sum of coincident pairs is twice the common directional count. Thus R*C=0. The pinned-mask replay in PERIODIC-236-SIX-ANNIHILATOR and its 2/4-point variants from PERIODIC-LAST-TWO-STOP show that R is either empty or a translate of the affine basis C of size six.

Let a=b_A2 (five-point odd source), b=b_A3 (six-point source), p=b_P2 (a signed monomial), u=b_P3. The actual exterior anti rows at labels0 and1 are W0=ap+bu and W1=au+bp (the binary A1 is a t-pair, and A0 is empty). At label0 the projected E mass is one, so W0=3Z has at most one nonzero coefficient, and that coefficient is ±3. It cannot be zero: its mod-two augmentation is odd (a and p odd, b even). If R were empty then b=0 and W0=ap would have coefficients bounded by 1, contradiction. Hence R is six distinct singleton orbits, forming a translate of the affine basis.

Modulo 3 the same rows vanish. At every inner anti character p is nonzero. If u=0 then both a,b vanish; if u≠0 the first row implies a,b either both zero or both nonzero. Thus their mod-three Walsh support is exactly the same. But b, supported on six affinely independent labels with arbitrary true signs, has zero fraction (1+20+1)/64=11/32: the relative signs vary freely and the sum vanishes modulo 3 exactly for 0,3,6 positive signs. The signed a of a binary five-set can have 1,3,5 nonzero anti labels. For 1 and 3 the zero fractions are 0 and 1/4. For 5 independent labels the zero fraction is 5/16 (one minority sign). If dependent, the only relation among five distinct points of rank at least three has size four, giving a projected plane plus outside singleton. On the plane, an even lift sign product has signed sum 0 with probability 3/4 and ±4 otherwise; an odd lift sign product has signed sum ±2 throughout. The independently varying fifth relative sign yields zero fractions 1/8 and 1/2, respectively. Neither is 11/32. Contradiction.

This closes the recovered seventh record. Thus after correcting the original filter there are seven, not six, forced-period survivors to audit, and every one now has an author exclusion. The unforced branch is unchanged.