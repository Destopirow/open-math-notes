"""Retimed R70 policies for genuinely different-width aliases of the 276-name opener.
Choose stopping locally per observed transcript, not per secret."""
from entry import *
T=Path('inputs/names.txt').read_text().split();A=read('cert/A.new.json');P=next(p for t,p in A[2]if t in T);assert P[:2]==[130,'4046']
def fit(tree,U,b,J):
 st=deploy(None,U,b,J);sv=meas(st)[0]
 if tree is None:return None,sv
 k,q,E=tree;c=1+(len(q)in J);nb=b-c
 if nb<0:return None,sv
 rows=split(U,k,q);kids={reply(k,q,t):p for t,p in E}
 tr=[k,q,[]];val=0
 for r,Z in sorted(rows.items()):
  ch,v=fit(kids.get(r),Z,nb,J|{len(q)})
  val+=v
  if ch is not None:tr[2].append([min(Z),ch])
 if val<sv:return None,sv
 return tr,val
for w in (4,5,6):
 matches=[]
 for z in itertools.product('0123456789',repeat=w-4):
  q='4046'+''.join(z)
  if all(reply(130,q,t)==reply(130,'4046',t)for t in T): matches.append(q)
 print('width',w,'identical answer prefix-extensions',matches)
 q=matches[0];tree=[130,q,P[2]]
 tree,v=fit(tree,T,7,{7,8,9});Z=deploy(tree,T,7,{7,8,9});assert meas(Z)[0]==v
 parts=[meas({t:Z[t]for t in u})[0]for r,u in sorted(split(T,130,q).items())]
 print('ordinary tree retimed, affine-safe stop',q,v,parts,meas(Z))
 if w>4:Path(f'cert/seed-{w}.json').write_text(json.dumps(tree,separators=(',',':'))+'\n')
