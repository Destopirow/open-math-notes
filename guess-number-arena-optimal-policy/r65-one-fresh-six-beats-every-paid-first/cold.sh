#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p work/71
python src/prep.py
python src/verify.py
for x in profile project arity membership green71 red71;do g++ -O3 -march=native -std=c++17 src/$x.cpp -o work/${x}.bin;done
for w in 1 2 3 4 5 6;do work/profile.bin work/A10 "$w" 0 >work/rc"$w";done
cat work/rc{1,2,3,4,5,6} >work/profiles
for w in 5 6;do work/profile.bin work/A10 "$w" 1 >work/upper"$w";done
work/arity.bin >work/arity.out
work/membership.bin >work/membership.out
mv work/membership.out work/membership
for c in 1 2 3 4 5 6 7 8;do work/green71.bin "$c" work/71/g"$c".sur >work/71/g"$c";done
for w in 7 8 9;do work/red71.bin "$w" >work/71/red"$w";done
python src/sur71.py >work/71/selected
for path in cert/projection/u*.bound;do
 j=$(basename "$path" .bound); j=${j#u}
 awk -v j="$j" '$1==j{for(i=3;i<=NF;i++)print $i}' work/71/sur.data >work/71/u"$j"
 for w in 1 2 3 4 5 6;do work/project.bin work/71/u"$j" "$w" 0;done >work/71/u"$j".bound
done
python src/ref71.py
python src/check.py
python src/literal_checks.py
