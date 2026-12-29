#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"; root=$PWD; tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
cp -r inputs src "$tmp"/; cd "$tmp"; mkdir work cert
python3 src/prep.py; python3 src/setup.py; python3 src/choose.py
case "${1:-full}" in
signatures) cp "$root"/cert/focus.txt cert/;python3 src/transport.py >cert/native.log;python3 src/direct.py >cert/direct.txt
 for f in native.json native.log A.deploy.json B.deploy.json split.deploy.json direct.txt;do cmp cert/$f "$root"/cert/$f;done;echo 'whole native signatures and literal replay reproduce';exit 0;;
full) ;;
*) echo 'use signatures or full' >&2;exit 2;;
esac
for i in genval wlook redscan greenpass paidfirst cell frontier;do g++ -O3 -march=native -std=c++20 src/$i.cpp -o work/$i;done
work/genval work/z.txt >work/z.wt;work/wlook work/z.txt z 159 >work/parent.bound;cmp work/parent.bound inputs/r62.row0.wlook
work/redscan work/z.txt 147 >cert/RED.txt;work/greenpass work/z.txt 146 >cert/GREEN.txt
cat work/green.surv work/red.surv|work/paidfirst work/z.txt >cert/PAID.txt
work/cell work/z.txt <inputs/focus >cert/focus.txt
work/frontier work/z.txt <work/jobs >cert/frontier.txt
python3 src/transport.py >cert/native.log;python3 src/direct.py >cert/direct.txt;python3 src/conclude.py
for f in GREEN.txt RED.txt PAID.txt focus.txt frontier.txt native.log native.json direct.txt conclusion.json A.deploy.json B.deploy.json split.deploy.json;do cmp cert/$f "$root/cert/$f";done
echo 'Full cold reconstruction passed, including pinned R62 frontier and all selected receipts.'
