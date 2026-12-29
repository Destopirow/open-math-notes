#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
# Keep original immutable receipts; all regeneration in fresh temporary directory.
root=$PWD; t=$(mktemp -d); trap 'rm -rf "$t"' EXIT; cp -r inputs src "$t"; cd "$t"; mkdir work cert
python3 src/prep.py; python3 src/jobs.py; python3 src/trainprep.py
if [ "${1:-full}" = signatures ]; then
  cp "$root"/cert/{*.fit,*.tail,paid.G,paid.R} cert/
  python3 src/select.py; python3 src/closejobs.py; python3 src/deploy.py; cmp cert/native.json "$root/cert/native.json"; echo 'real fixed policies and every signed ledger match'; exit 0
fi
batch_wait(){ for pid in "$@"; do wait "$pid" || exit 1; done; }
pids=()
for pair in 'fit fit' 'tails tails' 'paid paid' 'genval genval' 'wgreenmain wgreen' 'wred wred' 'wlook wlook' 'prmain project' 'aritygreen ag' 'arityred ar' 'high high' 'compact compact'; do
 set -- $pair; g++ -O3 -march=native -std=c++20 src/$1.cpp -o work/$2 & pids+=($!); if [ "${#pids[@]}" = 3 ];then batch_wait "${pids[@]}";pids=();fi
done
batch_wait "${pids[@]}"
pids=(); for tag in split1 split4 A_401 B_401 A_404 B_404; do work/fit "$tag" & pids+=($!); if [ "${#pids[@]}" = 3 ];then batch_wait "${pids[@]}";pids=();fi; done; batch_wait "${pids[@]}"
python3 src/select.py
pids=(); for tag in split1 split4 A_401 B_401 A_404 B_404; do work/tails "$tag" & pids+=($!); if [ "${#pids[@]}" = 3 ];then batch_wait "${pids[@]}";pids=();fi; done; batch_wait "${pids[@]}"
python3 src/closejobs.py; work/paid work/gaps.jobs cert/paid.G G; work/paid work/gaps.jobs cert/paid.R R; python3 src/deploy.py
pids=();for tag in split1 split4 split2 split3; do (
 work/genval work/$tag.txt >work/$tag.wt
 work/wgreen work/$tag.txt work/$tag.wt >cert/$tag.wgreen
 work/wred work/$tag.txt work/$tag.wt >cert/$tag.wred
 case $tag in split1) cut=235;; split4) cut=170;; *) cut=57;; esac
 work/wlook work/$tag.txt "$tag" $cut >cert/$tag.wlook
) & pids+=($!);done; batch_wait "${pids[@]}"
work/project work/split1.txt split1
work/ag work/split1.txt >work/ag.list; work/ar work/split1.txt >work/ar.list
work/high work/split1.txt split1 235 >cert/split1.high
for tag in split5 split6 split7 split8; do work/compact "$tag" >cert/$tag.compact; done
python3 src/summary.py
for f in "$root"/cert/*; do cmp "cert/${f##*/}" "$f"; done; echo 'every selected certificate reproduced byte for byte'
