"""Compile scored tree shorthand into legal contest strings, then execute by target (no exception-name lookahead)."""
from replay import *
def cmd(k,q):
 return ('G '+q+(' '+str(k-128) if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
def literal(s,t):
 x=s.split();a,q=x[:2]
 if a=='G':
  cut=int(x[2]) if len(q)>1 else 0
  w=[int(j<len(t)and q[j]==t[j])for j in range(len(q))]
  return [sum(w[:cut]),sum(w[cut:])]if cut else [sum(w)]
 if a=='Y':return [sum(c in t for c in q)]
 if a=='R':return [sum(q[j:j+i] in t for j in range(len(q)-i+1))for i in range(len(q),1,-1)]
 assert a=='L';z=[0]*(len(q)+1)
 for c in t:
  prev=z.copy()
  for j,d in enumerate(q,1):z[j]=max(prev[j],z[j-1],prev[j-1]+(c==d))
 return [z[-1]]
def groups0(s,C):
 g=defaultdict(list)
 for t in C:g[tuple(literal(s,t))].append(t)
 return g
def zero(C,b,U):
 if b==0 and len(C)==1:return ['S '+(C[0]or '-')]
 if b>0:s='Y 0'
 else:
  options=[]
  for i in range(max(map(len,C))):
   for d in sorted(set(t[i]for t in C if i<len(t))):
    a=cmd(128+i,'0'*i+d);g=groups0(a,C)
    if len(g)>1:options.append((max(map(len,g.values())),len(a),a))
  s=min(options)[2]
 w=len(s.split()[1]);out=[]
 for r,g in sorted(groups0(s,C).items()):out.append([list(r),zero(g,max(0,b-1-(w in U)),U|{w})])
 return [s,out]
def comp(p,C,b,U):
 if p is None:
  t=min(C,key=lambda t:(-wt(t),t))
  p=['guess',t] if (b+1)*wt(t)>sum(map(wt,C)) else ['pass']
 if p[0]=='pass':return zero(C,b,U)
 if p[0]=='guess':assert p[1]in C;return ['S '+(p[1]or '-')]
 k,q,ch=p;s=cmd(k,q);w=len(q);vv={}
 for t,x in ch:
  r=tuple(literal(s,t));assert r not in vv and t in C;vv[r]=x
 return [s,[[list(r),comp(vv.get(r),g,max(0,b-1-(w in U)),U|{w})]for r,g in sorted(groups0(s,C).items())]]
def play(p,t,b,U):
 seen=[]
 while len(p)>1:
  cmd0,edges=p;w=len(cmd0.split()[1]);r=literal(cmd0,t);fee=1+(w in U);b=max(0,b-fee);U=U|{w};seen.append([cmd0,r,fee,b]);p=next(k for v,k in edges if v==r)
 s,=p;assert s.startswith('S ');target=s[2:];return (b if target==(t or '-') else -1),seen+[s]
def main():
 A,_=entry();old=read('inputs/A.native.json');p,C,b,U=follow(old,A,8,{8,9},route)
 for m in ('zero2','signed1'):
  for tag,board,B,F in [('129',C,b,U),('A',A,8,{8,9})]:
   tree=read('cert/'+tag+'.'+m+'.json');x=comp(tree,board,B,F);vs=run(tree,board,B,F);rows=[]
   for t in board:
    sc,h=play(x,t,B,F);assert sc==vs[t];rows.append([t,sc,h])
   if tag=='129':wr('cert/'+tag+'.'+m+'.physical.json',x);wr('cert/'+tag+'.'+m+'.traces.json',rows)
   print('official commands+fully explicit leaf submits',tag,m,meas(vs),digest(vs),'max queries',max(len(h)-1 for t,sc,h in rows),'nonpositive129',[(t,sc,h)for t,sc,h in rows if sc<=0 and tag=='129'])
if __name__=='__main__':main()
