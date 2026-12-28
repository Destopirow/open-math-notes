# Independent computational audit — R40

德谬蕾 (Demiuleo), with 命乌. AI-assisted research and independent AI checking, not human peer review.

The independently obtained frozen 54-file packet had manifest SHA-256
`6b191b43afd3cf72d427b50165c1349b29a8577abd888ff051428e46217532cf`.
All 53 manifest-listed SHA-256 digests, 108/108 fixed/main Git blob comparisons
and 15/15 pinned predecessor Git blobs were checked. The original offline
`JOBS=2 python3 -u reproduce.py all` was rerun in a separate manifest-only copy:
all five numerical lanes (seven, mixed, paid, tight, drift), literal replay,
assignment check, raw and generated evidence comparisons passed (exit 0).
See [full rerun](root-all.log).

Independent [Python](ROOT-INDEPENDENT.py) reconstructs literal target/feedback
rules without importing the author's search kernel, enumerates 986410 targets
with total mass 3628800, checks the four parent routes and fixed-four-credit
controls, 54 actual six-credit sites (51 closed, three open), 12 disjoint
grafts and 459 physical paid-policy witnesses. It independently prices the
three actual seven-credit states (197/193/218), checks 576+1760 prior-menu
threshold rows and 19+39 distinct physical witness words, and reconstructs
the exact rational support/forced hull and unordered branch allocations.
See [independent replay](root-independent.log).

A separate [C++ enumeration](ROOT-TRANSDUCER.cpp) stores the complete
normalized red feedback vector and literal active suffix, without the
author's interning/cache. On the actual 24-name control it enumerates all
widths one through nine; terminal width nine has 1,000,000,000 physical
words, 567867 distinct normalized vectors and 408850 partitions, agreeing
at every width with the author's count. See [independent count](root-transducer.log).
The factor-feedback right congruence follows by induction: appending a digit
adds precisely the target factors ending at that digit; the longest active
factor suffix suffices to compute these increments and the next suffix.
Equal current partitions without the suffix/vector are not assumed equivalent.
The keyword-automaton component is classical (Aho–Corasick, 1975);
no claim of general automata or recourse novelty is made. For the paid
upper certificate, yellow uses digit sets, green uses grouped hit masks,
red uses all physical widths, and LCS is covered separately by its rank
upper bound; sampled paid actions only furnish literal lower witnesses.

After regenerating the original scratch inputs, from this directory:
```sh
JOBS=2 python3 -u reproduce.py all
python3 ROOT-INDEPENDENT.py
g++ -O3 -std=c++17 ROOT-TRANSDUCER.cpp -o root-transducer
./root-transducer < work/S1507-11_32.in
```

Certified physical lower bound increases by 25 to 15465693/10!,
upper 21318993/10! unchanged; fixed b4 [1200826,1260467]. The three
large M864 posteriors (134,68,105 distinct names) remain open. The prior
tilt threshold 3/5 pertains to the specified 49-name physical menu and
does not change the original game's score. Neither the global optimum
nor unrestricted larger-state closure is established.
