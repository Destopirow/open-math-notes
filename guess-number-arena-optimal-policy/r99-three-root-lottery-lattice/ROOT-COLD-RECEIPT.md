# Independent cold-replay receipt — 2027-01-01

Both original clean executions had their independently generated R98 lineage, cell and tree outputs retained across cloud restarts. Missing incidence and spectrum stages were resumed without using frozen output to generate data. Both completed with exit 0 and every output matched the frozen hash list and raw files. The sanitized public archive was then independently replayed twice in two fresh directories. Both complete replays exited 0 with identical R98 lineage and all 14 R99 outputs byte-identical to the archived certificate. All four runs returned the same hash list SHA-256:

`d5888e3dccfa3085a14f14e201d4887b11bcecdd1cc6384fc4a162af62623043`.

The root's three different independent checks are documented in ROOT-AUDIT.md. Neither 71/79 attainment nor exact minimum support is asserted. AI audit is not human peer review.
