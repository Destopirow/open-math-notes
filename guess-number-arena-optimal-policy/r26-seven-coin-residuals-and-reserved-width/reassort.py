"""Stitch verified original-name six-coin certificates under their actual seven-coin reply, never mix siblings or transplant tariff state."""
from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda p:json.loads(p.read_bytes())
import os
B=Path(os.environ.get('R25','guess-audit-relay5/r25'))
branches=read(R/'branches.json');scouts=read(R/'seven-native.json')
exec((P/'import6.py').read_text())
six=read(B/'records/six-witnesses.json');book=[]
for d in scouts:
 if d['file'] not in {z['f'] for z in branches}:continue
 tag,q,d0=d['plan'];o={137:'Y',138:'L',139:'R'}.get(tag,'G');c=0 if tag>=137 else tag-128
 subs={obs(o,q,c,t):plan for t,plan in d0};new=[]
 for z in branches:
  if z['f']!=d['file']:continue
  j=z['j'];C=z['C'];y=tuple(z['y']);m=z['M'];plan=subs.get(y);v=z['lo'];way='scout'
  assert rec(C,6,m,plan)[0]==v
  f=R/f'repair-{j}.txt'
  if f.exists():
   p=fromlines(C,m,f)
   if p is not None:
    v1=rec(C,6,m,p)[0]
    if v1>v:v,plan,way=v1,p,'complete-fresh'
  for s in six:
   if sorted(s['C'])==C and s['M']==m and s['signed'][0]>v:v,plan,way=s['signed'][0],s['plan'],'R25:'+s['file']
  assert all(obs(o,q,c,t)==y for t in C) and v==rec(C,6,m,plan)[0];book.append([j,z['lo'],v,way]);new.append([C[0],plan])
 p=[tag,q,new];v=rec(d['C'],7,d['M'],p);f=f"repair{'H' if d['held'] else 'F'}-{d['n']}.json";(R/f).write_text(json.dumps(dict(n=d['n'],M=d['M'],held=d['held'],value=v[0],source=d['file'],plan=p),separators=(',',':'))+'\n');print(f,v)
(R/'repair-ledger.json').write_text(json.dumps(book,separators=(',',':'))+'\n')
