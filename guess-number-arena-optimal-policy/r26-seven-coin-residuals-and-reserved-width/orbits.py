from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);from itertools import product
read=lambda f:json.loads(f.read_bytes());S=read(R/'next-seven.json');N=read(R/'seven-native.json');out=[];trans=lambda s,p:''.join(p[int(d)]for d in s)
def tree(q,p):
 if q is None:return None
 k,w,kids=q;return [k,trans(w,p),[[trans(t,p),tree(child,p)] for t,child in kids]]
for z in S:
 C=sorted(t for v in z['cells'].values()for t in v);T=set(C);alph='0123456789';groups=defaultdict(list);lens=sorted({len(t)for t in C})
 for d in alph:groups[tuple(sum(len(t)==ell and t.find(d)==pos for t in C) for ell in lens for pos in range(-1,9))].append(d)
 G=[];checked=0
 for h in product(*(permutations(v) for v in groups.values())):
  pi=dict(x for b,a in zip(groups.values(),h) for x in zip(b,a));p=''.join(pi[d] for d in alph);checked+=1
  if {trans(t,p)for t in C}==T:G.append(p)
 orbs=[]
 for d in N:
  if d['n']!=len(C) or d['file'] not in ['repairF-129.json','repairH-129.json','repairF-133.json','repairH-133.json']:continue
  for p in G:
   q=tree(d['plan'],p);sc=rec(C,7,d['M'],q);assert sc==d['signed'];tag,w=q[:2];o={137:'Y',138:'L',139:'R'}.get(tag,'G');c=0 if tag>=137 else tag-128
   def groupsOf(s):
    cells=defaultdict(list)
    for t in C:cells[obs(o,s,c,t)].append(t)
    return sorted(sorted(v)for v in cells.values())
   orbs.append([d['file'],p,q[:2],sc,len(groupsOf(w)),groupsOf(w)==groupsOf(d['plan'][1])])
 out.append(dict(n=len(C),sieve=list(groups.values()),candidates=checked,stabilizer=G,certified=orbs))
assert [len(v['stabilizer']) for v in out]==[2,1,1,1];(R/'digit-orbits.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print(out[0]['certified'])
