"""First-reply atlas. A digit transposition preserving the length-indexed support menu
witnesses an actual all-width action. C++ proves matching upper on arbitrary hidden-name maps."""
from pathlib import Path
import itertools,collections,math,subprocess,sys,json
work=Path(sys.argv[1]).resolve(); exe=work/'flag'; out=Path(sys.argv[2]); experiment={}
def supports(W):
 menus=set(sum(1<<int(d) for d in t) for t in W); un=0
 for u in menus:un|=u
 def twin(a,b):
  flip=(1<<a)|(1<<b)
  return all(u^flip in menus for u in menus if (u>>a^u>>b)&1)
 cs=[];unused=[]
 for d in range(10):
  if not (un>>d&1):unused.append(d);continue
  for c in cs:
   if twin(c[0],d):c.append(d);break
  else:cs.append([d])
 return menus,cs,unused
def calc(f):
 W=f.read_text().splitlines();mass=sum(math.factorial(9-len(t)) for t in W); n=len(W);menus,classes,unused=supports(W)
 lo=math.prod(math.factorial(len(k)) for k in classes)
 def run(anchors):
  z=subprocess.check_output([exe,f,'YLRG',*map(str,anchors)],text=True,cwd=work).splitlines()
  d=z[0].split();c=list(map(int,(work/'flag-classes.tmp').read_text().splitlines()));s=collections.Counter(c)
  return {'distinct':int(d[3]),'maximal':int(d[5]),'passes':[list(map(int,p.split(':'))) for p in z[1].split()[1:]],'hist':dict(sorted(collections.Counter(s.values()).items()))},c,s
 z,c,s=run([]);rec={'N':n,'mass':mass,'support_count':len(menus),'digit_classes':classes,'unused':unused,'base':z,'anchors':[],'lower':lo}
 # Restrict the explicitly witnessed direct product by fixing each letter appearing in a marked string.
 anchor=[];moving=[set(a) for a in classes];ub=1
 for step in range(8):
  if len(s)==n:break
  ss=set(); best=None;bi=None
  for i,t in enumerate(W):
   if s[c[i]]==1:continue
   u=sum(1<<int(d) for d in t);key=(u,c[i])
   if key in ss:continue
   ss.add(key);ds=set(map(int,t))
   orbit=math.prod(math.factorial(len(a))//math.factorial(len(a-ds)) for a in moving)
   assert s[c[i]]>=orbit
   k=(s[c[i]]/orbit,-orbit,s[c[i]],i)
   if best is None or k<best:best=k;bi=i
  j=bi;anchor.append(j);m=s[c[j]];ub*=m; moving=[a-set(map(int,W[j])) for a in moving];z,c,s=run(anchor)
  rec['anchors'].append({'index':j,'name':W[j],'class_before':m,'pointed':z})
 rec['full_upper']=ub if len(s)==n else None;rec['exact']=rec['full_upper']==lo
 print(f.stem,n,mass,lo,rec['full_upper'],[''.join(map(str,k)) for k in classes if len(k)>1],[(i['name'],i['class_before']) for i in rec['anchors']],flush=True)
 return rec
if __name__=='__main__':
 fs=sorted(work.glob('T*.txt')) if len(sys.argv)>3 and sys.argv[3]=='types' else [work/'root.txt',*sorted(work.glob('Y*.txt'))]
 for f in fs:experiment[f.stem]=calc(f)
 out.write_text(json.dumps(experiment,sort_keys=True,indent=2)+'\n')
