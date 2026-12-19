# Proof modules for the inner-rank-six obstruction

The main manuscript governs coverage and scope. Transitional statements of open cases are superseded by subsequent closures. Section labels are retained to match the manuscript.

<a id="unforced-odd-uniform-gate"></a>

## Inner rank six: uniform odd-fibre defect gate

For any odd physical A fibre R, its binary indicator has square δ. The physical odd support O of R*Q is therefore nonempty and Q=R*O in the binary group algebra. Its size is divisible by 4, since the total R*Q representation mass is 12|R|, and the sum of coincident unordered pairs is twice an integer by pairing equal nonzero differences. If the fibre has E_i≤3, then |O|≤2E_i≤6, so |O|=4. Let S be the actual difference span of O (dimension 2 or 3) and translate O inside S. In every S-coset the inverse product R*O is now local. Its binary support in that coset has cardinality divisible by four: total representations there are 4 times the size of the corresponding R fibre, and the coincident unordered pair count is again even. As Q has mass 12, it would occupy at most three S-cosets. But Q has actual affine rank six and dim S≤3, so at least four occupied S-cosets are necessary. Contradiction. Thus every odd fibre, regardless of its size, requires E_i≥4.

Applying this one inequality to the unchanged necessary array replay, removing the seven separately handled forced-period rows and the (2,3,4,4) population profile, yields seven unforced records in four populations:
- (0,2,4,7): P=(6,0,2,8), E=(0,2,0,8). The other row fails at its seven-point box.
- (0,2,5,6): P/E=(2,4,4,6)/(0,2,4,4) or (4,2,0,10)/(0,2,6,2).
- (0,3,4,6): P/E=(1,4,7,4)/(0,5,0,5) or (4,1,1,10)/(1,4,4,1). The first has a separate author exclusion in UNFORCED-0346-ZERO-STOP, leaving only the second.
- (2,2,4,5): P/E=(4,1,4,7)/(3,2,1,4) or (4,1,7,4)/(2,3,1,4).
Thus six concrete remaining records after that separate zero-box step. The (0,2,4,7) survivor gives two exact flat equations A2*P2+A3*P3=1 and A2*Q+2(A1*P3+A2*P0)=2 in the true L, with disjoint physical capacities; it does not have a cheap triple to reuse. The remaining rows are necessary only, not verified realizations or exclusions.

<a id="unforced-0346-zero-stop"></a>

## Inner rank six, unforced records: (0,3,4,6) with two zero boxes

A=(0,3,4,6), E=(0,5,0,5), P=(1,4,7,4). The actual zero quad at label2 forces Q's (2,2,2,3,3) shape, and A2 direction planarity D with e along all three Q doubletons (ZERO-QUAD-COUPLING and PLANAR-FORCED). In e-anti coordinates a0=a2=0; a1 is a signed monomial because the triple contains an e-pair (direction e is within its H); a3 has even mass six. The actual flat outer equations at labels0 and2 give a1p1+a3p3=0 and a1p3+a3p1=0 over the integers. At each real anti Walsh character, determinant a1²−a3² is nonzero (odd versus even), so p1=p3=0, i.e. genuine e-periodicity of both binary P partners. But in the actual flat label2 the positive 2A1*P3 term alone reaches at least four, since the nonempty P3 and A1 both contain a real e-pair. This contradicts capacity two. No location independence or modular cancellation is used.

