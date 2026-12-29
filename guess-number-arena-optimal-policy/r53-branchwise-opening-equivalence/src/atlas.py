"""Generate the exact-width-two upper certificates, using no secret-name relabeling assumption."""
import subprocess,sys,json,collections,math
from pathlib import Path
from itertools import permutations
root=Path(__file__).resolve().parents[1]
work=Path(sys.argv[1]).resolve(); exe=work/'flag'
tr=str.maketrans('12','21')
def solve(f):
 W=f.read_text().splitlines(); n=len(W); wt=lambda t:math.factorial(9-len(t)); parent=f.stem=='parent'; D={t:i for i,t in enumerate(W)}
 tau=[D[t.translate(tr)] for t in W]; fixed=sum(j==i for i,j in enumerate(tau))
 def run(anchors):
  z=subprocess.check_output([exe,f,'YLRG',*map(str,anchors)],text=True,cwd=work).splitlines()
  base=z[0].split(); h={int(k):int(v) for k,v in (p.split(':') for p in z[2].split()[1:])}; c=list(map(int,(work/'flag-classes.tmp').read_text().splitlines()));s=collections.Counter(c)
  assert collections.Counter(s.values())==h and len(c)==n
  return {'distinct':int(base[3]),'maximal':int(base[5]),'passes':[list(map(int,p.split(':'))) for p in z[1].split()[1:]],'hist':h},c,s
 z,c,s=run([]); assert all(c[i]==c[j] for i,j in enumerate(tau))
 rec={'N':n,'mass':sum(map(wt,W)),'base':z,'tau_fixed':fixed,'anchors':[]}
 if parent:
  chosen=0;assert W[chosen]=='012345678' and s[c[chosen]]==1440
 else:chosen=next((i for i in range(n) if tau[i]!=i and s[c[i]]==2),None)
 ub=1; anchors=[]
 for _ in range(5):
  if len(s)==n:break
  if chosen is None:chosen=min((i for i in range(n) if s[c[i]]>1),key=lambda i:s[c[i]])
  m=s[c[chosen]];ub*=m; anchors.append(chosen);z,c,s=run(anchors)
  rec['anchors'].append({'index':chosen,'name':W[chosen],'class_before':m,'pointed':z});chosen=None
 rec['full_upper']=ub if len(s)==n else None
 rec['lower']=1440 if parent else (2 if fixed<n else 1);rec['exact']=rec['lower']==rec['full_upper']
 print(f.stem,n,rec['lower'],rec['full_upper'],[(a['name'],a['class_before']) for a in rec['anchors']],flush=True)
 return rec
if __name__=='__main__':
 out={f.stem:solve(f) for f in [work/'parent.txt',*sorted(work.glob('G*.txt'))]}
 file=Path(sys.argv[2]);file.write_text(json.dumps(out,sort_keys=True,indent=2)+'\n')
