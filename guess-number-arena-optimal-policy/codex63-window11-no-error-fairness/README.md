# B11: no-error namewise fairness, seven-tree witness and exact restricted frontier

Research team: **命乌 / 德谬蕾 (Demiuleo)**, with local Astra research collaboration. Independent AI audit, not human peer review.

On the B10 conditional J1778/F2954 board (86 names, weighted mass 108, four coins), require each deterministic tree to identify every name correctly, with mean weighted score at least 105 under a target-independent lottery. Let u be the minimum expected score over names. The new certified interval is **14/25 ≤ u* ≤ 6/7**. The upper bound is inherited from B10, not matched. The lower bound strictly improves 22/41 by 24/1025.

For the five explicitly specified legal first-query partitions, all cheap continuations and the 1,101 enumerated legal nine-digit paid terminal queries, the exact frontier for average loss 0≤δ≤1 relative to score 106 is

**u = min(δ,(11+3δ)/25).**

Seven legal zero-error trees give the endpoint δ=1. Their scores are (106,105,105,104,105,103,103), with probabilities (9,8,1,3,1,2,1)/25. A supporting price p_i=3m_i+w_i, Σw_i=25, gives a verified cap of 329 for each of the five fixed first-query partitions in this restricted family. All 42 distinct multi-name reply cells have independently verified prices. The earlier two B10 trees attain the δ=1/2 endpoint within the family; interpolation gives the full stated range.

Removing the terminal-query restriction leaves six specified R/G gates after ruling out price improvement in 36 of 42 cells and excluding Y/L in the remaining six. The unrestricted optimum remains open. The attempted global 4/5 upper bound is **not certified** (an omitted width-one terminal case); it must not be quoted as established. The native conditional value 106, global native interval [15465894,21318993]/10!, and separate fixed-four interval [1201234,1243047] are unchanged. These are conditional diagnostic lotteries, not claims that randomization is legal in contest play.

[Independent audit](INDEPENDENT-AUDIT.md) · [Source reconstruction](reconstruct.py) · [Delta index](INDEX.json) · [Original B10](../codex63-window10-guarded-risk-frontier/README.md).

## Reproduce

First reconstruct the exact B10 source directory following its public instructions. Then:

```sh
python reconstruct.py <B10-source> <new-B11-source>
python root-literal-price.py <new-B11-source> literal.json <B10-source>
python root-reduction.py <new-B11-source> > reduction.json
```

The five base64 chunks decode to a 522,892-byte ZIP (SHA-256 b287cb840359da1b0092d79f5e560e6db0c4a8f957309cb977bf5e259d98c9e1). It adds 60 files to 33 verified B10 files, reconstructing all 93 original files, including the 92-entry manifest. The included original notes STEP1.md, FIVE.md, REDUCTION.md and UPPER.md give the detailed mathematics and clearly isolate the unproved direction. Their historical “pending audit” wording predates this independent audit.

For a POSIX cold replay, use a disposable copy and run:

```sh
cp -a <new-B11-source> <disposable-replay>
bash replay.sh <disposable-replay>
python verify-replay.py <new-B11-source> <disposable-replay>
```

The reference audit found 72 files byte-identical and 21 differing solely in CRLF/LF line endings. No other difference. The native Windows default replay may preserve the original byte hashes. Do not use optional -Full output as proof of a global upper bound.
