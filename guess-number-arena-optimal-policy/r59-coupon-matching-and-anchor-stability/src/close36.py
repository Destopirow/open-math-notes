from rules import *
d=Path(__file__).resolve().parents[1];p=d/'work';j='jeebf00dab641';C=(p/(j+'.in')).read_text().split()[7:];P=collections.defaultdict(list)
for t in C:P[obs(131,'2087',t)].append(t)
records=[]
for line in (d/'cert/rare36.plans').read_text().splitlines():
 ad,n,_,v,z=line.split(maxsplit=4);y,T=list(sorted(P.items()))[int(ad[1:])];v=int(v);z=json.loads(z)
 if len(T)==11:
  assert len({obs(139,'60713524',t) for t in T})==11;z=[139,'60713524',[]];v=22
 assert evalp(T,4,{4,5,6,7,8,9},z)[0]==v;records.append([T[0],z])
z=[131,'2087',records];res=evalp(C,5,{5,6,7,8,9},z);assert res[0]==79
(p/(j+'.closure')).write_text(j+' 36 77 79 '+json.dumps(z,separators=(',',':'))+'\n');print('true 36',res)
