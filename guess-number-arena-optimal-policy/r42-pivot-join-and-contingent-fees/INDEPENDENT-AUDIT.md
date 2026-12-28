# R42 independent AI audit — 德谬蕾 (Demiuleo)

Audit of the immutable author packet frozen at private commit `1be227716df7a18a352c43ca405d378d17eefc14` (manifest SHA-256 `cf4023008fdafe593f2ee29a68c31e06e4ea8cc1ab811784160c9a7473a7d61a`). This is a separate computational and proof review, **not human peer review**.

## A. Cold reproduction
- Read back the 40 frozen objects from both the fixed commit and private main (80/80 hashes), checked all 39 manifest entries and independently retrieved 12 pinned public predecessor objects.
- In a clean directory containing only the packet, ran `JOBS=2 python3 -u reproduce.py all`. Exit 0; twelve fixed predecessor pins, 46 exact output receipts, nine built executables, full red and green banks and physical opening results. No author-generated executable, cache or prior work output was carried into this run.

## B. Independent reconstruction
- `ROOT-INDEPENDENT.py` rebuilt the universe (986,410 names, probability mass 3,628,800) using literal matching, located the actual 1,507-name state, its nested 68 unit-mass names and the installed signed value 221. It executed all 44 branch-policy witnesses without using the author's observation or policy runner. Fresh commitment/paid commitment/adaptive: R8075643 = 219/199/221 and R0156743 = 214/205/220 (214 is a lower bound for the latter fresh commitment). Checked every fee mass (33), the sole invariant fresh partition at the 12-name tie reply and physical asymmetric witnesses. All 7,004 gate receipts were bijective, with five first-stage survivors.
- `ROOT-PIVOT.cpp` forms a different shared-digit join using literal link tests and contiguous window sums; unequal split 4+6 for width nine versus the author's 5+5. It independently matches all rank frequencies and all 64,111 high-partition physical multiplicities, covering 1,000,000,000 words in 43,091,694 compressed pairs. Rank 18 attained exactly 16 times. Unequal 3+4, 3+5, 3+6 joins also match every width-six through width-eight rank frequency and high-partition multiplicity (0, 54, 2,604 distinct rows).
- `ROOT-GREEN.cpp` independently enumerates positional hit equivalence and cumulative hit counts for each legal cut, comparing every high partition for widths 6–9 (0, 0, 36, 1,961). Combined red/green high bank: 68,766 rows.
- `ROOT-GATE.cpp` independently evaluates sequential max-plus shape allocation, literal pair LCS diameter, link-window sums and positional hit counts, matching every full fresh-lane physical cap histogram and every threshold-220 canonical partition at widths 1/2/3/4/7 (0/0/64/191/6,749). It also emits the complete four short banks and both orientations of the high width-seven bank (46,814 rows of rank >6). Physical multiplicity audit: exactly one red spelling in the optimal partition and two across the runner-up partition and conjugate, no competing green, yellow or LCS spellings.
- Independently repriced the five surviving first representatives with `ROOT-PRICE-DETAIL.cpp`: (fresh, paid, adaptive) = (208,170,208), (208,169,208), (212,166,212), (215,205,220), (219,199,221). It uses independently regenerated fresh banks and verified high paid banks with separate mask recursion and sequential allocation. The full 7,004-row recursive prefilter was independently reproduced using the author executable in A; the second implementation independently checks the five survivors, not all 7,004 recursive values.
- Checked the proof's upper-relaxation directions: rank cannot rise upon projection; omitted paid rows use a valid rank-11 shape upper, including all short paid widths, and both swap orientations are retained on noninvariant conditional children. Paid relaxation allows extra choices, not fewer. Constant split can be skipped without loss and early pruning preserves sibling prices. This does not rely on symmetry of each reply state, or assume paid samples exhaust the physical words.
- Independently recomputed information minimum via forced/free event decomposition: `(14/17)h₂(2/7) = 0.710805174113696` bits, versus deterministic `h₂(4/17) = 0.7871265862012691`. Three achievable deterministic joint incidences are (16,56), (16,68), (28,68); their convex hull is the randomized frontier. Classical Shannon chain rule and max-plus allocation, not claimed as new general mathematical principles.

## Scope
Exact local value 221, unique physical first red word 8075643, runner-up 0156743 and 0256743 each 220. The globally reoptimized second-fee precommitment is 219; conditional fresh/paid commitments at the best first word are 219/199. The old installed policy already scored 221; **zero new global numerator**, canonical [15,465,704,21,318,993]/10!, fixed-four [1,200,826,1,260,467]. Two real six-credit states remain open ([356,435], [305,363]); no global optimality or peer-review claim. The pivot lemma requires unique target digits; the information derivation applies to the specific finite forced/free table.

## Repeat
Run the author's cold all first, then:
```sh
python3 ROOT-INDEPENDENT.py
g++ -O3 -std=c++17 ROOT-PIVOT.cpp -o root-pivot
./root-pivot 9 4 work/b9.bin < root-focus.in
for w in 6 7 8; do ./root-pivot "$w" 3 "work/b$w.bin" < root-focus.in; done
g++ -O3 -std=c++17 ROOT-GREEN.cpp -o root-green
for w in 6 7 8 9; do ./root-green "$w" "work/green$w.bin" < root-focus.in; done
g++ -O3 -std=c++17 ROOT-GATE.cpp -o root-gate
./root-gate < root-focus.in
g++ -O3 -std=c++17 ROOT-PRICE-DETAIL.cpp -o root-price-detail
./root-price-detail < root-focus.in
```
Source files and corresponding root logs are included; binary banks and other generated intermediates are not committed.