The other (0,3,4,6) row has E=(1,4,4,1), P=(4,1,1,10), giving no zero box and allowing up to eight odd points in its quad. It needs a different argument. For the two (0,3,5,5) rows, next promising common target is the five-point box of budget two, forcing a four-point parity product because Q has twelve points and the source is odd. Joint geometry with the cheap triple is not established yet. 
## Remaining row E=(1,4,4,1): actual six-set annihilator branch
The A3 six-set has defect one, hence zero odd support (the weight is at most two and divisible by four). Thus A3*Q=0 in the binary algebra. Let S be its physical affine carrier direction with rank r=3,4,5. The product vanishes separately on each S-coset. For r=5, A3 is an affine basis and the pinned annihilator replay at 2,4,6 proves every occupied Q fibre must have at least six sites and at size six must be a translate of A3 (odd annihilators are units and cannot annihilate it). The rank of Q needs at least two occupied S-cosets, so both fibres are exact six-point translates. This gives a true nonzero period exchanging the two translates, impossible under the tight-triple equality geometry. For r=4, occupied annihilator fibres have even size and cannot have size two: that would force a period of A3, while a six-set invariant by one direction has quotient of three points, hence true rank at most three. Q needs at least three occupied S-cosets, so each has exactly four points. This is stronger than the original coarse macro row but is not yet a contradiction. For r=3 the six-set is an actual cube minus two points and is periodic in their difference; this is a period of A3, not automatically of Q. These two smaller rank branches remain.
## Rank-four intersection narrowing
For r=4 let H be the cheap triple direction plane and S the six-set carrier. We can rule out both dim(H∩S)=2 and 0. If H⊂S, each whole Q H-fibre must lie in an S-fibre of size four. Neither (2,2,2,3,3) nor (1,2,3,3,3) can be partitioned into three groups of size four, because each size-three piece needs a size-one piece. If H∩S=0, each of the three Q S-fibres projects to four distinct labels of the five affine-independent Q labels in L/H. In particular those four points are nonplanar. For each such four-set U, the binary group algebra degree-two product of the even-set linear terms for A3 and U forces XOR U = XOR A3, because both are nonzero. Here XOR A3 cannot be zero: a six-set of rank four has one nonzero affine dependence (even support 4 or 6). If XOR A3 were zero, the unique dependence could have size six; the degree-two argument would then give no conclusion. However XOR A3=0 additionally forces its lowest degree-two term to be a nonsimple bivector: normalize the six-set to {0,e1,e2,e3,e4,e1+e2+e3+e4}, for which the term is Σ_{i<j} e_i∧e_j and its 4×4 alternating matrix has determinant 1. Exterior multiplication by it from vectors to trivectors is invertible in dimension four (direct coefficient check or symplectic basis), so any annihilator U must have zero degree-one term, contradiction. Thus all three Q S-fibres have the same projected XOR. Among four-subsets of the same five labels the XOR identifies the omitted label, so they would all project to the same four, contradicting five occupied labels. 

Therefore dim(H∩S)=1. In L/S the image of H is a line and among three occupied S-labels exactly two can pair along that line if a Q triple is to occur. Every triple must use this sole paired set of S-labels, as each S-fibre contributes at most two points per H-coset. Hence the (1,2,3,3,3) Q shape is impossible (nine triple points exceed combined capacity eight). In shape (2,2,2,3,3), the paired S-fibres contain both triples and one doubleton; the remaining S-fibre contains the other two doubletons, both necessarily parallel to H∩S. This is a true geometry reduction, not yet a full exclusion of rank four. Rank three remains separately open.
## Rank-four closure: the shared physical XOR of annihilator boxes
In the remaining dim(H∩S)=1 case, let the two triple labels be T1,T2; their paired S-fibres also contain the third (paired) doubleton label U. The unpaired S-fibre is a plane with two pairs in H∩S and projected direction equal to the difference of the two other doubleton labels. If the two triples split 2+1 in opposite orientations between the paired S-fibres, the doubleton U must split 1+1. Both paired S-fibres then have pattern (2,1,1), with projected XORs respectively T1+U and T2+U (in either order). These are distinct. Both fibres are nonplanar, yet their real XOR must equal XOR A3, as proved above (if XOR A3 vanishes, no nonplanar fibre is allowed). Contradiction.

