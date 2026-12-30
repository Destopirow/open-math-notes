from prep import *
Z=read('inputs/candidate-all-positive.json')
def get_specs():
 specs=[];tab={};boards=[]
 def visit(c,p):
  c=tuple(sorted(c))
  if len(c)<=1:return (c,-1,())
  if p is not None:
   k,q,ch=p;g=split(c,k,q);tbl={reply(k,q,t):s for t,s in ch};parts=sorted(tuple(sorted(t))for t in g.values());kids=[visit(v,tbl.get(reply(k,q,v[0]))) for v in parts]
  else:
   k,q=None,None;parts=[(t,)for t in c];kids=[(v,-1,())for v in parts]
  key=(c,tuple(parts));ix=tab.get(key)
  if ix is None:ix=len(specs);tab[key]=ix;specs.append([c,parts,set()])
  if p is not None:specs[ix][2].add((k,q))
  return c,ix,tuple(kids)
 for p in (N,R,Z):
  branch,c,b,u=follow(p,A,8,U,route[:2]);boards.append(visit(c,branch))
 return boards,specs
if __name__=='__main__':
 boards,s=get_specs()
 from plan import writeblocks
 writeblocks(s);print('true375 variant partitions',len(s))
