from setup import *
import hashlib
p=d/'work';c=d/'cert'
def key(T):return 'n'+str(len(T))+'-'+hashlib.sha256(('\n'.join(T)+'\n').encode()).hexdigest()[:6]
def replace(T,raw,ad,P):
 if not ad:return P
 k,q,ch=raw;g=grp(T,k,q);y,t=list(g.items())[ad[0]];return [k,q,[[a,replace(t,s,ad[1:],P) if obs(k,q,a)==y else s] for a,s in ch]]
def signed(T,b,M,P):
 if not P:
  t=min(T,key=lambda t:(-wt(t),t));v=sum(wt(x)*(b if t==x else -1) for x in T)
  return {x:(('correct',b) if x==t else ('wrong',-1)) if v>0 else ('safe',0) for x in T}
 k,q,ch=P;h=grp(T,k,q);sub={obs(k,q,t):v for t,v in ch};fee=1+(len(q) in M);assert b>=fee
 return {t:r for y,z in h.items() for t,r in signed(z,b-fee,M|{len(q)},sub.get(y)).items()}
C,old,b,M=state('B',[4,0]);par,root,b0,M0=state('B',[]);assert (len(C),sum(map(wt,C)),b,M)==(375,400,6,{6,7,8,9})
assert evalp(C,b,M,old)[0]==761 and evalp(par,b0,M0,root)[0]==21976
A,ap,ab,am=state('A',[]);assert evalp(A,ab,am,ap)[0]==22030
S={5,6,7,8,9};best=json.load(open(c/'best.json'));inc=json.load(open(c/'roles.json'));rec=json.load(open(c/'signed.json'));named=[]
for label,k,q in [('neutral',130,'48601'),('mixed',131,'48205'),('other',131,'48405')]:
 h=grp(C,k,q);assert [[list(y),key(t),len(t),sum(map(wt,t))] for y,t in h.items()]==inc[label]
 ch=[]
 for t in h.values():
  v,P=best[key(t)];assert evalp(t,5,S,P)[0]==v
  if P:ch.append([t[0],P])
 P=[k,q,ch];e=evalp(C,b,M,P);full=evalp(par,b0,M0,replace(par,root,[4,0],P));assert [e,full]==[rec[label]['parent'],rec[label]['C12']];assert full[0]==21976-761+e[0]
 r=signed(C,b,M,P);named+=['\t'.join(map(str,[label,t,wt(t),*r[t]]))for t in C];print(label,e,full)
assert (c/'receipts.tsv').read_text()=='\n'.join(named)+'\n'
T=grp(C,131,'48205')[(1,0)];og=grp(T,130,'4860');assert sorted(map(len,og.values()))==[4,29]
for t in og.values():l,P=best[key(t)];assert evalp(t,5,S,P)[0]==l
for q,z in json.load(open(c/'literal-and-joint.json')).items():assert evalp(T,5,S,z['P'])==z['signed'] and z['signed'][0]=={'062':75,'4860':41}[q]
P=json.load(open(c/'nonrevealing74.json'));assert evalp(T,5,S,P)==[74,33,0,0]
def eps(P):
 h=grp(T,*P[:2]);return sum(len(s)-max(len(set(z)&set(s)) for z in og.values()) for s in h.values())
assert eps(P)==4 and eps(best[key(T)][1])==0
raw=json.load(open(c/'mergedcross.json'))[0];tag=lambda t:((-1,-1) if obs(130,'4860',t) in [(0,0),(1,0)] else obs(130,'4860',t))
cl=raw['lcs_witness'];assert len({tag(t)for t,z in cl})==len(cl)>1+max(max(len(t),len(s))-obs(138,t,s)for (t,_),(s,_) in itertools.combinations(cl,2));pairs=raw['pairs'];D1={}
for i,(x,y)in enumerate(pairs):assert x in C and y in C and tag(x)!=tag(y)
for a in D:
 for z in D:D1[a+z]=sum(1<<i for i,(x,y)in enumerate(pairs) if (a+z in x)!=(a+z in y))
st={a:{0}for a in D}
for j in range(8):st={b:{m|D1[a+b]for a in D for m in st[a]} for b in D}
tot=set.union(*st.values());full=(1<<len(pairs))-1;assert full not in tot and all((full^(1<<i))in tot for i in range(len(pairs)))
print('mixed paid/split certificates',len(T),[best[key(t)][0]for t in og.values()],len(pairs),'blocking pairs; 375 x 3 name receipts confirmed')
