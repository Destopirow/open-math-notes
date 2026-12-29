from pathlib import Path
S=Path('src');D=Path('work');s=(S/'gate.cpp').read_text().replace('#include "bank.cpp"','#include "../src/bank.cpp"')
s=s.replace('struct V{',(S/'id-lookup.inc').read_text()+'\nstruct V{')
s=s.replace('const Act*p=nullptr;\n struct Trial','const Act*p=nullptr;if(auto one=ident(s,F))return memo[key]={(b-1)*mass,(b-1)*mass,one};\n struct Trial')
(D/'gate-opt.cpp').write_text(s);(D/'local-opt.cpp').write_text((S/'local.cpp').read_text().replace('#include "gate.cpp"','#include "gate-opt.cpp"'))
