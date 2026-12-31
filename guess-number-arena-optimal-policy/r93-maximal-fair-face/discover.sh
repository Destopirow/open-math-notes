#!/bin/bash
set -euo pipefail
# Optional numerical search, not used by cold verification; run replay.sh first.
# Writes discovery outputs under work/ only; no scientific output relies on LP tolerance.
export OPENBLAS_NUM_THREADS=1 PYTHONDONTWRITEBYTECODE=1
python3 src/discover.py >work/discover.log
python3 src/tiltfind.py >work/tiltfind.log
