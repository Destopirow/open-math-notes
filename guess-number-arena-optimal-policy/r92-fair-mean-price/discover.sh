#!/bin/bash
set -euo pipefail
# Optional discovery. Run replay.sh first in a WORKING COPY; the verifier does not need SciPy or SymPy.
export OPENBLAS_NUM_THREADS=1
g++ -DDISCOVERY -w -std=c++17 -O3 -Iwork/code -Ip86/src -Ip86/src/inherited p91/src/oracle.cpp -o work/oracle
python3 src/find2.py
