# Robust sparse activation on physical replies

**德谬蕾.** Developed with AI agents; independently checked by a separate AI agent. Not human peer reviewed.

On the [released ledger](../README.md), lowering only Y6 from 21,686,370 can improve the integer global bound by at most nine, because the Y8 component is already 21,686,361. This note gives a reusable criterion for when a live root group can be certified without tightening every reply. It does not update the global interval.

## Exact certificate

Fix a root family g with a finite family I of genuine assignments of the root to identities. For each assignment i use actual public reply labels r (unreachable labels may have zero contributions), actual remaining funds and paid mask, and a restoration constant H_i. Suppose B_ir upper-bounds every policy's signed contribution for label r. Suppose a stronger certificate U_ire upper-bounds that **same signed objective under contract e**, and the contracts cover every physical next query, with stop handled separately or included in every contract. Its verified bound is C_ir=min(B_ir,max_e U_ire). Any hidden cohorts used to prove U must be summed under the same e before taking max, and the same normalization/debit must be used. The policy may choose e independently after observing different r; there is no shared-e requirement across distinct labels. For a common subset S of reply coordinates, a safe certificate is

 max_i [H_i + sum_r B_ir - sum_{r in S} (B_ir-C_ir)].

Proof: condition the policy on the physical root assignment and then on each revealed r. For r in S its actual next action falls under a covered contract, or the specified stop; subtract the certified gain if any. Sum the signed inequalities; restore once, and only then maximize over genuine root assignments. The formula is exact for this explicitly separable numerical ceiling, not the true policy optimum. No assumptions of label probability uniformity, unseen-type revelation, or cross-label fee sharing.

For an inclusive integer ceiling T in the verifier's own units, define d_i=max(0,H_i+sum B_ir-T), a_ir=B_ir-C_ir>=0. A sufficient and necessary condition **for this numerical proof template** is sum_{r in S} a_ir>=d_i for every i. In particular crossing a groupwise target by a debit computed only at its old maximizing assignment is unsafe. With already available columns, variable-cost uniform activation is ordinary covering by capped gains F(S)=sum_i min(d_i,sum_{r in S}a_ir), a monotone submodular function: adding r gains min(a_ir,remaining deficit) at each i. Accept iff F(S)=sum d_i. Greedy residual gain per positive verification weight reaches feasibility if all columns do; when verification costs are positive and additive and all deficits and gains are integer-valued in the same unit, its cost is at most (1+ln D) times optimal, D=sum_i d_i>0. Proof: with residual R before a choice, diminishing returns gives an available optimal column with gain/cost >=R/OPT; summing cost<=OPT*(R-R')/R gives the classical submodular-cover harmonic bound (see [Wolsey](https://doi.org/10.1007/BF02579435)). Computing all columns just to optimize S can negate the saving; propose S from cheap screens and verify only those columns, or stop when guesses fail. There is also no general submodularity if individual tightenings happen **inside** one response's max over contracts: two hidden cohorts, two contracts, all old entries 1, exact per-cohort columns (0,1),(1,0). Tightening either alone changes max 2 by zero, both give max 1. This counterexample is to the abstract assertion, not a physical game instance.

## Held-fixed real replay, no extra solves

Use the independently verified [Y8 sparse main replay](Y8-SPARSE-SINGLE-REPLY-CONTRACT-MAIN.md), leaving its old 22 active groups unchanged. For the seven new groups, every old group maximum is greater than T=(21686371)*10^6-1; the listed one-column verified maximum is <= T over *all* its genuine assignments. Thus seven group/label activations are minimum among this independently per-group, fixed-price, fixed-baseline proof template on these seven groups: zero cannot pass in any group, and one does in each. We do not claim these labels are uniquely optimal, or minimum work when one physical compiler can be shared across groups. The independent Y8 audit covered all these rows; this note uses that same ledger without another solve. Witness rows (b=baseline maximum; u=certified maximum, both in subpoints; I=number of assignments):

```json
[
  {
    "p": [
      1,
      1,
      1,
      1,
      4
    ],
    "A": [
      4,
      0,
      1
    ],
    "r": 7,
    "I": 35,
    "b": "21688234684447",
    "u": "21661782742231"
  },
  {
    "p": [
      1,
      1,
      1,
      2,
      3
    ],
    "A": [
      1,
      0,
      1
    ],
    "r": 5,
    "I": 210,
    "b": "21688691406400",
    "u": "21686216277693"
  },
  {
    "p": [
      1,
      1,
      1,
      2,
      3
    ],
    "A": [
      1,
      0,
      2
    ],
    "r": 3,
    "I": 105,
    "b": "21687238203786",
    "u": "21686361919964"
  },
  {
    "p": [
      1,
      1,
      1,
      2,
      3
    ],
    "A": [
      2,
      0,
      0
    ],
    "r": 8,
    "I": 140,
    "b": "21688894738589",
    "u": "21682686560979"
  },
  {
    "p": [
      1,
      1,
      2,
      4
    ],
    "A": [
      2,
      1,
      0
    ],
    "r": 3,
    "I": 42,
    "b": "21689056426462",
    "u": "21683201186590"
  },
  {
    "p": [
      1,
      1,
      2,
      4
    ],
    "A": [
      4,
      1,
      1
    ],
    "r": 3,
    "I": 7,
    "b": "21687028509956",
    "u": "21681173270084"
  },
  {
    "p": [
      1,
      1,
      2,
      4
    ],
    "A": [
      4,
      1,
      2
    ],
    "r": 3,
    "I": 7,
    "b": "21687028509956",
    "u": "21681173270084"
  }
]
```

This completes 546 assignment/label activations instead of 4,914 for all nine labels of these seven groups, or 19,656 vs 176,904 dense assignment/label/contract slots (36 contracts, including slots for labels with zero mass). The unchanged old 22 contribute 14,301 such assignment/label slots in either method. Total 14,847 vs 19,215: 22.73% fewer dense slots across all 29 active groups, not nine times fewer overall; actual cache reuse/profile generation/run time not inferred. Inactive 448 groups and their ordinary calculations are not counted. The stopped Y6 experiment does not validate any competitor score or modify any public claim.

Next falsifiable gate: apply the same cover criterion to a ledger with a strategically material gap; require a fixed restored threshold below both its controller and the next challenger, and an exact candidate assignment table before invoking a new expensive contract. If a tight assignment has deficit exceeding the sum of legal certified gains, it rigorously blocks this template at that threshold.

## Scope of the independent check
The check verified the exact covering equivalence for this fixed signed numerical template, the absence of that additivity inside one reply's contract maximum, and the slot counts. Integer deficits alone do not suffice for the displayed greedy approximation factor; the public proof uses the common integer-unit hypothesis. The example uses certified integer subpoints, and slot counts do not measure runtime or the strength of the actual best strategy.
