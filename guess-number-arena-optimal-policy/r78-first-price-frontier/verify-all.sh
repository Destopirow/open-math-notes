#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
bash cold.sh
sha256sum -c EXTRA-PINS.sha256
python3 src/tradeoff.py > cert/tradeoff.log
sha256sum -c EXTRA.sha256
