# Reproduce without any contestant entry point

Use offline Node v24.24.0, standard Python 3, C++17 with optimization. Preserve zero-padded numeric strings. Node stock collation LANG=C.UTF-8. All solver code here is independently authored research/verification code; it runs neither an original competitor nor the contest. First validate/unpack exact immutable text records:
```sh
python3 "$D/unpack.py" --verify-only
python3 "$D/unpack.py"
python3 "$D/check-stored.py"
```
Here D is this extracted directory. From a common work directory export ROOT, R17, R18, R19, R20, R22, R23, TREE as in [R23/REPRODUCE.md](../r23-fee-feedback-and-hereditary-width-rescue/REPRODUCE.md); use absolute paths. R23 public commit 28bbba7054fa356db1aaabf22b0d75da7f565f0d, manifest 8e52b1c7019ff6d2f012ee80c1930d5373fcb020; R22 public 1b4f94fd579f31447761626273ee1347a130c3e0 manifest a21922a1a5a7e4ec15f9eb2b654759170ed44e01. Public R19 68088293b5eb25a17337aef5a8b57fc4a75dd9a0 decodes registry math. TREE=$ROOT/tree.bin is inert, 7,221,932 bytes, SHA-256 5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4. ROOT/r10 stores earlier authenticated original ledger parts. No Internet at reproduction time. Set R10N=$D/sources/native4.cjs; the traversal rejects nonmatching Git hashes. The public predecessor loader additionally expects R19 dependencies as documented there.

### Five coins: source → physical rows → two decision recursions → native signed tests
```sh
node "$D/regenerate5.cjs"
export INDEX10="$D/derived5/F.json" RAW10="$D/derived5/native4.json"
node "$D/small5.cjs"; node "$D/harvest5.cjs"
python3 "$D/roles5.py"; python3 "$D/search5-input.py"
g++ -O3 -std=c++17 "$D/search5.cpp" -o /tmp/r24s
/tmp/r24s <"$D/search5.in" >"$D/search5.out"
g++ -O3 -std=c++17 "$D/small5-dp.cpp" -o /tmp/r24d
g++ -O3 -std=c++17 "$D/cross5.cpp" -o /tmp/r24c
for i in 0 1; do
 /tmp/r24d "$i" 2 <"$D/small5-classes.tsv" >"$D/dp-lane$i.jsonl"
 awk -v i="$i" '$1 % 2 == i' "$D/small5-classes.tsv" | /tmp/r24c >"$D/cross5-$i.jsonl"
done
python3 "$D/verify5.py" --cross; python3 "$D/five-aggregate.py"
node "$D/prefix5.cjs"; node "$D/affine5.cjs"; python3 "$D/final5.py"
node "$D/prefix5.cjs" --final; node "$D/affine5.cjs" --final
node "$D/trie5.cjs" --final
node "$D/next6.cjs"; node "$D/b6-held.cjs"; node "$D/run.cjs" 0 scout6 --check
```
These command lines write generated copies inside D: use a separate working checkout, not the immutable reference tree. Use the data-index raw hashes to compare. A five-only quick test is the full C++-independent Python literal partition/recursion pass `verify5.py --cross` followed by `trie5.cjs --final`.

### Four coins and global paid inventory
The stage checker compares the whole serialized record byte-for-byte. Avoid many simultaneous bulk node processes. The original all-subset memo can consume excessive space on J1633,5924,2000. We use an uncapped alternate-seam literal BigInt price with a capped cache and an exact counted-mass-profile wastebasket on those three equal-mass hosts, not a capped action space. Each seed is feasible, each retained cell receives an exact real two-coin optimum, and the reported winning policy is replayed in native roles. For all stages the proofs permit an arbitrary named subset: use BigInt or independent two-limb helpers, not signed single-word JS bit shifts at indices 32–34.
```sh
node "$D/entrances.cjs"; node "$D/next36.cjs" --check; node "$D/padding.cjs" --check
for j in 83 207 322 1012 1633 1844 2000 4190 5278 5757 5790 5924 7500 7817 10412; do
 case "$j" in 1633|2000|5924) p=rescue-paid ;; *) p=paid ;; esac
 node "$D/run.cjs" "$j" "$p" --check
 for s in agenda front width;do node "$D/run.cjs" "$j" "$s" --check;done
done
for j in 4190 5278 5790;do node "$D/run.cjs" "$j" paid-independent --check;done
node "$D/run.cjs" 4190 unheld-fresh --check
for v in 42 43;do
 node "$D/run.cjs" 9480 "r23-$v" --check
 node "$D/run.cjs" 9480 "literal-$v" --check
 for o in Y G R L;do for a in n y;do
  flags=""; [ "$v" = 42 ] && flags="$flags --cut42"; [ "$a" = y ] && flags="$flags --alt"
  node "$D/run.cjs" 9480 rank-cut "$o" all $flags --check
 done;done
done
node "$D/run.cjs" 9480 price-menu --check
node "$D/sites4.cjs"; node "$D/check-union.cjs"; python3 "$D/joint-independent.py"
```
Optional full opposite-seam terminal rechecks: run stage `bills` for a host, making D/logs first (remove its ready-bills log only in a scratch copy if a completely cold pass is desired). Four 12-row slices (`uncap 0 12`, `12 12`, `24 12`, `36 12`) form the 48-row uncapped J1633 audit; the merge-bills stage checks physical mask and matching price at each original index without skipping any slot. For other single-batch uncapped receipt files, e.g. J1844, use `uncap 0 1000` followed by `merge-bills`. AUTHOR-RECEIPTS enumerates exactly which full alternate reviews the author completed, rather than silently extrapolating sampled checks. Multi-hour means of optimizing this verifier are not evidence of a game implementation meeting a 600-s contest cap.

### Independent literal root passes
After authenticated unpacking and the prior regeneration steps:
```sh
mkdir -p "$D/root-runs"
g++ -O3 -std=c++17 "$D/root-small5.cpp" -o /tmp/r24-root-small
for i in 0 1; do /tmp/r24-root-small "$i" 2 <"$D/small5-classes.tsv" >"$D/root-runs/root-corrected5-$i.out"; done
python3 "$D/root-small5-compare.py"
python3 "$D/root-front24-input.py" >"$D/root-front24.in"
g++ -O3 -std=c++17 "$D/root-front24.cpp" -o /tmp/r24-root-front
for i in 0 1; do /tmp/r24-root-front "$i" 2 <"$D/root-front24.in"; done
while read j a n; do node "$D/run.cjs" "$j" uncap "$a" "$n"; done <"$D/root-bill-chunks.tsv"
```
For each uncapped slice compare the generated records/uncap-A-N-J.json array with precisely the slice A:A+N of records/bills-J.json. The complete root receipts contain those exact comparisons. No omitted tail or sampling is counted as full coverage.
