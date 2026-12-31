#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
cd "$(dirname "$0")"
sha256sum -c MANIFEST.sha256
bash cold.sh
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
python3 -B root/independent.py > "$T/independent.log"
cmp "$T/independent.log" root/independent.log
echo 'R87 independent literal replay PASS'
