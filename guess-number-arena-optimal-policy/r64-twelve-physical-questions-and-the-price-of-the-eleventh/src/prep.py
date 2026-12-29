from rules import *
p=Path(__file__).resolve().parents[1]; tree={s:json.loads((p/'inputs'/f'{s}.deploy.json').read_text())for s in 'AB'}
def grp(C,k,q):
 h=collections.defaultdict(list)
 for t in C:h[obs(k,q,t)].append(t)
 return {y:sorted(ts)for y,ts in sorted(h.items())}
def dump(f,x):(p/f).write_text(json.dumps(x,sort_keys=True,separators=(',',':'))+'\n')
def pack(P):
 a=[]
 def rec(p):
  if not p:return -1
  k,q,ch=p;r=[(t,rec(c))for t,c in ch];i=len(a);a.append((k,q,r));return i
 return rec(P),a
def main():
 C0=names()
 with (p/'work/arena').open('w') as f:
  for s,head in [('A','80655437'),('B','80655431')]:
   C=grp(C0,132,head)[1,2]; P=tree[s];i,a=pack(P);print(s,len(C),i,len(a),file=f);print(*C,file=f)
   for k,q,cc in a:print(k,q,len(cc),' '.join(f'{t} {j}'for t,j in cc),file=f)
   for j,(y,T)in enumerate(grp(C,*P[:2]).items()):
    plan={obs(*P[:2],t):v for t,v in P[2]}.get(y);print(s,j,y,(plan or ['-','-'])[:2],len(T),collections.Counter(map(len,T)),evalp(T,7,{7,8,9},plan))
if __name__=='__main__':main()
if __name__=='__main__':
 C0=names(); Sets={}
 for side,head in [('A','80655437'),('B','80655431')]:
  C=grp(C0,132,head)[1,2];P=tree[side]
  for i,(y,T) in enumerate(grp(C,*P[:2]).items()):
   if i<11:continue
   out=side+str(i)
   (p/'work'/out).write_text('\n'.join(T)+'\n');Sets[out]=T
 for i in range(11,14):
  x=Sets['A'+str(i)];z=[t.translate(str.maketrans('127','712'))for t in Sets['B'+str(i)]];print(i,len(set(x)&set(z)),len(x))