If the two triples split in the same orientation, the paired S-fibre with four points is a plane of two parallel pairs along H∩S, whose projected direction is T1+T2. The other paired S-fibre is nonplanar of pattern (1,1,2), projected XOR T1+T2 nonzero, fixing XOR A3 to have that nonzero projection. But the unpaired planar fibre forces XOR A3 into its physical direction plane: its degree-two exterior term wedged with XOR A3 must vanish. Its sole nonzero projected direction is the difference of the two other doubleton labels, not T1+T2 by independence of the five labels. Contradiction. Thus rank four is fully excluded. The rank-three six-set carrier is now the only open possibility in this last (0,3,4,6) row.
## Final rank-three exclusion
The actual six-set in a three-cube is the complement of a pair and is a disjoint union of three pairs of their common direction t. Thus its binary indicator factors as (1+[t]) times the indicator of three chosen representatives. The latter is a binary unit (square δ), so A3*Q=0 forces (1+[t])*Q=0, i.e. true t-periodicity of Q. This contradicts cheap-triple equality-Q aperiodicity. Together with ranks 4 and 5, this closes the remaining (0,3,4,6) row. All deductions remain author-level until independently audited.

<a id="unforced-0256-packing-stop"></a>

## Inner rank six: one (0,2,5,6) record blocked by a real packing/code bound

Take P=(4,2,0,10), E=(0,2,6,2). At true exterior label 0 (A0 empty; zero excess) the exact integer equation is A1*P1 + A3*P3 = 1 on L; P2 is empty. Therefore six-point A3 has ten disjoint translates indexed by P3. Let H be its actual affine direction carrier of rank r, with 3≤r≤5. In each H-coset disjoint translates can occupy at most floor(2^r/6) centers. For r=3,4 the resulting global bound is eight, so r must be 5 and both cosets contain exactly five centers. Then A3 is a true affine basis in H; after an invertible linear identification with F2^5, translates are true radius-one Hamming balls. Five disjoint balls would give a binary length-five code of size 5 and minimum distance at least 3. Appending a parity coordinate gives a length-six binary code of size 5 and minimum distance at least 4. Across its ten unordered pairs the distance sum is at least 40, but each of six coordinates separates at most 2·3=6 pairs, giving at most 36. Contradiction. Everything follows from the actual physical flat row, not a projected occupancy bound.

This leaves the other (0,2,5,6) unforced record P=(2,4,4,6), E=(0,2,4,4), where the analogous flat row is the three-term disjoint cover A1*P1 + A2*P2 + A3*P3=1 (sizes 8+20+36). The single-term coding bound cannot be applied to 36 sites as if it were the earlier 60-site cover.

<a id="unforced-2245-real-anti-table"></a>

## Inner rank six (2,2,4,5): real anti spectral table in the nonperiodic common-direction subcase

Both doubletons require r_Q≥5. Their directions must coincide: if independent, induced edges of Q in the two directions total at most 9, by the rank-six pair-direction gate (at least five occupied 4-cube cosets for the 12 points, maximize ordinary induced square edges with those occupancies). Two r≥5 contradict 9. Denote the common actual direction e. If r_Q(e)=6, Q is periodic; the records did not force a period from E≤1 on a pair, so this is not already covered by the seven forced records. Retain separately.

