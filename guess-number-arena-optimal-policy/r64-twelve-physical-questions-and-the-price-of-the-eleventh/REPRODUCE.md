# Reproduction

On a little-endian Linux host with Python 3.10+, Bash, g++ (C++17), coreutils, standard libraries, roughly 300 MB temporary disk space and 0.5 GB available RAM, use:

    sha256sum -c MANIFEST.sha256
    bash cold.sh

No network or project checkout is needed. The script compiles into a newly made temporary directory, regenerates complete named posteriors and raw fresh physical catalogues, and compares **all** regenerated certificates byte for byte. The raw 17,530,880-byte-per-catalogue coverage streams, compressed partitions, and native binaries are reconstructible scratch, not trusted inputs. A full run ends with “R64 full cold reconstruction: every certificate reproduced byte for byte.”

File key:
* branches.txt contains the unchanged whole-sibling input table. A11/A12/A13 correspond to (3,2)/(4,0)/(4,1), not target-selected children. .catalog rows show width / literal actions / named partition classes then raw arity counts.
* .front F rows: partition index, operator, representative, certified upper, multiplicity. D bins contain classes and raw actions by upper; only the near frontier is refined to exact second-singleton mass. .eq lists first roots, terminal masks and, for each nonsingle parent response, bitmask/name count/mass/max second singleton mass/count of candidate and successful second classes/one feasible literal second plus third separators. .matches lists all physical aliases of all survivor classes, not all optima.
* .menu: M root-id/op/word, available-width bitmask (bit w for width w), min second words, number of nonsingle replies, number of eligible second partition representatives, followed by op:word:coverage witnesses. Rows only for feasible optimal-value retentions; counterfactual depleted stocks cannot be assumed reached by the real prefix. The A11.paid exception file gives unique extended words and a histogram of weighted singletons across actual exceptional reads/cuts.
* J6756/J9110/J9122/J19724: unrestricted literal cross-parent cover results for A11 LCS41327/LCS87024/LCS87042/RED134082, respectively, with forced A12/A13 firsts. The small integer masks index actual nonsingle first replies, in order of first appearance in sorted target order, parents concatenated 11/12/13. Discount.txt supplies the common 11-RED-word lower witness (actual filename discount.txt); its mask can also cover one specified cell at deficit one. The signed interpreter chooses a covered word using observed replies only.
* A/B.deploy.json and A/B.11words.json are complete deployable physical continuations, with representatives identifying observation branches, not secret-dependent choices. signed.json lists all per-name differences and entire before/after ledger hashes; signed.log summarizes them. direct.txt verifies two previous and four new full signatures with a separate author-side evaluator. Comparing archives is not independent mathematical review.
