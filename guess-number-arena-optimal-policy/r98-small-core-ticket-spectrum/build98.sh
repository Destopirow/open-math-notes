#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
B="$(cd "$(dirname "$0")"&&pwd)";P="$(cd "$1"&&pwd)";O="$(cd "$2"&&pwd)"
mkdir "$O/out";cd "$P/parent/p94"
python3 "$B/src/check.py" "$B" "$O/out"
python3 "$B/src/independent.py" "$O/out"
g++ -std=c++17 -O3 "$B/src/spectrum.cpp" -o "$O/spectrum"
python3 "$B/src/verify.py" "$O/spectrum" "$O/out"
python3 "$B/src/frontier.py" "$B" "$O/out" "$P"
(cd "$O/out";sha256sum * >../out.sha256)