If r_Q(e)=5, both pair boxes have four physical odd points, themselves e-invariant. At E_pair=2, K is their indicator; at E_pair=3 it is that indicator plus twice one actual site. In the e-anti integer algebra, set x=a2 (quad), y=a3 (five-set), u=p2 (four-set), v=p3 (seven-set). The two original exact pair-box anti equations are xu+yv=3m, xv+yu=0, m a signed monomial. For each anti Walsh character, |y|∈{1,3,5}, |v|∈{1,3,5,7}, and |u|∈{0,2,4}; every real odd character value is nonzero. Eliminating x gives |y|·|v²−u²|=3|v| and |x|=|yu/v|. The only possible quadruples (|u|,|v|,|y|,|x|) are (0,1,3,0), (0,3,1,0), (2,1,1,2), by direct integer testing. Parseval thus forces equal real anti support coefficient counts for A2 and P2, and s(A3)+s(P3)=10−2s(A2), where s counts actual singleton e-orbits. In particular if A2 has four singles then A3 and P3 each have exactly one, while A2/P2 have exact flat anti modulus 2 and hence each is a nonplanar four-point lift over an affine plane. This row analysis uses no modulo-three enlargement and rules out any other anti spectral values. The physical low-defect quad parity/positive equations may eliminate the residual shapes but have not yet been coupled here.
## Two physical support cases removed
The defect-one quad box has zero actual odd support: parity weight is divisible by four from the general collision identity and is at most two. Therefore its whole physical K is twice a site delta. Its anti equation is x q+2(x p0+y p1)=6m₂, where q is the actual Q anti image and p1 is a signed monomial (P1 has one point). If x has no singleton support, cancellation requires y p1=3m₂, impossible with physical coefficients ≤1. If x has exactly two singleton supports, x vanishes on exactly half the anti characters, where the quad row forces |y|=3; the real table gives |y|=1 on the other half. Parseval then forces y to represent five distinct singleton orbits. Its mod-three zero set, an affine hyperplane if it equalled x's zero set, has size half. As in PERIODIC-SEVENTH-STOP, that density for five points forces a projected plane with odd lift sign product plus an outside singleton. Its zero condition is a graph over the two free relative signs on the plane: the outside sign must match the sign of the sum of the four plane signs (up to a fixed choice). This sign is not affine over F2: the sign sum is ±2, and its correlation against each plane character has magnitude 1/2 by Walsh inversion of the four ±1 coefficients, whereas an affine sign has one correlation of magnitude one. Consequently the graph is not an affine hyperplane even after pulling back to the full inner character group (the three relative signs are independent). Contradiction.

Thus the only nonperiodic case left here has four singleton orbits for A2 and P2, both projected planes with nonplanar actual lifts, and one each for A3 and P3. At r_Q=6 this real table is inapplicable because the pair K is even rather than parity-tight with four odd sites. Both residual cases remain open. The macro shift acts on A and E only, keeping P and Q fixed before the linear swap; the complete operation returns A=(2,2,4,5), interchanges E0,E1, and interchanges P2,P3.
## Closure via the true central e site
The r_Q=6 subcase is excluded by the general periodic odd-fibre gate: A3 is odd and has E3=4, whereas real Q period requires E3≥6.

In the last r_Q=5 subcase x has four singletons and is flat x²=4; y and v are signed monomials. The exact quad row after multiplication by x yields 2q+4p0=x(3m₂−n) with n=yp1 a signed monomial. Reduction mod2 shows that the two translates x m₂ and x n have the same four-point support. If the translate offset were zero, the coefficients of their difference weighted by 3 and −1 would all have absolute value 2 or all absolute value 4. Neither is consistent modulo 4 with 2q, which has exactly two supported positions. For a nonzero offset, x is flat and its actual signed coefficients have autocorrelation zero at that offset, so the two signed translates agree at exactly two sites. The right side consequently has two coefficients of magnitude 2 and two of magnitude 4. Thus p0 has exactly two compulsory signed singleton coefficients off the q support; on each of the two q sites it is either zero or the negative of q's sign, by the exact equation. All other coefficients vanish.

Let b be the number of q sites at which p0 is nonzero. These are precisely the physical P points whose e-translates lie in Q: Q has five full e-pairs and two lone points, P is disjoint from Q, and p0 chooses the opposite sign at every nonzero q site. The Q and P0 macro labels are zero, so other P fibres do not affect this count. Thus the number of actual e-pairs of P0 is r0=(2−b)/2 because P0 has four points; b=0 or 2. At true e, the central equation is 2r_A+2r_P+10+4b≡4 mod6, i.e. r_A+r_P+2b≡0 mod3. Here r_A=4 (two A pairs and two in A3), r_P=3+r0 (three pairs in P3; none in P1 or P2). But r0+2b is 1 or 4, always 1 mod3, so left side is 8 mod3, contradiction. This fully excludes both unforced (2,2,4,5) arrays after the explicit relabeling, in combination with the seven forced-record argument; no other population profile is closed by this note.

<a id="unforced-0247-stop"></a>

## Inner rank six unforced (0,2,4,7): real packing and anti spectrum contradiction

