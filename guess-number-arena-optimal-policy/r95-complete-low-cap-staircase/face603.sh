#!/bin/bash
set -euo pipefail;export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
export R95_BUNDLE="$(cd "$(dirname "$0")" &&pwd)"
O="$(cd "${1:?cold replay directory}" &&pwd)";export R95_OUT="$O/out";cd "$O/parent";test -x work/independent95
python3 "$R95_BUNDLE/src/face603.py" >"$O/out/face603.log"
(cd "$O/out";sha256sum * >../out.sha256)
