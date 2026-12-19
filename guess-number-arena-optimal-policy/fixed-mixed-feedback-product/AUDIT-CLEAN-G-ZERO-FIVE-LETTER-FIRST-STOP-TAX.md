# Independent mathematical audit — five-letter first-stop correction

Byline: 德谬蕾. Separate AI audit of the [technical note](CLEAN-G-ZERO-FIVE-LETTER-FIRST-STOP-TAX.md), not human peer review.

## 核验结论
PASS limited to the fixed actual root G012345678/cut4 and its true zero reply, with the positive continuation L/R alphabet **01234 only**. Independent static generation of 986410 actual targets gives 405845 in the zero fibre and mass 2293839. The initial G uses width9 fresh, leaving true b=9, mask{9}. After one actual inquiry balance is ≤8 and after a second ≤7 (not equal on all paths: reused widths may cost two). The calculation grants these optimistic balances and does not require the player to ask twice if its actual first reply permits better stopping.

At a fixed first physical L/R word, a genuine reply fibre F consists of whole run signatures. Every strategy that continues positively after the first real reply pays once again; after that, each signature remains indistinguishable by any allowed question and is worth at most V_i=max(0,8c_i−W_i) for its one signed guess or legal zero. This future-oracle upper does not reveal the signature to the actual strategy. A signed immediate guess on F is at most 9 max c_i−ΣW_i. Combining by max, not addition, gives ΣV_i+max(0,9 max c_i−Σ(W_i+V_i)). The excess is at most max c_i because W_i+V_i≥8c_i for the maximizing signature. Sum these terms only over the actual first labels; partition signs, totals, and stopping are not double-counted. No-query root-zero stop is 1334961. Zero means legitimate burn to zero and active exact submission afterwards; it is not treating wrong guesses as free.

L coverage: every nonempty support S of a literal width1..9 word in five digits appears among 31 supports; order/repetition matter to actual L but not to this envelope. Response0 exactly means no supported digit in the target; response1 necessarily includes every signature with exactly one supported digit because target digits are distinct; these are valid compulsory charges. A nonzero response has maximum weight 40320 from the length-one eligibility if possible, tightened to 5040 when S={1} as digit 1 is forbidden at length 1; any r≥2 requires length ≥r and at most |S| distinct matched positions. Thus sum max residual allowances for r=2,…,|S| is at most 5040+720+120+24=5904.

R coverage: for a physical word, including repeats, mark each adjacent literal pair whose ordered pair occurs in the target. An h-window matches iff all its h−1 marks are consecutive hits, since a shared middle digit has only one position in the distinct-digit target. Closed blocks of j marks have contributions max(0,j−h+2) to counts at length h, valid including duplicate physical occurrences. A marked block with j edges contains j+1 distinct B digits, so j≤4; the nonempty block-length multiset partitions an integer in 1…8 into parts ≤4. The coefficients p(0…8) of ∏_{j=1}^4(1−x^j)^−1 are (1,1,2,3,5,6,9,11,15), sum p(1…8)=52. This is a safe upper on nonzero tuples, not an enumerated set of attainable replies for a common literal word. Each positive tuple needs length≥2 and weight≤5040. Width1 returns an empty tuple, with no unary hit. Signatures with no run of length≥2 necessarily feed the all-zero R tuple; independently verified their compulsory W+V charges exceed 9·362880 for each checked alphabet.

Independent full enumeration (not execution of author code), explicit run grouping and all 31 support subsets reproduce:

B | signatures | old cap | twice-debit core including outside | max L excess | max R excess | whole
---|---:|---:|---:|---:|---:|---:
01234 | 3058 | 15604140 | 15071853 | 368784 | 262080 | 15440637
01589 | 2275 | 15989937 | 15398607 | 368784 | 262080 | 15767391
02469 | 2774 | 16119658 | 15515635 | 368784 | 262080 | 15884419

All other root replies are granted perfect b9 score 9(3628800−2293839)=12014649; no claim their scores are attainable. For 01234 only, 15442046−15440637=1409 versus the previously certified benchmark (inherited comparator, not rebuilt in this audit). The other two rows remain unresolved by this bound; no relabeling transfer is valid. Only written static rules and marked team mathematical fixtures used, no entrant, judge, PLAN or files of uncertain provenance.

## 可拓展项
The first-stop excess is a certificate atop a conditional future oracle, not the value of an actual literal R/L. A narrower positive first-reply envelope could help other alphabets, but simply matching five-letter size or fewer signatures proves nothing. This result is neither a runtime measurement nor a global game upper.
