#!/usr/bin/env bash
set -euo pipefail
for n in roots paid-cells; do gzip -9n -c work/"$n".tsv > cert/"$n".tsv.gz; done
for n in rough front low4a low4b low4c low4d deletion-b deletion-c deletion-d; do cp work/"$n".tsv cert/"$n".tsv; done
sha256sum work/high.tsv work/obligations.tsv >cert/large-scratch-hashes.txt