Let d be the actual direction of P2 (two points). Flat exterior label0 gives A2*P2+A3*P3=1 in actual L. The first term is d-invariant, so A3*P3 is too; the odd seven-point A3 has all real Walsh coefficients nonzero, forcing P3 to be truly d-periodic. The same positive packing row now forces A3 to have no d-pair (otherwise its product with P3 would have weight at least two), and A2 to have no d-pair (same reasoning with P2). At flat label2, the positive 2A1*P3 contribution forces A1 not to be a d-pair either. Thus A1, A2, A3 have exactly 2,4,7 distinct singleton d-orbits respectively.

In anti-d coordinates both P2 and P3 vanish and P1 is empty. Reducing the actual central equation modulo three gives A²+(P−Q)²=37δ modulo constants, which vanish on this anti layer. Because P−Q has only its label-zero anti component, its square contributes zero to all nonzero macro labels. Since A0 is empty, the three nonzero label equations force respectively a2 a3=0, a1 a3=0, a1 a2=0 in the anti algebra modulo three (divide by the unit 2). The three Walsh supports are pairwise disjoint. Signed two distinct monomials have support half. Signed four distinct monomials have support at least a quarter: a planar lift can achieve 1/4, while independent projected labels give 5/8; actual odd parity on a plane gives full support. The following complete small signed-set count shows any seven distinct monomials have support more than a quarter, contradicting disjointness. It does not impose phase independence beyond an actual affine basis.

Normalize the actual support to contain 0 and the coordinate basis of its affine direction span r=3,4,5,6. Such points exist by affine rank; the other 6−r points can be any distinct unused labels. A global sign and multiplication by a character normalize the signs on that affine basis to +1; all remaining signs are enumerated. Affine translation, linear coordinates, global sign and character twist preserve the Walsh support fraction. The minimum nonzero counts in the 2^r character sample are 5,7,17,43 respectively. Reproducible exact JS:
```js
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
let out=[];
for(let r=3;r<=6;r++){
  const n=1<<r,B=[0,...Array.from({length:r},(_,i)=>1<<i)];
  const C=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i));
  let best=n+1,tested=0;
  function go(U,j){
    if(U.length===6-r){
      for(let m=0;m<1<<U.length;m++){
        let support=0;
        for(let z=0;z<n;z++){
          let s=0;
          for(let x of B)s+=parity(x&z)?-1:1;
          for(let k=0;k<U.length;k++)s+=parity(U[k]&z)^((m>>k)&1)?-1:1;
          if(s%3!==0)support++;
        }
        best=Math.min(best,support);tested++;
      }
      return;
    }
    for(let k=j;k<C.length;k++)go([...U,C[k]],k+1);
  }
  go([],0);out.push([best,tested]);
}
if(JSON.stringify(out)!==JSON.stringify([[5,32],[7,220],[17,52],[43,1]]))throw Error(JSON.stringify(out));
```
This excludes the entire physical (0,2,4,7) population after the preceding uniform odd gate. Only the other population profiles remain, and the audit must check both the normalized finite signed-lift replay and actual two flat rows.

<a id="unforced-0256-last-entry"></a>

## Inner rank six last candidate: (0,2,5,6), one exact physical boundary

Let e be the actual A1 pair direction. Its defect 2 forces r_Q(e)≥5. True Q period is impossible because the odd A2 fibre has defect4, so r_Q(e)=5. Its four true odd sites are e-invariant and exhaust K1, so that box has zero anti residual. Flat label0 similarly has zero anti residual. As a0=a1=0, these are a2 p2+a3 p3=0 and a2 p3+a3 p2=0, respectively. A2 has odd mass, A3 even; the real determinant is nonzero at every anti character, hence P2,P3 are truly e-periodic. The original flat row at label0 is A1*P1+A2*P2+A3*P3=1 in actual L. Each product features a nonempty e-periodic partner, so P1, A2, A3 cannot contain e-pairs. They occupy 4,5,6 distinct singleton e-orbits, respectively; on the 32-element quotient their exact projected packing is 4+10+18=32.

