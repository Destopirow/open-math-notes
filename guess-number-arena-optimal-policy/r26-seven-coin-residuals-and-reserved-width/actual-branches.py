from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda p:json.loads(p.read_bytes())
zs=read(R/'next-seven.json');book=[];j=2000
for z in zs:
 q=z['root'];M=z['M']|1<<len(q[1])
 for key,names in z['cells'].items():
  y=json.loads(key);C=sorted(names);n=len(C);j+=1;assert all(list(obs(*q,t))==y for t in C)
  book.append(dict(j=j,n=n,parent=z['names'],M=M,C=C,action=None,transcript=z['history']+[[*q,y]]))
  (P/f'six-{j}.txt').write_text(f'{n} {M} Z x 0\n'+' '.join(C)+'\n')
(R/'actual-branches.json').write_text(json.dumps(book,separators=(',',':'))+'\n')
