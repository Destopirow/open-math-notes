# Offline reproducibility

Standard Python 3, Node 24, and C++17. Use a fresh writable copy of this exact directory, not the repository's immutable reference tree. No network, participant package, submission entry point or paid service is needed after obtaining the authenticated static dependencies. In command lines D is the absolute R25 working directory, ROOT the absolute R10–R23 audit checkout, R24 the unpacked public R24 predecessor directory (d72f8662; manifest f6c4e7804ab5e39f11cc1820208ef60df04d7e79). Set R23 to the public R23 directory at 28bbba7054fa356db1aaabf22b0d75da7f565f0d and R22 to its public predecessor as documented in R23. Create D/logs and D/records. Export R17,R18,R19,R20,R22,R23,TREE as in the pinned R24/R23 respective REPRODUCE files. For all simulations keep leading-zero numeric strings as strings.

1. `python3 "$D/unpack.py" --verify-only; python3 "$D/unpack.py"; python3 "$D/check-package.py"`. Manifest checks Git blob, SHA256 and bytes, payload checks each restored individual item. `python3 "$D/inputs.py"` checks the four R10 asset hashes, frozen R24 manifest/data-index and actual parent records. `node "$D/entrances.cjs"` must say 31 and 51. Restore only the author-written R10 traversal; it explicitly checks its Git blob 7d0685fdc3bd53919ede6c1c82b9d97bee258cd0. R23 loader manifest hash 8e52b1c7019ff6d2f012ee80c1930d5373fcb020 validates the inherited engines.
2. Compile the programs as separate binaries: `for f in stock6 held look6 fast6 cut-upper cut-paid isolation-upper window-upper threat-upper paid-filter;do g++ -O3 -std=c++17 "$D/$f.cpp" -o "/tmp/r25-$f";done`. Each takes one provided four-line-or-less native text input. The only data passed at the start are the true original names, spent mask and held word. Most studies do not need the huge unrestricted solver on 39 names. The following are the exact main author checks:
```sh
/tmp/r25-stock6 < "$D/six-18.txt" > "$D/records/six-18.out"
for n in 27 31 39; do /tmp/r25-held held < "$D/six-$n.txt" > "$D/records/held-$n.txt"; done
/tmp/r25-look6 95 < "$D/six-27.txt" > "$D/records/look-27.txt"
/tmp/r25-fast6 128 6 < "$D/six-31.txt" > "$D/records/fast6-31.txt"
/tmp/r25-fast6 128 0 < "$D/six-31.txt" > "$D/records/fast-31.txt"
/tmp/r25-cut-upper 90 < "$D/six-18.txt"
/tmp/r25-cut-paid 98 95 < "$D/six-27.txt"
/tmp/r25-isolation-upper 130 119 < "$D/six-31.txt"
/tmp/r25-isolation-upper 129 119 < "$D/six-31.txt" # exit 2: exactly one width-four row still survives
/tmp/r25-window-upper 42 42 5 < "$D/six-16.txt"
python3 "$D/winner31.py"
```
The second command-line number in the last cut drivers is a **separately certified** paid-first bound, not a free assumption. Check those before accepting ceilings. Optional deeper unresolved experiment, with a depth cap to avoid unbounded memory, `/tmp/r25-threat-upper 134 135 6 2 < "$D/six-39.txt"`: it reports the completed 804 survivors/max 142. Passing an additional argument prints them all at level two. It is expected to exit 2 (open interval); the caveat about the movable paid ceiling is in NEXT.md. The published file records only completed horizons and not a failed deeper search.
3. All typed fee/rank tasks are routed by the same authenticated loader. From the common work directory use:
```sh
node "$D/run.cjs" 9479 rescue-paid; node "$D/run.cjs" 9479 agenda
for z in 45 46; do node "$D/run.cjs" 9479 portfolio-36 "$z"; node "$D/run.cjs" 9479 literal36 "$z"; done
for op in Y L G R; do
  if [ "$op" = G ]; then cuts='1 2 3 4 5 6 7 8'; else cuts=all; fi
  for c in $cuts; do
    node "$D/run.cjs" 9479 one-slot-rank 46 "$op" "$c"
    for alt in '' '--alt'; do
      node "$D/run.cjs" 9479 one-slot-rank 45 "$op" "$c" $alt
      node "$D/run.cjs" 27 paid6-rank 27 "$op" "$c" 15 $alt
    done
    node "$D/run.cjs" 16 paid6-rank 16 "$op" "$c" 11
  done
done
for op in G R L; do
  case $op in G) cs='1 2 3 4 5 6 7 8';; R) cs='0 1 2 3 4 5 6 7 8 9';; L) cs=0;; esac
  for c in $cs; do for alt in '' '--alt'; do
    if [ "$op" != L ]; then node "$D/run.cjs" 31 rank31 31 "$op" "$c" $alt; fi
    node "$D/run.cjs" 39 paidiso 39 "$op" "$c" $alt
  done; done
done
/tmp/r25-paid-filter "$D/paid39-eligible.txt" < "$D/six-39.txt"
python3 "$D/check-ranks.py"
node "$D/run.cjs" 9479 cover36; node "$D/run.cjs" 9479 freshOne36
```
The query list passed to paid-filter is independently checked for every physical multiplicity against the opposite-seam authenticated input. R center digits correspond to different positions on opposite seams: compare the whole R histogram after summing all ten, not the two bins labelled 0.
4. For each class **actually claimed in summary.json**, use its `tasks.tsv` paid route, then `agenda`, `front` and `width` via `node "$D/run.cjs" J stage`. Use `bills` to regenerate listed uncapped bills. Each stage writes its byte/hash receipt; `--check` compares most outputs in place. `bills` may reuse the log of individually completed gates, so remove/recreate that log only in a new scratch checkout for a cold audit. The fast reader stores the full 36-name typed multiplicity and full mask; its optional separation "limbs" are sample diagnostics, not the proof of coverage.
5. Run `node "$D/ledger6.cjs"; python3 "$D/native-six.py"`. For a complete shell `node "$D/sites4.cjs"`; for a partial snapshot invoke `PARTIAL=1 node "$D/sites4.cjs"` in the restored directory (only fully priced and physically checked hosts are claimed). Then `python3 "$D/tariff-native.py"; python3 "$D/union25.py"; python3 "$D/next7.py"; node "$D/next37.cjs"`. Every game singleton is physically scored rather than counted as a win by convention; at nonprofitable early leaves the zero-coin solver must legally reconstruct each individual target. The single-word portfolio replays have an additional positive-debit vocabulary check before exhaustion.
6. `summarize.py` / `write-notes.py` construct the numerical summaries; set PARTIAL=1 exactly when the metadata says partial. `author-receipts.py` expects the cold stdout logs with their RECEIPT lines. Github core input SHAs are in inputs.py; output byte hashes in data-index and MANIFEST. If tie-breaking or locale changes an equally good physical representative, compare all labelled partitions and the signed native payoff before declaring equivalence.

7. Independent root audit, different literal physical implementations, after restoring the package:

```sh
python3 "$D/root-native25.py"
g++ -O3 -std=c++17 "$D/root-six-grammar.cpp" -o /tmp/r25-root-grammar
for n in 18 27 31; do /tmp/r25-root-grammar < "$D/six-$n.txt"; done
python3 "$D/root-front36-input.py" > /tmp/r25-root-front.in
g++ -O3 -std=c++17 "$D/root-front36.cpp" -o /tmp/r25-root-front
for lane in 0 1; do /tmp/r25-root-front "$lane" 2 < /tmp/r25-root-front.in; done
while read j route; do for stage in "$route" agenda front width; do node --max-old-space-size=3200 "$D/run.cjs" "$j" "$stage" --check || exit 1; done; done < "$D/root-claimed.tsv"
while read -r key args; do node "$D/run.cjs" $args --check || exit 1; done < "$D/root-rank-tasks.tsv"
while read j a n; do node "$D/run.cjs" "$j" uncap "$a" "$n" || exit 1; done < "$D/root-bill-chunks.tsv"
```
The independent bill-slice checker compares each regenerated JSON slice exactly against the original stored list; all 76 bills were covered. Keep the failed low-heap receipt distinct from the successful retry.
