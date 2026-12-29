"""Find a sparse sufficient upper certificate from available discovery work. No test depends on reproducing this heuristic.
A frozen spec lists the selected rows; reproduction recomputes exactly those rows with the exhaustive kernels.
"""
import json,sys
from pathlib import Path
from atlascaps import ranked
D=Path('work')
G=json.load(open(D/'atlas-groups.json'));H={g['id']:g for r in G for g in r['groups']};files={i:{}for i in H};C=lambda s: json.dumps(s,separators=(',',':'))+'\n'
def calc(g,d):
 n,m=g['n'],g['m'];i=g['id']
 if n==1:return 6*m
 bounds=[4*m+ranked(n,m,16)]
 if 'large' in d:bounds.append(int(d['large'][-1].split()[1]))
 if 'local'in d:
  lo,hi,c,k,sg=d['local'];T=[line.split()[0]for line in (D/(i+'.in')).read_text().splitlines()]
  yy=len(set(''.join(sorted(t))for t in T));long=0
  for w in (7,8,9):
   v=[int(len({t[j:j+1]for t in T})>1)for j in range(w)];gy=max((1+sum(v[:j]))*(1+sum(v[j:]))for j in range(1,w));rank={7:15,8:22,9:30}[w];ss=0
   if 'seed'in d:
    W,k,patterns,rank,count,seedr,qr,ss,qs=map(int,d['seed'][w-7].split());assert W==w and k==5
   long=max(long,ranked(n,m,max(gy,yy,w+1,rank)),ss)
  bounds.append(max(hi,3*m+max(sg,long)))
 return min(bounds)
def read():
 for i,g in H.items():
  for typ,suffix in [('large','.cap'),('local','.local'),('seed','.seed')]:
   p=D/(i+suffix)
   if p.is_file() and p.stat().st_size:
    v=p.read_text().splitlines()
    if typ=='large' and len(v)!=6:continue
    if typ=='seed' and len(v)!=3:continue
    files[i][typ]=list(map(int,v[0].split(' ',5)[:5]))if typ=='local'else v
def choose():
 read(); sel={i:set()for i in H}; winners={12:'04646',22:'40475'};val={12:601,22:583}
 for r in G:
  if r['q']==winners[r['y']]: 
   for g in r['groups']:
    if g['n']>1:sel[g['id']].add('local')
 caps=lambda g,ks:calc(g,{k:files[g['id']][k]for k in ks})
 for r in sorted(G,key=lambda r: r['q']!=winners[r['y']]): 
  zs=r['groups']; target=val[r['y']]-(r['q']!=winners[r['y']]);ua=sum(caps(g,sel[g['id']])for g in zs)
  while ua>target:
   best=None
   for g in zs:
    i=g['id'];v=caps(g,sel[i]);f=files[i]
    for op in [{'large'},{'local'},{'local','seed'}]:
     if not op<=set(f):continue
     new=op-sel[i];h=v-caps(g,sel[i]|op)
     if h<=0 or not new:continue
     # Favor larger drops and already computed local rows; 'seed' is expensive.
     cand=(h/(1+('seed'in new)*3+('local'in new)*1),h,i,op)
     if best is None or cand[:3]>best[:3]:best=cand
   if best is None:print('unclosed',r['y'],r['q'],target,ua);return False
   _,h,i,op=best;sel[i]|=op;ua-=h
 ans={i:sorted(k)for i,k in sorted(sel.items())if k};sib=[]
 for x in json.load(open(D/'siblings.json')):
  p=D/(x['id']+'.local')
  if p.exists()and p.stat().st_size and int(p.read_text().split()[0])>x['old']:sib.append(x['id'])
 spec={'atlas':ans,'siblings':sorted(sib),'winners':{str(k):v for k,v in winners.items()}};(D/'spec.json').write_text(C(spec));print('selected',len(ans),{k:sum(k in ops for ops in ans.values()) for k in ['local','large','seed']},'siblings',len(sib));return True
if __name__=='__main__':choose()
