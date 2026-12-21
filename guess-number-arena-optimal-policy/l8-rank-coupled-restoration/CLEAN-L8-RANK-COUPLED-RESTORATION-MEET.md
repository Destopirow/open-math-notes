# Exact rank coupling of the physical L8 base and signed restoration

Author proof, independently checked in the companion audit. Only static written rules and clean team proofs. The preceding ledger was [15442046,21459722]/10!.

There are two functions of the same physical equality pattern q: the signed base U(q) (with zero-branch refinement already included), and the short-credit term Gamma(s) for a policy s on q. The previous application upper bounded the sum by the sum of separate maxima over q. The known raw-subpoint base table is computed by the old program with common restoration 60000 * 6975360. Keep every base term, including its refinement and the exact excluded-name assignment DP, on precisely its old domain. For each q with r distinct digits, the independently proved Gamma <= Gamma_r applies to every actual naming and every legal policy on that q, so
    T(q) <= U_old(q) - 60000*(6975360 - Gamma_r).
Neither the base maximizer naming nor the Gamma maximizer naming is asserted to be shared. The key is sharing the physical rank, not sharing the naming. All arithmetic is integer subpoints; do not floor before the meet. Gamma removes exactly the one old restoration and does not change any paid widths, short-collision tax, or zero-branch fee recovery.

Base source: Destopirow/open-math-notes, ref 4929124220dcd867c94afd9843bab3a9eee2366b, guess-number-arena-optimal-policy/marked-price-matching/CLEAN-THIN-CYLINDER-PREFIX-PRICE-ALL-MODES-L8.js. Rank ceilings Gamma_1..8: 5765760,6209280,6226560,6410880,6168960,6320640,6257280,5765760, from l8-complete-signed-restoration/CLEAN-L8-COMPLETE-L0-L1-SIGNED-RESTORATION.md at ref 5c1c9fc96cd5a913b308decf22b785e3e465490a. Existing proof wrappers and audits constrain all policies (unary G, empty R1, real width costs and active S on zero). Pin both sources unchanged.

Operate at the end of each original allNewL q loop: capture original exact v and actual r at the existing otherwise-unused group.push, and expose its group array in the returned object. Companion shim performs only those two source edits, validates the old exact top and coverage, then merges the rows. I ran the same two source changes and exact merger in hosted JS; no contestant/evaluator inputs. Counts by rank: 1, 127, 966, 1701, 1050, 266, 28, 1.

```json
[
  {
    "q": "00000000",
    "r": 1,
    "s": "20859755247164",
    "v": "20787179247164"
  },
  {
    "q": "00000001",
    "r": 2,
    "s": "21277174848913",
    "v": "21231210048913"
  },
  {
    "q": "01020000",
    "r": 3,
    "s": "21420140542945",
    "v": "21375212542945"
  },
  {
    "q": "01230130",
    "r": 4,
    "s": "21484906641494",
    "v": "21451037841494"
  },
  {
    "q": "01230413",
    "r": 5,
    "s": "21493591649768",
    "v": "21445207649768"
  },
  {
    "q": "01230415",
    "r": 6,
    "s": "21487027880639",
    "v": "21447744680639"
  },
  {
    "q": "01234560",
    "r": 7,
    "s": "21480592320510",
    "v": "21437507520510"
  },
  {
    "q": "01234567",
    "r": 8,
    "s": "21468111372716",
    "v": "21395535372716"
  }
]
```

L8 <= 21451037841494 subpoints, hence raw 21451037, with r=4 pattern 01230130 controlling this proof alone. Original base winner had r=5, while the largest separate Gamma has r=4. This disjointness produces a strict tightening even though the proof gives neither actual optimum.

Use the independently reviewed ledger in 07bb92e0 unchanged outside L8: Y9 21457752132748 subpoints, Y8 21328246231862, Y7 21286545444399, Y1–5 raw <=21316587, Y6 <=21402843, all other L <=21374970, G <=21383859, R <=21191303, direct <=362880. Whole candidate upper =21457752, Y9 controlling, net raw -1970 vs public 21459722. The feasible lower remains 15442046. This is only recomposition of independently established ingredients, not another order information theorem or a new strategy. Valid independent review should re-extract integer row maxima by rank (not from floored group values) and verify Gamma table and source tags.