from setup import *
import hashlib
D=d/'cert'; work=d/'work'
def readfit(files):
 ans={}
 for f in files:
  for line in open(f):
   ad,n,inc,v,p=line.split(' ',4);v=int(v);P=json.loads(p)
   assert ad not in ans
   ans[ad]=(int(n),int(inc),v,P)
 return ans
def digest(s):return hashlib.sha256(s.encode()).hexdigest()
def signed(T,b,M,P):
 if P is None:
  u=min(T,key=lambda x:(-wt(x),x));s=(b+1)*wt(u)-sum(map(wt,T));return {t:(b if t==u else -1)if s>0 else 0 for t in T}
 k,q,ch=P;g=grp(T,k,q);mp={obs(k,q,t):p for t,p in ch};bb=b-1-(len(q)in M);assert bb>=0;return {t:v for y,C in g.items()for t,v in signed(C,bb,M|{len(q)},mp.get(y)).items()}
def save(n,obj): (D/n).write_text(json.dumps(obj,sort_keys=True,separators=(',',':'))+'\n')
def stitch(T,b,M,policies):
 if len(policies)==1:return evalp(T,b,M,policies[0])[0],policies[0]
 out=[(evalp(T,b,M,None)[0],None)];classes=collections.defaultdict(list)
 for p in policies:
  if p is not None and p not in classes[(p[0],p[1])]:classes[(p[0],p[1])].append(p)
 for (k,q),ps in classes.items():
  g=grp(T,k,q);cs=[{obs(k,q,t):v for t,v in p[2]} for p in ps];val=0;ch=[]
  for y,C in g.items():
   v,p=stitch(C,b-1-(len(q)in M),M|{len(q)},[x.get(y)for x in cs]);val+=v
   if p:ch.append([C[0],p])
  out.append((val,[k,q,ch]))
 return max(out,key=lambda x:x[0])
def row(t,r): return [t,wt(t),r]
fit=readfit(sorted(work.glob('[AB]-?.fit')));roles=json.load(open(d/'inputs/job-roles.json'));assert set(fit)==set(roles)
kept={}
for ad,(b,M,inc,C) in roles.items():
 n,old,v,P=fit[ad];assert n==len(C) and old==inc and evalp(C,b,set(M),P)[0]==v
 if v>inc:kept[ad]=[inc,v,P]
save('improvements.json',kept)
def paste(T,P,b,M,ad):
 if ad in kept:return kept[ad][2]
 if P is None:return None
 k,q,cc=P;g=grp(T,k,q);cs={obs(k,q,t):p for t,p in cc};ch=[]
 for i,(y,C)in enumerate(g.items()):
  p=paste(C,cs.get(y),b-1-(len(q)in M),M|{len(q)},ad+'-'+str(i))
  if p:ch.append([C[0],p])
 return [k,q,ch]
book={};ref={};changed={}
for side in 'AB':
 T,P,b,M=state(side,[]);k,q,ch=P;h=grp(T,k,q);mp={obs(k,q,t):p for t,p in ch};cc=[];wr={};base=evalp(T,b,M,P);ref[side]={}
 for i,(y,C)in enumerate(h.items()):
  p=mp.get(y);bb=b-1-(len(q) in M);MM=M|{len(q)};v=evalp(C,bb,MM,p)[0];ref[side][i]=v
  if i in (4,6,7):
   P1=paste(C,p,bb,MM,f'{side}-{i}');P2=json.load(open(D/f'{side}{i}.policy.json'))
   v0,v1,v2=[evalp(C,bb,MM,r)[0]for r in (p,P1,P2)];z,p=stitch(C,bb,MM,[p,P1,P2]);assert z>=max(v0,v1,v2)
   wr[i]=[v0,v1,v2,z];print(side,i,wr[i])
  if p:cc.append([C[0],p])
 pol=[k,q,cc];out=evalp(T,b,M,pol);ss=signed(T,b,M,pol);orig=signed(T,b,M,P)
 assert sum(wt(t)*r for t,r in ss.items())==out[0];ch=[[t,wt(t),orig[t],ss[t]] for t in sorted(T)if orig[t]!=ss[t]]
 assert sum(w*(u-v) for t,w,v,u in ch)==out[0]-base[0]
 rows=''.join(f'{t} {wt(t)} {ss[t]}\n'for t in sorted(T));book[side]={'before':base,'after':out,'branches':wr,'new_score_sha256':digest(rows),'changed':ch}
 save(f'{side}.candidate.json',pol)
save('score.json',book)
# Full alternative native policies, not installed. For each true answer select the best trained continuation on that entire observable reply, with fixed new stock.
if (d/'inputs/physical.roles.json').exists():
 roles=json.load(open(d/'inputs/physical.roles.json'));raw=readfit(sorted(work.glob('*.sfit'))+sorted(work.glob('*.wfit')))
 if set(roles)!=set(raw):print('physical fitting not yet complete',len(raw),len(roles));sys.exit(0)
 phys={}
 for tag in sorted({x.split('-')[0]for x in raw}):
  fam,k,q=tag.split('_');k=int(k);old=json.load(open(D/(tag+'.json')));ad=old['parent'];T,P,b,M=state('B',ad);g=grp(T,k,q);cc=old['policy'][2];mp={obs(k,q,t):p for t,p in cc};ch=[];sig={}
  for j,(y,C)in enumerate(g.items()):
   name=f'{tag}-{j}';bb,mm,inc,C0=roles[name];n,ii,v,p=raw[name];assert C0==C and bb==b-1-(len(q)in M) and set(mm)==M|{len(q)} and n==len(C) and ii==inc and v==evalp(C,bb,set(mm),p)[0];o=mp.get(y);assert evalp(C,bb,set(mm),o)[0]==inc
   z,p=stitch(C,bb,set(mm),[o,p]);sig[str(y)]=[n,inc,v,z];assert z>=max(inc,v)
   if p:ch.append([C[0],p])
  pol=[k,q,ch];e=evalp(T,b,M,pol);ss=signed(T,b,M,pol);trace=''.join(f'{t} {wt(t)} {ss[t]}\n'for t in sorted(T));oldv=evalp(T,b,M,P)[0];norm=21976-oldv+e[0]
  phys[tag]={'role':ad,'old':oldv,'fresh_first':old['frozen'],'old_calibrated':old['early'],'new_signed':e,'C12_standalone':norm,'sha256':digest(trace),'true_replies':sig}
  save(tag+'.trained.json',pol);print('physical',tag,oldv,old['frozen'],old['early'],e,norm)
 save('physical.json',phys)
