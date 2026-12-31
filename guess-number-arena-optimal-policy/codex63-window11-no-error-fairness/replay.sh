#!/bin/bash
set -eu
cd "$1"
export PYTHONUTF8=1 PYTHONDONTWRITEBYTECODE=1 DOTNET_PROCESSOR_COUNT=1 OMP_NUM_THREADS=1 OPENBLAS_NUM_THREADS=1
run(){ printf '\n>>> python %s\n' "$*"; nice -n 10 python "$@"; }
run freeze11.py verify
run seed11.py verify
run face11.py
run model11.py
run trial11.py
run real11.py trial11
run audit11.py trial11
run menu11.py
run real11.py menu11
run menu11.py full
run real11.py wide11
run menuprover11.py
run witness11.py
run pay11.py
run prices11.py trial11
run bridge11.py ac2
run sealcheck11.py