Let b be the number of P points whose e-translates lie in Q; since P∩Q is empty and Q has exactly two lone e-orbits, b≤2 and only P0 contributes. At true e the central congruence is r_A+r_P+2b≡0 mod3 (r_Q=5). Now r_A=1, r_P=5+r(P0), so r(P0)+2b≡0. If r(P0)=1 then its full pair cannot contain a free Q-mate (the Q point itself would be present), giving b=0 contrary to this congruence. Therefore r(P0)=0 and b=0. In particular P0 occupies two distinct singleton orbits disjoint from the two lone Q orbits. The signed anti image p0−q has exactly four singleton-supported coefficients; so does p1.

The actual tight odd A2 box has exactly eight odd sites and K2 equals their indicator. In the e-quotient the binary projection of that parity support is a2 times the two lone Q monomials. If h is their difference modulo e, this gives 10−4r_(A2 quotient)(h)≤8, forcing an h-pair in the actual five-point projected A2. Likewise for the six-point A3 the parity bound gives 12−4r_(A3 quotient)(h)≤8 and at least one h-pair. This is a joint direction, not independently selectable.

Unresolved: combine these shared h-pairs and the exact 4+10+18 translate partition with the two remaining physical outer rows and central residues. At an inner anti character the macro expressions are A=a2χ2+a3χ3 and P−Q=(p0−q)+p1χ1. Exact mod-three exclusivity gives support-count pairs (0,1),(1,0),(2,2) across these two pairs of coefficients. None of those by itself contradicts the local spectral counts for signed sizes 5,6,4,4; one must use actual phase or positive site constraints. No claim that this record lifts.

<a id="unforced-0256-final-replay"></a>

## Inner rank six last (0,2,5,6) row: exact relaxed packing contradiction

Normalize the five projected singleton points A2 by translating an h-pair endpoint to zero and selecting an affine basis containing 0,h. Its projected rank is 3 or 4. In rank 3 its standard representative is [0,1,2,4,u], u=3,5,6,7; in rank 4 it is [0,1,2,4,8]. Spatial translation and global sign preserve each Walsh support; multiplication by a spatial character shifts its frequency mask. Normalize the A2 affine-basis signs to +1 by one common character twist of all four signed arrays a2,a3,b0,b1 and, if needed, a global sign on a2. Multiplying by the character indexed by v gives the transform at ξ+v, so the four-array condition shifts together, rather than holding each mask fixed. The other signing universes are closed under this operation; take both residual signs in rank three. Independently normalize the six-point A3 by translating an h-pair endpoint to zero; test every six-set containing 0 and h, and all its signs up to global sign. Any relative translation of these normalized sets can be absorbed in the later centers of its own packing term, so this normalization does not require the two endpoints to coincide physically. The true transform support of p0−q may similarly be obtained from some four-set containing 0,h, since it includes a pair of difference h inherited from q; b1=p1 comes from an arbitrary signed four-set. This step does not enforce additional positional or sign compatibility and is intentionally a relaxation.

At each anti character let the supports of a2,a3 be S,T and that of b0=p0−q,b1=p1 be B,C. The four macro characters give exact nonzero exclusivity from central plus outer mod3. Thus the support count at this character is (A count,B count)=(0,1),(1,0),(2,2). Given S, index B and C by their common pattern inside S (they must agree there); outside S they are disjoint. The necessary T then equals (S∩B∩C) ∪ (S^c∩(B∪C)^c). This is a necessary statement merely about supports. It matches every true model irrespective of signs.

The genuine flat quotient box covers 32 positions with disjoint terms of cardinalities 4+10+18, hence in particular the two disjoint translates of normalized A2 and three disjoint translates of normalized A3 must all be mutually disjoint. Fix one translate center for A2 at 0 by a common translation of the entire cover. If the second center is d, require d∉A2+A2. Centers for A3 must avoid (A2+A3) ∪ (d+A2+A3), and three such centers must have pairwise differences outside A3+A3. No test on the leftover 4-set is necessary: all candidate disjoint choices already fail.

