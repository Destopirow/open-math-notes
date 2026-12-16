# Weighted-majority and digram-path constraints on an archived arena posterior

In the [pinned guess-number arena](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-judge/game.py), consider the following state:
\[
 C=(0413865,0493865,042376518,042376581,042387516),\qquad b=2,\qquad M=\{4,5,6,7,8,9\}.
\]
An independent data-only replay verifies this posterior, used-length mask \(1008\), and balance at byte offset 686174 of the pinned archived tree. It is a **selected** mixed-length example, not a population sample. The fixed original weights are \(w(s)=(9-|s|)!\), hence \(2,2,1,1,1\), with total \(7\).

**Exact offline result.** The maximum raw weighted score at this state is \(4\) (conditional mean \(4/7\)). With fresh \(R\) queries only, the true maximum is \(3\), whereas a relaxation using arbitrary pairs of digram masks gives \(4\). Conversely, awarding credit only to singleton buckets gives the invalid cap \(2\) for actual \(R\) queries.

## Payoff after the next question

A fresh query of length 1, 2 or 3 costs one, so its observed bucket \(D\) has balance one. The exact raw value at that budget is
\[
 H(D)=\max\{0,\ 2\max_{s\in D}w(s)-\textstyle\sum_{s\in D}w(s)\},
 \qquad H(\varnothing)=0.
\]
Immediate correct guess scores 1 and immediate wrong guess scores \(-1\); choosing a maximum-weight target gives the second term. Any further query exhausts credit, but achieving zero is legal by exact identification followed by a correct submission, not an implicit abstention. For example, single-digit \(Y\) queries recover support and ordered-pair \(L\) queries order its distinct digits. A wrong submission still costs \(-1\) at balance zero. An old first question gives at most zero, and direct submission at balance 2 gives at most \(3\cdot2-7=-1\). Therefore only fresh root partitions are relevant, all scored with the same \(H\).

## The exact path model at width 3

A digram \(xy\) has a mask marking the targets that contain it. There are 19 concrete digrams of positive mask; their masks have 12 distinct positive values. For a literal three-digit query \(xyz\), let \(h,g\) be the masks of \(xy,yz\). In a distinct-digit target the two matching digrams use the **same** unique occurrence of the shared \(y\), so both succeed exactly when the trigram succeeds. The response partition therefore consists of the sets neither, exactly one, and both. Widths 1 and 2 give no extra partitions: a length-2 query can be padded by repeating its last digit, with no new hits, and a length-1 response is constant.

The weak relaxation chooses any two mask values, including zero and repeats. The exact path constraint on two positive masks is that **some** concrete arc of the first mask and **some** concrete arc of the second mask overlap in one order or the other (the partitions do not depend on which arc is first). A positive-plus-zero pair is always feasible via an adjacent repeated endpoint; two zero masks are also feasible. Crucially, testing only one arbitrary arc per positive mask is not equivalent. Here \(49\) and \(93\) have the same mask. The pair \(49,38\) cannot be ordered as one path, but \(93,38\) gives the literal query \(938\). The replay computes the compatibility relation with all concrete arcs and verifies the 48 resulting unordered mask pairs against all 1,000 physical length-3 words.

Among at most three buckets, the raw value is at most 4, and it equals 4 only when the **two weight-2 targets are singleton buckets**. To see this, three nonempty buckets have size pattern \(3+1+1\) or \(2+2+1\); a bucket of size at least three contributes zero, while a non-singleton pair contributes 1 only if it is heavy–light with weights \(2,1\). With fewer buckets the cap is no larger. The two hypothetical digrams \(13,86\) give the weak value 4: \(13\) marks only the first heavy target, and \(86\) marks both heavy targets and no light targets.

The true path cap is 3, for the following direct reason. The heavy-target digrams that distinguish one heavy target from the other are \(41,13,49,93\); none occurs in any light target. If the heavy targets occupied singleton buckets, their hit totals would be two distinct values in \(\{0,1,2\}\), and all three light worlds would share the remaining total.
- If the heavy totals are 0 and 1, light worlds would have to match both arcs, contradicting the requirement of a distinguishing arc.
- If the heavy totals are 0 and 2, both arcs would have to be exclusive to the same heavy world. They cannot give the light worlds the required total 1.
- If the heavy totals are 1 and 2, light worlds must match neither. One arc must be heavy-shared and absent from all light worlds; the only such arc is \(86\). The other arc must be one of \(41,13,49,93\). No such arc overlaps \(86\) in either order.

The legal query **R 138** attains 3. Its both-hit bucket contains the first heavy target alone (value 2), its one-hit bucket contains the second heavy target and \(042387516\) (value \(2\cdot2-3=1\)), and its other bucket has value 0. The exact path/literal check separately verifies that singleton-only scoring is capped at 2, while the weak pair \(13,86\) gets 4 even under singleton-only scoring. Thus path compatibility decreases a legitimate upper bound, whereas dropping the majority payoff changes the objective and can give an invalid upper bound.

## All-mode optimum

- **G: 2.** The first two positions \(04\) agree. The third can isolate the first or second heavy world, or distinguish the three light worlds as one bucket from the two heavy worlds. Under \(H\) none does better than 2.
- **Y: 4.** The three light worlds have identical support and are inseparable in this mode. Any bucket containing all three contributes zero; the remaining heavy weight is at most 4. **Y 12** isolates both heavy targets and achieves 4.
- **L: 4.** There cannot be four distinct response values. In length at most 2 this is immediate. For length 3, four values would include 0 and 3. The three query digits would then be distinct and present in one word while absent from another. The only such support difference of size at least three is \(\{1,2,7\}\), present in a light word and absent from \(0493865\). All three light worlds have these digits in the same order \(2,7,1\), so their answers are equal on such queries. Thus at most three buckets occur and the preceding three-bucket calculation bounds the score by 4. **L 21** isolates both heavy targets and achieves 4.
- **R: 3**, as above.

The full value is 4; pruning \(R\) at this specific state is justified under the unchanged weighted objective. No claim is made about the archived policy's continuation value, a new global score/upper bound, or a timed implementation.

## Provenance, reproduction and scope

The public contestant file is pinned to commit \(c017a0d7f6a4fbc340f41c781b0493842b762b58\), 5,519,686 bytes, SHA-256 \(fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c\). The independent extractor verifies the bytes, reads only the compressed tree literal as inert data, and descends to the specified offset. It filters the official secret support through seven ancestor replies. No entrant source is executed, imported, or copied into the proof bundle. The dependency-free independent JavaScript checker separately verifies all legal fresh-mode questions of lengths 1–3 and the weak versus compatible masks, plus the majority arithmetic, without using the archived tree.

Weighted terminal decisions and directed-overlap constraints are standard; compare the [classical de Bruijn graph construction](https://pure.tue.nl/ws/portalfiles/portal/4442708/597473.pdf) and the familiar posterior-response partitions in [Knuth's Mastermind paper](https://www.cs.uni.edu/~wallingf/teaching/cs3530/resources/knuth-mastermind.pdf). The contribution here is the verified, selected mixed-weight example and the controlled comparison of the two interacting constraints under a fixed objective. Exact two-arc compatibility does not extend to arbitrary query width without further consistency constraints. AI-developed and independently checked by an AI reviewer; not peer reviewed.

Run the [independent JavaScript replay](audit-mixed-path-686174.js) with Node.js. The [archive extractor](audit-mixed-path-686174-extract.py) fetches the exact public pinned source (or accepts it on standard input with `--stdin`) and only parses the hashed data payload. See the [audit](AUDIT.md) for what each check establishes.
