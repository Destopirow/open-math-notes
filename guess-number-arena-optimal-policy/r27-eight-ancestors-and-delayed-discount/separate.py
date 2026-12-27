from pathlib import Path
import os,json,subprocess
from collections import defaultdict
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'))
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
J=lambda f:json.loads(f.read_bytes());O=J(RR/'records/reserve-input.json');z=next(z for z in O if z['j']==3005);C=z['C'];a=['G','0898',2];cells=defaultdict(list)
for t in C:cells[obs(*a,t)].append(t)
src=(P/'first-stock.cpp').read_text();s=src.index('void feed(');e=src.index('void lr(')
src=src[:s]+r"""void feed(char m,int k,int c,const int*labs,long long mult=1){U a[2]={};for(int i=0;i<n;i++){int z=labs[i];U b=1ull<<(z%64);if(a[z/64]&b)return;a[z/64]|=b;}cout<<"SEP "<<m<<" "<<word<<" "<<c<<"\n"<<flush;exit(0);}
"""+src[e:];src=src.replace('assert(literal==f.raw);','');(P/'separate.cpp').write_text(src);subprocess.run(['g++','-O3','-std=c++17',str(P/'separate.cpp'),'-o',str(P/'separate')],check=True)
children=[];recp=[];stock=z['M']|1<<4;assert stock==880
for y,H in sorted(cells.items()):
 raw=f"{len(H)} {stock} G 0 0\n"+' '.join(H)+'\n';out=subprocess.check_output([str(P/'separate')],input=raw,text=True);s=out.splitlines()[-1].split();assert s[0]=='SEP';_,o,q,c=s;c=int(c);assert not(stock>>len(q)&1);assert len({obs(o,q,c,t)for t in H})==len(H);tag={'Y':137,'R':139,'L':138}.get(o,128+c)
 children.append([H[0],[tag,q,[]]]);recp.append([list(y),len(H),sum(map(weight,H)),o,q,c])
plan=[130,'0898',children];sc=rec(sorted(C),6,864,plan);assert sc==[140,32,0,0]
base=next(q for q in J(RR/'records/seven-native.json') if q['n']==133 and q['signed'][0]==593)
orig=base['plan'];assert orig[:2]==[130,'026154'];y=tuple(z['y']);out=[*orig[:2],[[t,p] for t,p in orig[2] if obs('G','026154',2,t)!=y]+[[C[0],plan]]];v=rec(sorted(base['C']),7,base['M'],out);assert v==[595,133,0,0]
(R/'reserve-seven.json').write_text(json.dumps(dict(n=133,M=base['M'],v=595,plan=out,subset=sc,separators=recp),separators=(',',':'))+'\n')
print('SEPARATORS',recp,'REAL',v)
