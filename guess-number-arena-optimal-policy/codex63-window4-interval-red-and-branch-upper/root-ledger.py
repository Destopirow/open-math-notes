from pathlib import Path
import hashlib,json,gzip,base64,collections,math
root=Path(__file__).parent;old=root.parent/'codex63-local-B3-20261229';new=root
def pin(folder,pat):
 d=old/'pins'/folder
 for m in d.glob('meta-*.json'):
  for name,h,c,nl in json.loads(m.read_text())['names']:
   if not name.startswith(pat):continue
   b=(d/name).read_bytes(); b=b.replace(b'\r\n',b'\n'); b=b if nl else b.rstrip(b'\n'); assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==h
   a=b.splitlines();a=[z for z in a if z]
   if name.endswith('.gz64'):a=[l for e in a for l in gzip.decompress(base64.b64decode(e)).splitlines() if l]
   assert len(a)==c
   for x in a:yield json.loads(x)
parents=collections.defaultdict(list)
for i,(typ,C,b,ref,rem) in pin('r17','source'):
 if typ!='exchange':continue
 for k,(s,pi) in enumerate(ref):
  if s.startswith('B:'):parents[int(s[2:])].append((i,k,C,pi,b[k]))
hall=dict(pin('r11','hall')); addr={}
for i in range(11,18):
 for f,j,s,a,t,*_ in pin('r'+str(i),'edits'):
  if f in addr:assert addr[f]==(s,a,t)
  else:addr[f]=(s,a,t)
B3=[json.loads(s) for s in (old/'ledger.jsonl').read_text().splitlines()]; oldf={v['F'] for v in B3};oldj={v['J'] for v in B3};oldaddr={(v['site'],json.dumps(v['address'],sort_keys=True)) for v in B3 if v['site']!='F'}
wide=json.loads((new/'wide.json').read_text());expect=[]
for f,j,ol,l,ou,st,u,z,paid,src,h in pin('r17','native'):
 b=parents[j]
 if len(b)!=4 or any(r[3]!='0123456789' for r in b) or len(b[0][2])<38 or l>=u or l>=min(z,max(paid)):continue
 m=len(hall[j][0]['cuts'])+1
 if m<4:continue
 C=b[0][2];assert 4<=m<=7 and all(x[2]==C for x in b) and [x[4] for x in b]==paid and h<=l
 expect.append([f,j,m,len(C),sum(math.factorial(9-len(t)) for t in C),l,u,z,paid,*addr.get(f,('F',f,1))])
assert wide==expect and len(wide)==58 and len({v[1] for v in wide})==57
assert not oldf.intersection(v[0] for v in wide) and not oldj.intersection(v[1] for v in wide); wa={(v[9],json.dumps(v[10],sort_keys=True)) for v in wide if v[9]!='F'}; assert len(wa)==sum(v[9]!='F' for v in wide) and not oldaddr.intersection(wa)
rows={}
for p in ('','wide-'):
 for key in ('rim','grid','branch'):
  L=[line.split() for line in (new/(p+key+'.txt')).read_text().splitlines()];D={int(v[0]):v for v in L};assert len(D)==len(L);rows[p,key]=D
L=[]
for v in B3:L.append((v['F'],v['J'],3,v['size'],v['weight'],v['lower'],v['upper'],v['new_FYLRG'],v['site'],v['address'],v['ct_min']))
for f,j,m,n,w,l,u,z,paid,s,a,ct in wide:L.append((f,j,m,n,w,l,u,[z,*paid],s,a,ct))
assert len(L)==474 and len({v[0] for v in L})==474
S=collections.Counter(); CT=0;stages=[0,0,0];seen=collections.Counter()
for f,j,m,n,w,l,u,fees,s,a,ct in L:
 p='' if m==3 else 'wide-';r=rows[p,'rim'][j];g=rows[p,'grid'][j];b=rows[p,'branch'][j];assert int(b[1])==m
 x,y,z,o,t=fees; nr=min(o,int(r[3]));ng=min(t,int(g[1])) if len(g)>2 else t;nf=min(x,int(b[16]));newupper=min(u,max(nf,y,z,nr,ng,l));assert newupper>=l
 dif=(u-newupper)*ct;S[m]+=dif;CT+=ct if dif else 0;seen[j]+=1
 for k,e in enumerate([min(u,max(l,x,y,z,nr,t)),min(u,max(l,x,y,z,nr,ng)),newupper]):stages[k]+=(u-e)*ct
assert dict(S)=={3:2102,4:498,5:556,6:205,7:27} and sum(S.values())==3388 and CT==466 and stages==[430,812,3388]
print('PASS independent R17 names/roles/wide addresses and nonoverlap B3, 461 included classes/474 roles, 466 minimum histories. By width',dict(S),'stages',stages,'wide known address count',len(wa))

