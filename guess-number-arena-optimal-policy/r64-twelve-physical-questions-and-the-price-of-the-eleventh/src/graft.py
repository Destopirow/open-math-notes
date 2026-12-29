"""Build an actual policy choosing only observable responses; sign both entire native posteriors."""
from prep import *
from collections import Counter
import hashlib,struct
def argsortgrp(T,k,q):
 h={}
 for i,t in enumerate(T):h.setdefault(obs(k,q,t),[]).append(i)
 return list(h.values())
def ingrp(T,ids,k,q):
 h={}
 for i in ids:h.setdefault(obs(k,q,T[i]),[]).append(i)
 return list(h.values())
def options(T,side):
 data=memoryview((p/'work'/f'{side}.cat').read_bytes());i=0;n=len(T);out=[]
 for w in range(1,7):
  m=struct.unpack_from('=i',data,i)[0];i+=4
  for j in range(m):
   k,z,c,a=struct.unpack_from('=iiii',data,i);i+=16;out.append((k,str(z).zfill(w),data[i:i+n]));i+=n
 assert i==len(data);return out
def make(T,root,words,shift,opts):
 k,q=root;children=[];j=0;take=[]
 for cell in argsortgrp(T,k,q):
  if len(cell)==1:continue
  k2,q2=next((k2,q2)for k2,q2,d in words if d>>(shift+j)&1);j+=1
  assert len(q)!=len(q2);take.append((k2,q2));res=[]
  for U in ingrp(T,cell,k2,q2):
   if len(U)==1:continue
   k3,q3=next((kk,zz)for kk,zz,L in opts if len(zz)not in(len(q),len(q2)) and len({L[i]for i in U})==len(U))
   assert len({obs(k3,q3,T[i])for i in U})==len(U);res.append([T[U[0]],[k3,q3,[]]])
  children.append([T[cell[0]],[k2,q2,res]])
 return [k,q,children],j,take
def signed(T,b,stock,P):
 if not P:
  g=min(T,key=lambda t:(-wt(t),t));bet=(b+1)*wt(g)>sum(map(wt,T))
  return {t:(b if t==g else -1) if bet else 0 for t in T}
 k,q,ch=P;H=grp(T,k,q);old={}
 for t,c in ch:
  y=obs(k,q,t);assert t in H[y] and y not in old;old[y]=c
 fee=1+(len(q)in stock);assert b>=fee
 return {t:v for y,S in H.items() for t,v in signed(S,b-fee,stock|{len(q)},old.get(y)).items()}
inv=str.maketrans('127','271')
def move(P):
 if not P:return None
 k,q,ch=P;return [k,q.translate(inv),[[t.translate(inv),move(c)]for t,c in ch]]
def digest(s):return hashlib.sha256(''.join(f'{t} {wt(t)} {s[t]}\n'for t in sorted(s)).encode()).hexdigest()
def check(T,b,stock,P,Q):
 x=signed(T,b,stock,P);y=signed(T,b,stock,Q);a=evalp(T,b,stock,P);e=evalp(T,b,stock,Q)
 assert set(x)==set(y)==set(T) and a[0]==sum(wt(t)*v for t,v in x.items()) and e[0]==sum(wt(t)*v for t,v in y.items())
 d=[[t,wt(t),x[t],y[t]]for t in sorted(T)if x[t]!=y[t]]
 return dict(old=a,new=e,old_sha=digest(x),new_sha=digest(y),changed=d)
def go():
 N=names();C={s:grp(N,132,q)[1,2]for s,q in [('A','80655437'),('B','80655431')]};out={};P={};Q={}
 for ii in [11,12,13]:
  S=(p/'work'/f'A{ii}').read_text().split();P[ii]=(S,options(S,'A'+str(ii)))
 for tag,k,q in [(6756,138,'41327'),(9110,138,'87024'),(9122,138,'87042'),(19724,139,'134082')]:
  rows=(p/'cert'/f'J{tag}').read_text().splitlines();w=[(int(a),b,int(c))for a,b,c in (l.split()[1:]for l in rows[1:])];sh=0;used=[];cand={}
  for ii,root,goal in [(11,(k,q),152),(12,(139,'654701'),228),(13,(139,'734016'),131)]:
   T,O=P[ii];v,n,selected=make(T,root,w,sh,O);sh+=n;used+=selected;assert evalp(T,7,{7,8,9},v)==[goal,len(T),0,0];cand[ii]=v
  assert len(set(used))==len(w);out['menu.'+q]=dict(count=len(set(used)),words=sorted(set(used)),cells=sh)
  if tag==6756:Q=cand
 for s in 'AB':
  old=tree[s];cells=grp(C[s],*old[:2]);base={obs(*old[:2],t):v for t,v in old[2]};result=[]
  for ii,(r,T)in enumerate(cells.items()):
   v=base[r]
   if ii>=11:
    A=P[ii][0];assert set(T)==(set(A)if s=='A' else {t.translate(inv)for t in A});v=Q[ii]if s=='A' else move(Q[ii])
    rec=check(T,7,{7,8,9},base[r],v);assert rec['old'][:1]==rec['new'][:1];out[s+str(ii)]=rec
   result.append([T[0],v])
  new=[*old[:2],result];rec=check(C[s],8,{8,9},old,new);assert rec['old']==rec['new'] and rec['new'][0]==(22051 if s=='A' else 22005);out[s+'.whole']=rec
  dump('cert/'+s+'.deploy.json',new)
 # Constrained, not natively installed: real eleven-word common second dictionary.
 rows=(p/'cert/discount.txt').read_text().splitlines();w=[(int(a),b,int(c))for a,b,c in (l.split()[1:]for l in rows[1:])];sh=0;used=[];sub={};by=[]
 for ii,root in [(11,(138,'41327')),(12,(139,'654701')),(13,(139,'734016'))]:
  T,O=P[ii];v,n,sel=make(T,root,w,sh,O);sh+=n;used+=sel;sc=evalp(T,7,{7,8,9},v);by.append(sc[0]);sub[ii]=v
 assert sum(by)==510 and len(set(used))==len(w)==11
 for s in 'AB':
  old=tree[s];cells=grp(C[s],*old[:2]);base={obs(*old[:2],t):v for t,v in old[2]};result=[]
  for ii,(r,T) in enumerate(cells.items()):
   v=base[r]if ii<11 else (sub[ii]if s=='A' else move(sub[ii]));result.append([T[0],v])
  new=[*old[:2],result];rec=check(C[s],8,{8,9},old,new);assert rec['new'][0]+1==rec['old'][0]
  out[s+'.11words']=rec;dump('cert/'+s+'.11words.json',new)
 out['menu.discount']=dict(count=len(w),words=sorted(set(used)),cells=sh,branch_scores=by)
 dump('cert/signed.json',out)
 for t,d in out.items():
  if 'words'in d:print(t,d);continue
  print(t,d['old'],d['new'],len(d['changed']),dict(sorted(Counter(y-x for _,w,x,y in d['changed']).items())))
if __name__=='__main__':go()
