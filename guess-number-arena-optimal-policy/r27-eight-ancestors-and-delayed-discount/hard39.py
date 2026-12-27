from pathlib import Path
import json,os,subprocess
P=Path(__file__).resolve().parent;R=P/'records';B=Path(os.environ.get('R25','guess-audit-relay5/r25'));C=(B/'six-39.txt').read_text().split()[5:];q='54076';H=[t for t in C if sum(q[i:i+2]in t for i in range(4))==1 and all(q[i:i+3]not in t for i in range(3))];assert len(H)==16 and all(len(s)==9 for s in H)
(R/'paid16.in').write_text('16\n'+' '.join(H)+'\n');src=(P/'physical39.cpp').read_text();at='auto v=e.val(e.all,5,a);cout';assert at in src;src=src.replace(at,'int fu=0;for(int k:e.widths)for(auto&r:e.bank[k]){int u=0;for(M s:r.p)u+=e.val(s,4,a^(1<<k)).hi;fu=max(fu,u);}cerr<<"FRESHUP "<<fu<<"\\n";auto v=e.val(e.all,5,a);cout');(P/'fresh16.cpp').write_text(src)
subprocess.run(['g++','-O3','-std=c++17',str(P/'fresh16.cpp'),'-o',str(P/'fresh16')],check=True);f=subprocess.run([str(P/'fresh16')],input='16 992\n'+' '.join(H),text=True,capture_output=True,check=True);(R/'fresh16.txt').write_text(f.stderr.strip()+'\n'+f.stdout)
subprocess.run(['g++','-O3','-std=c++17',str(P/'paid16.cpp'),'-o',str(P/'paid16')],check=True)
with open(R/'paid16.in')as inp,open(R/'paid16.txt','w')as out:subprocess.run([str(P/'paid16')],stdin=inp,stdout=out,check=True)
