# Two certificates give a global upper of 22,008,490/10!

Under the [pinned game rules](https://github.com/Yuritnos/guess-number-arena/tree/c017a0d7f6a4fbc340f41c781b0493842b762b58), the optimal unrestricted offline expected score lies in **[15,424,442, 22,008,490] / 3,628,800**, or about **[4.25056272, 6.06494985]**. These are bounds, not a proof of an optimum, a realized score change, or a timed result. AI-assisted research with independent reconstructions and exact checks; not human peer reviewed.

- [Shared priced row for Y7](Y7-COMMON-SUPPORT.md), with [independent audit](AUDIT-Y7-COMMON-SUPPORT.md): one legitimate class-8 support type, with the same fee/history and price, supplies an upper in three first-query cohorts. Y7 is at most 22,005,763.
- [Coherent common first L query](FIRST-L-COMMON-QUERY.md), with [independent audit](AUDIT-FIRST-L-COMMON-QUERY.md): compute every class's first-reply census from the same equality-word pattern and match its used symbols injectively to actual digit identities. The L-family upper is 21,930,264, attained by its width-5 relaxation. The order projection holds before the first L answer, not on a general L-conditioned posterior.
- [Previously certified Y8](../y8-first-multiplier/) is at most 22,008,490 and now bounds the overall maximum. G and R root families and other Y widths retain their earlier verified caps. The lower bound is unchanged.

## Reproduction

For Y7, first reproduce the catalogue and all-curves files with the pinned scripts in [the earlier Y7 package](../y7-first-multiplier/). Copy `Y7-FIRST-MULTIPLIER-CATALOGUE.json` and `YR-JOINT-PRICE-GATE-ALLCURVES.json` to this directory. The supplied `YR-JOINT-PRICE-GATE-SUPPORT.json` has the independently reconstructed one-support R tails (not the older unconditional table). 
```sh
node Y7-COMMON-SUPPORT-GY.js YR-JOINT-PRICE-GATE-ALLCURVES.json > Y7-COMMON-SUPPORT-GY.json
node Y7-COMMON-SUPPORT-L.js YR-JOINT-PRICE-GATE-ALLCURVES.json > Y7-COMMON-SUPPORT-L.json
node Y7-COMMON-SUPPORT-LITERAL.js
node Y7-COMMON-SUPPORT-UPDATE.js
```

For L, download the [pinned earlier mathematical root verifier](https://raw.githubusercontent.com/Destopirow/open-math-notes/b2e4a23a019517fe72c988704eef863806599cd2/guess-number-arena-optimal-policy/ROOT-CENSUS-CERT.js) as `ROOT-CENSUS-CERT.js`. It is not a contestant program. The old input's Git blob fingerprint is checked in both runs.
```sh
node FIRST-L-COMMON-QUERY-HOOK.js ROOT-CENSUS-CERT.js FIRST-L-COMMON-QUERY.js > FIRST-L-COMMON-QUERY-ALL-WIDTHS.json
node FIRST-L-COMMON-QUERY-LITERAL.js FIRST-L-COMMON-QUERY-ALL-WIDTHS.json
node AUDIT-FIRST-L-COMMON-QUERY.js ROOT-CENSUS-CERT.js
```
The second command counts all individual targets for two physical queries. The independent script uses ordered shadows and another injection DP.
