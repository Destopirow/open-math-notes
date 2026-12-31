#!/bin/bash
# Optional re-discovery of primal/dual bases after replay.sh. Run in a disposable work copy.
set -euo pipefail
export OPENBLAS_NUM_THREADS=1 PYTHONDONTWRITEBYTECODE=1
g++ -std=c++17 -O3 -w -DDISCOVERY -Iwork/code -Ip86/src -Ip86/src/inherited src/oracle.cpp -o work/oracle
python3 src/discovery.py
python3 src/rationalize.py
python3 src/mixdiscovery.py
