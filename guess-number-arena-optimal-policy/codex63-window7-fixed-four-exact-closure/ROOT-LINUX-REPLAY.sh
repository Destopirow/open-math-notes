#!/bin/bash
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd)
cd "$ROOT/replay"
export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1 DOTNET_PROCESSOR_COUNT=1 DOTNET_TieredCompilation=0 DOTNET_CLI_HOME="$ROOT" PYTHONUTF8=1 PYTHONDONTWRITEBYTECODE=1
DOTNET="$ROOT/sdk/dotnet"
CSC="$ROOT/sdk/sdk/10.0.405/Roslyn/bincore/csc.dll"
REF="$ROOT/sdk/packs/Microsoft.NETCore.App.Ref/10.0.16/ref/net10.0"
refs=(); for f in "$REF"/*.dll; do refs+=("/r:$f"); done
stage(){ printf '\n=== %s %s ===\n' "$(date -u +%FT%TZ)" "$*"; "$@"; }
run(){ local outfile="$1"; shift; printf '\n=== %s %s > %s ===\n' "$(date -u +%FT%TZ)" "$*" "$outfile"; "$@" > "$outfile.tmp"; mv "$outfile.tmp" "$outfile"; printf 'DONE %s %s\n' "$(date -u +%FT%TZ)" "$outfile"; }
stage python verify.py
stage python lists7.py
stage python wide_input.py emit
stage python forge7.py
for n in Joint PayGreen Supply Finish Larger HighPivot HighDeck Witness; do
 src=("$n.cs")
 case "$n" in Witness) src+=(Menus.cs);; Finish) src+=(Gap.cs Joint.cs /main:Pivot /define:SINGLE);; esac
 stage "$DOTNET" "$CSC" /noconfig /nologo /optimize+ /parallel- /nostdlib /target:exe "/out:$n.dll" "${refs[@]}" "${src[@]}"
 printf '{"runtimeOptions":{"tfm":"net10.0","framework":{"name":"Microsoft.NETCore.App","version":"10.0.16"}}}\n' > "$n.runtimeconfig.json"
done
run lcd.supply "$DOTNET" Supply.dll lcd.txt lcd.q
run baseG.out "$DOTNET" PayGreen.dll baseG.sub
run baseR.out "$DOTNET" Joint.dll baseR.sub red single
run r557.out "$DOTNET" Joint.dll r557.txt red full
run middleG.out "$DOTNET" PayGreen.dll middleG.sub
run refine.out "$DOTNET" Finish.dll refineR.sub refineR.lim 1650000 0
stage python policies.py later baseG baseR middleG refine
for m in 4 5; do
 t="w$m"
 run "$t.g" "$DOTNET" Larger.dll "$t.txt" green full "$t.q"
 run "$t.r" "$DOTNET" HighPivot.dll "$t.txt" "$t.q" 1900000 0
 run "$t.deck" "$DOTNET" HighDeck.dll "$t.txt" "$t.ids"
 stage python bigstage.py "$m"
done
stage python batch.py
for t in one two; do
 run "$t.g" "$DOTNET" PayGreen.dll "$t.sub"
 stage python batch.py "$t"
 n=60000; [[ $t == two ]] && n=64000
 run "$t.r" "$DOTNET" Finish.dll "$t.sub" "$t.floor" "$n" 0
done
run retry.r "$DOTNET" HighPivot.dll retry.txt retry.q 8500000 0
stage python tail7.py
run tail.r "$DOTNET" Finish.dll tail.sub tail.floor 2400000 0
for ext in sub floor g yl; do grep '^7650 ' "tail.$ext" > "last.$ext"; done
run last.r "$DOTNET" Finish.dll last.sub last.floor 30000000 0
stage python witness7.py emit
run decisions.txt "$DOTNET" Witness.dll
stage python witness7.py
stage python lc_caps.py
stage python mistakes.py
stage python ledger7.py
stage python audit7.py
stage python - <<'PY'
from pathlib import Path
import json,hashlib
A=Path('../archive/research/frozen/codex63-local-B7-20261230')
for f in ('summary.json','ledger.jsonl','policies.jsonl','lcd.jsonl','risk7.json','competition.jsonl'):
 a=A/f;b=Path(f)
 aa=a.read_bytes();bb=b.read_bytes()
 print(f,hashlib.sha256(aa).hexdigest(),hashlib.sha256(bb).hexdigest())
 if aa!=bb:
  if aa.replace(b'\r\n',b'\n')==bb.replace(b'\r\n',b'\n'):print('CRLF-only')
  else:
   if f.endswith('.jsonl'):x=[json.loads(s)for s in a.read_text().splitlines()];y=[json.loads(s)for s in b.read_text().splitlines()]
   else:x=json.loads(a.read_text());y=json.loads(b.read_text())
   assert x==y, f
   print('semantic equality')
print('ALL RESULT FILES VERIFIED')
PY
echo "REPLAY COMPLETE $(date -u +%FT%TZ)"
