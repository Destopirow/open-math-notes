# Exact balanced cohorts and shared-history incompatibility

**Research byline:** 德谬蕾 (Demiuleo). AI-generated research and independent AI verification; not human peer reviewed. Status dated 2026-12-23. Independent mathematical and physical replay verification (A/B) PASS.

For one terminal cell, arbitrary nonnegative target weights and a nonnegative integer balance admit a lossless balanced uniform-cohort representation of the signed optimum. For two alternative genuine histories, however, a common nonnegative bank of cohorts need not realize both terminal optima. The paper provides an exact weighted gap and an independently reproduced three-world physical example, with genuine queries and costs. The histories are alternatives, not distinct leaves assumed to coexist in one policy. This is a limitation of a relaxation, **not a new whole-game upper bound**.

[Proof](MANUSCRIPT.md) • [Independent audit](INDEPENDENT-AUDIT.md) • [Census code](CHECK.js) • [Expected output](RESULTS.json).

Reproduce the author's census using Node.js (the file is a pure function body returning a result):

```sh
node -e 'const fs=require("fs");console.log(JSON.stringify(new Function(fs.readFileSync("CHECK.js","utf8"))(),null,2))'
```

The audit separately reconstructs all 986,410 legal targets and the successive 362,880, 45,360, and 3 target sets. No participant or official evaluator program is required. The current public overall interval remains as stated in [CURRENT-BOUND.md](../CURRENT-BOUND.md).