Exact self-contained replay (integer bit masks of 32 points):
```js
const N=32,R=Array.from({length:N},(_,i)=>i);
const bit=x=>1<<x;
function parity(x){let p=0;while(x){p^=1;x&=x-1;}return p;}
const neg=R.map(x=>R.reduce((m,k)=>parity(x&k)?m|bit(k):m,0));
function walsh(A,m){
  let z=-1,o=0,t=0;
  // Residue classes of number of negative summands, starting with the fixed + sign at 0.
  for(let i=1;i<A.length;i++){
    const b=neg[A[i]]^(-((m>>(i-1))&1));
    const zz=(z&~b)|(t&b),oo=(o&~b)|(z&b);
    t=(t&~b)|(o&b);z=zz;o=oo;
  }
  return A.length%3===0?~z:A.length%3===1?~t:~o;
}
const all=new Set,paired=new Set;
for(let x=1;x<N;x++)for(let y=x+1;y<N;y++)for(let z=y+1;z<N;z++){
  const A=[0,x,y,z];
  for(let m=0;m<8;m++){const w=walsh(A,m);all.add(w);if(A.some(a=>A.includes(a^1)))paired.add(w);}
}
if(all.size!==9301||paired.size!==1741)throw Error('four-set universe');
const A5=[3,5,6,7].flatMap(x=>[[[0,1,2,4,x],0],[[0,1,2,4,x],8]]);
A5.push([[0,1,2,4,8],0]);
const lookup=new Map,allowedSizes=[];
for(let i=0;i<A5.length;i++){
  const [A,m]=A5[i],s=walsh(A,m),G=new Map,T=new Set;
  for(let c of all){const a=c&s;if(!G.has(a))G.set(a,[]);G.get(a).push(c);}
  for(let b of paired)for(let c of G.get(b&s)||[])
    if(!(b&c&~s))T.add((s&b&c)|(~s&~(b|c)));
  allowedSizes.push(T.size);
  for(let t of T)lookup.set(t,(lookup.get(t)||0)|(1<<i));
}
const count=Array(9).fill(0),centerCount=Array(9).fill(0);
let visited=0;
const diff=(a,b)=>new Set(a.flatMap(x=>b.map(y=>x^y)));
function visit(A,next){
  if(A.length===6){
    visited++;
    let g=0;for(let m=0;m<32;m++)g|=lookup.get(walsh(A,m))||0;
    for(let i=0;i<9;i++)if(g>>i&1){
      count[i]++;
      const B=A5[i][0],D=diff(A,A),X=diff(B,A),Y=diff(B,B);
      for(let d=1;d<N;d++)if(!Y.has(d)){
        const C=R.filter(x=>!X.has(x)&&!X.has(x^d));centerCount[i]+=C.length;
        for(let x of C)for(let y of C)if(x<y&&!D.has(x^y))
          for(let z of C)if(y<z&&!D.has(x^z)&&!D.has(y^z))
            throw Error('surviving disjoint packing '+JSON.stringify([i,A,d,x,y,z]));
      }
    }
    return;
  }
  for(let j=next;j<=N-(6-A.length);j++)visit([...A,j],j+1);
}
visit([0,1],2);
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(visited!==27405||
   !eq(allowedSizes,[159,105,159,105,159,122,159,122,13])||
   !eq(count,[429,99,429,99,429,141,429,141,2])||
   !eq(centerCount,[82176,18816,82176,18816,61056,24192,61056,24192,352]))
  throw Error(JSON.stringify({visited,allowedSizes,count,centerCount}));
```
For verification, columns count distinct allowed six-set spectral masks, actual normalized unsigned six-set supports admitting an allowed signing, and candidate single centers aggregated by all compatible supports and second centers. No candidate triple exists. During derivation a second packing loop explicitly formed actual translate masks and checked mutual disjointness; it also returned zero, rather than relying solely on the difference formulation. The replay enumerates a relaxation which forgets the physical P1 shape and the phases of B,C after computing spectral supports; nonexistence in that larger class is enough. Thus the final named row is excluded at author level, and this closes the inner-rank-six branch only upon combining separate, correctly covered entries; no broader D9 or ν9 claim.