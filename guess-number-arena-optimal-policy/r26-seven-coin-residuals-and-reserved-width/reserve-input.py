from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);d=json.loads((R/'expanded-133.json').read_bytes());tag,q,kids=d['plan'];ctx=json.loads((R/'next-seven.json').read_bytes())[1];C=sorted(t for v in ctx['cells'].values()for t in v);g=defaultdict(list);y=lambda t:obs('G',q,tag-128,t);sub={y(t):p for t,p in kids};M=ctx['M']|1<<len(q)
assert ctx['names']==133 and M==864 and (tag,q)==(130,'026154')
for t in C:g[y(t)].append(t)
book=[]
for j,(k,Z)in enumerate(sorted(g.items()),3001):
 plan=sub.get(k);v=rec(Z,6,M,plan)[0];tag1,w=(plan or [137,'0'])[:2];o={137:'Y',138:'L',139:'R'}.get(tag1,'G');c=0 if tag1>=137 else tag1-128;(P/f'six-{j}.txt').write_text(f'{len(Z)} {M} {o} {w} {c}\n'+' '.join(Z)+'\n');book.append(dict(j=j,lo=v,y=k,M=M,C=Z))
(R/'reserve-input.json').write_text(json.dumps(book,separators=(',',':'))+'\n')
