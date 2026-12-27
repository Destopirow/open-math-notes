from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda p:json.loads(p.read_bytes())
rows=[];ID=1000
for d in read(R/'seven-native.json'):
 if not (d['file'] in ['free7-129.json','held7-129.json','free7-133.json','held7-133.json']):continue
 tag,w,branches=d['plan'];op={137:'Y',138:'L',139:'R'}.get(tag,'G');c=0 if tag>=137 else tag-128
 g=defaultdict(list);subs={obs(op,w,c,t):s for t,s in branches}
 for t in d['C']:g[obs(op,w,c,t)].append(t)
 for y,C in sorted(g.items()):
  ID+=1;C=sorted(C);b=7-1-((d['M']>>len(w))&1);assert b==6
  M=d['M']|1<<len(w);lo=rec(C,b,M,subs.get(y))[0];W=sum(map(weight,C));rows.append(dict(j=ID,n=d['n'],f=d['file'],y=y,C=C,b=b,M=M,W=W,lo=lo))
  (P/f'six-{ID}.txt').write_text(f'{len(C)} {M} Z x 0\n'+' '.join(C)+'\n')
(R/'branches.json').write_text(json.dumps(rows,separators=(',',':'))+'\n')
for r in rows:print(r['j'],r['f'],r['y'],len(r['C']),r['W'],r['lo'])
