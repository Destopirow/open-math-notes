import sys,pathlib,json,collections,base64,gzip,urllib.request,hashlib
root=pathlib.Path(__file__).parent; sys.path.insert(0,str(root/'frozen'))
import os; os.chdir(root/'frozen')
from readpins import pinned
rows=[json.loads(x) for x in pathlib.Path('ledger.jsonl').read_text().splitlines()]; known=[r for r in rows if r['ct_exact']]; addr=lambda s,a:json.dumps([s,a],sort_keys=True,separators=(',',':'))
assert len({addr(r['site'],r['address']) for r in known})==len(known)
all_old={}; conflicts=[]
for i in range(11,18):
 for f,j,site,a,m,n,*_ in pinned(f'r{i}','edits'):
  key=addr(site,a); lbl=(f,j,m,n)
  if key in all_old and all_old[key]!=lbl: conflicts.append((key,all_old[key],lbl))
  all_old[key]=lbl
assert not conflicts,conflicts[:5]
for r in known: assert all_old[addr(r['site'],r['address'])]==(r['F'],r['J'],r['ct_min'],r['size'])
old={r[0]:r for r in pinned('r10','ledger')}; native={r[0]:r for r in pinned('r17','native')}; assert len(old)==20464 and len(native)==1438
for r in rows:
 assert old[r['F']][1]==r['J'] and native[r['F']][1]==r['J']; x=native[r['F']];assert x[3]==r['lower'] and x[6]==r['before'] and x[7]>x[3] and max(x[8])>x[3]
print('roles unique exact address',len(known),'globally consistent edits',len(all_old),'r10 roles distinct',len(old), 'R17 roles',len(native),flush=True)
ref='3fca4a5d28e0076ded4664ace63eb502c435b0c4'; top='guess-number-arena-optimal-policy/r18-real-23-market-terminal-revelation/'
base='https://api.github.com/repos/Destopirow/open-math-notes/git/trees/'+ref+'?recursive=1'; headers={'User-Agent':'Demiuleo-public-research-audit'}
def req(url):return urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=45).read()
d=json.loads(req(base)); tree={r['path']:r['sha'] for r in d['tree']}; assert not d['truncated']; rec={}
for i in range(3):
 p=top+f'consequences-{i:03}.gz64'; raw=req('https://raw.githubusercontent.com/Destopirow/open-math-notes/'+ref+'/'+p); assert hashlib.sha1(b'blob '+str(len(raw)).encode()+b'\0'+raw).hexdigest()==tree[p]
 for line in raw.splitlines():
  for t,k,v in json.loads(gzip.decompress(base64.b64decode(line))):rec[t,str(k)]=v
l=rec['grafts','0']['ledger']; print('R18 exact role IDs:',[(x[0],x[1],x[2]) for x in l],flush=True); assert len(set(x[1] for x in l))==23 and sum(x[2] for x in l)==25 and not set(x[0] for x in l).intersection(r['F'] for r in rows); assert set(x[1] for x in l)&set(int(x.split()[0]) for x in pathlib.Path('parents.txt').read_text().splitlines())=={1564,4305};print('R18 no role overlap, exactly two J exclusions',flush=True)
