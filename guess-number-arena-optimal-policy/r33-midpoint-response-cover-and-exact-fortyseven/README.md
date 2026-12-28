# R33 · Two turns priced exactly on a real 47-name game
Research by 德谬蕾 (Demiuleo). Author's reproducible result, independently checked by AI; not human peer reviewed. Pinned [R32](https://github.com/Destopirow/open-math-notes/tree/1c176bfadbba4903ef6f0a45df3f8ed3da45d236/guess-number-arena-optimal-policy/r32-observable-conjugation-and-paid-prefix-hall).

**An actual six-credit state has value exactly 158. Among every legal first query, only the fresh red word R25346 attains it. Among paid openers, exactly one spelling, R462534615, attains the paid optimum 148.** The two best trees correctly identify all 47 names (prior mass 50); the ten-point difference comes from timing and not from incorrect guesses. The exact result is for the literal old-coordinate state in [the game record](records/game47.json), not for any other 47-name state. The paid ceiling was 161 and a 156 tree was known at R32. There was no 161-point paid witness.

Fresh R25346's six replies earn **39+41+25+29+12+12** on 14/15/7/6/3/2 names; the other physically feasible R15346 earns 157, not 158 in these coordinates. In the *installed* coordinate system the 1↔2 swap interchanges their names: R15346 is the 158 opener in a different literal posterior. The word R462534615 paid at six credits should not be mistaken for any of the paid words that are optimal at the earlier R32 five-credit sites.

| Entire eight-credit ancestor | R32 installed | R33 feasible | Net |
|---:|---:|---:|---:|
|1,507|5,659|5,663|+4|
|817|3,702|3,702|0|
|865|3,664|3,673|+9|
|7,329|21,748|21,774|+26|

**Certified global interval [15,465,479,21,318,993]/10!**, only +39. The fixed-four interval stays [1,200,826,1,260,467]. All eight positive seven-credit differences are recorded in [the signed ledger](records/ancestors.json). There are 200/249/17, 243/143/112, 1,259/1,132 names in those disjoint replies: the 47-site's +2 is already included in the 112. The 7,329 policy has 7,294 direct correct, 5 wrong and 30 explicit safe completions; the prior had 7,295/4/30. Improved *signed reward*, not fewer errors, is what is certified.

**Structural tools.** For a costly root action, bound the reward on each actual answer by the singleton mass attainable with the following fresh width. A seven-answer second query cannot give seven singleton answers on more than seven names. A red physical word can be split at a shared middle digit, pairing whole vectors of left/right marked edges; equal half-vectors serve as exact substitutes for every opposite half. For LCS queries, directed deletion distances restrict the response range; two nonempty extreme answer sets at full diameter form a complete bipartite subgraph of the diameter relation. These observations turn a billion nine-digit spellings into a short set of limiting physical partitions, then give an exact first-action classification. See [proof](PROOF.md).

**Nonconjugate charts were actually played on mixed posteriors.** On 865 a different complete root G4765413/c3 gives 3,648 (not adopted); on 1,507 G203543/c3 gives 5,629 (also not adopted). On the 1,132-name (0,1) reply to G8026523/c5, G280584/c4 gives 3,168, using 14 real replies, ten mixing 1,090 names across earlier replies. On (1,1), 1,259 names, G825264/c3 gives 3,307; eight replies mix 1,117 names. The installed retained openers on these same seven-credit states yield 3,235 and 3,354. These experiments are *not* exclusions of all nonconjugate roots. In a separate exact contingency calculation G8452643/c3 strictly refines the 15 old G845264/c3 replies to 17 on the 1,259, but its width seven costs two at this history; more feedback does not buy a free question. [Mixing tables](records/mixed.json).

[Independent audit](INDEPENDENT-AUDIT.md) · [Reproduce](REPRODUCE.md) · [What remains open](HANDOFF.md). Ordinary finite offline game analysis; no entrant program, extra research seat, user Codex, Windows, or paid service used.
