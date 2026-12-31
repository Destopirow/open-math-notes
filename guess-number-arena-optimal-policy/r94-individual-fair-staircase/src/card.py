from pathlib import Path as P
cells={};roots={}
for l in P('work/joint.tsv').read_text().splitlines():
 t=l.split()
 if t[0]=='root':roots[t[1]]=list(map(int,t[2:]))
 else:cells[int(t[1])]=(int(t[2]),int(t[3]),[tuple(map(int,z.split(':')))for z in t[4:]])
assert len(cells)==853
tight={'129:02','138:071','138:357','138:781'}
for e in (21,22,23,24,25):
 a={}
 for q,ii in roots.items():
  dp={0:0}
  for i in ii:
   nxt={}
   for j,v in dp.items():
    for k,n in cells[i][2]:
     if j+k<=e:nxt[j+k]=max(nxt.get(j+k,-1),v+n)
   dp=nxt
  a[q]=max(dp.values(),default=-1)
 print(585+e,'upper over all',max(a.values()),'tight roots',[(q,a[q])for q in sorted(tight)],'allow38 within optimal',sorted(q for q in tight if a[q]>=38))
 assert max(a[q]for q in tight)<=38
 assert {q for q in tight if a[q]>=38}==({'138:071'}if e>=24 else set())
