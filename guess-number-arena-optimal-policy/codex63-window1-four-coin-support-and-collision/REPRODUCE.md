# Reproduction

Python 3.10+ (assertions enabled), C++17 and a machine with adequate memory/time. Work in a copy of this release directory. Obtain the predecessor's five R24–R28 folders from the pinned public tree (links in README), including packed data-index and data chunks, and put them under `prior/`. No contestant programs are needed. The three S01 JSON inputs are exact copies of pinned R26 data.

```sh
BASE="$PWD"
(cd s01-uniform-support; python3 front.py > front.new; g++ -O3 -std=c++17 red.cpp -o red; ./red < sample.txt > red.new)
(cd s02-j930-native; python3 replay.py > native.new; cmp native.new native.json; python3 cuts.py > cuts.new; python3 ledger.py "$BASE/prior" > ledger.new)
(cd s03-weighted-paid; python3 overlay.py "$BASE/prior" > overlay.new 2> input.new; python3 ceilings.py > limits.new; g++ -O3 -std=c++17 green.cpp -o green; ./green < input.new > green.new; cmp limits.new limits.txt; cmp green.new green.txt; python3 literal.py)
for d in s04-red-blocks s05-fresh-collision s06-two-closures; do cp s03-weighted-paid/{ceilings.py,atlas.json} "$d/"; done
(cd s04-red-blocks; g++ -O3 -std=c++17 red.cpp -o red; ./red < input.txt > red.new; cmp red.new red.txt; python3 verify.py > witnesses.new; cmp witnesses.new witnesses.json)
(cd s05-fresh-collision; g++ -O3 -std=c++17 front.cpp -o front; ./front < input.txt > front.new; cmp front.new front.txt; python3 check.py)
(cd s06-two-closures; g++ -O3 -std=c++17 children.cpp -o children; ./children < input.txt > bounds.new; cmp bounds.new bounds.txt; python3 check.py)
(cd s07-j4056; ../s06-two-closures/children < input.txt > bounds.new; python3 J4056.py > literal.new)
python3 root-literal.py > root-literal.log
python3 root-aggregate.py > root-aggregate.log
```

S01's two exact output blocks appear in its stage README; S07's bound rows are embedded in J4056.py. Compare those outputs as well. ROOT-STAGES.json records byte-wise comparisons; the new aggregate JSON gives the complete 25-site cap ledger. The last two scripts independently regenerate the actual-path membership, signed witnesses, predecessor overlaps and aggregate, and require the exact prior data. Stage filenames with .new are verified reproduction outputs.
