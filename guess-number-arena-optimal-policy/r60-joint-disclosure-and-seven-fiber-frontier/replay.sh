#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if [[ -f MANIFEST.sha256 ]]; then sha256sum -c --quiet MANIFEST.sha256; fi
mkdir -p work
python3 src/witness.py
python3 src/channelcheck.py
if [[ ${1:-} == --full ]]; then python3 src/full.py; fi
