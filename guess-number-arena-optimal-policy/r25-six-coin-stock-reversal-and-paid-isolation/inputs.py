from pathlib import Path
import hashlib,json,sys,os
P=Path(__file__).resolve().parent; B=Path(os.environ.get('R24','./r24'));ROOT=Path(os.environ.get('ROOT','.'))
gh=lambda s:hashlib.sha1(b'blob '+str(len(s)).encode()+b'\0'+s).hexdigest()
h=lambda p:gh(p.read_bytes())
class InputError(Exception):pass
def match(p,expect):
 if h(p)!=expect:raise InputError(p)
pinned={'tree.bin':'3b7794ed1d9829164b17eb16443b9ea341241f4c','r10/author-index.json':'7702f32e51f476ff9af103ad427a8cbf1c9f1cbb','r10/native4.json':'d2593bae5e5cff508e0b022376f8d947d07aba7b','r10/results.json':'022a109d9a1f2cb8f62cfacbe9a014a0b5845ee8'}
for name,v in pinned.items():match(ROOT/name,v)
match(P/'sources/native4.cjs','7d0685fdc3bd53919ede6c1c82b9d97bee258cd0'); F=B if (B/'data-index.json').exists() else B/'freeze-final'
match(F/'MANIFEST.json','f6c4e7804ab5e39f11cc1820208ef60df04d7e79');match(F/'data-index.json','ea699693d9310f9f0dca19b5cd5cf04d63ee0b75')
idx={v[0]:v for v in json.loads((F/'data-index.json').read_bytes())['items']}
for f in ['records/next-six.json','records/actual-four.json','records/true-prefix-program-final.json','records/five-incumbent-final.json','records/next-thirty-six.json']:
 s=(B/f).read_bytes();_,n,git,sha=idx[f];assert (len(s),gh(s),hashlib.sha256(s).hexdigest())==(n,git,sha)
ctx=json.loads((B/'records/next-six.json').read_bytes())['choice']
assert [e['n'] for e in ctx]==[18,27,31,39]
def output(n,s):
 p=P/n
 if '--emit' in sys.argv:p.write_text(s)
 else:assert p.read_text()==s,n
for e in ctx:
 N=sorted(sum(e['cells'].values(),[]));md,q,c=e['action'];n=e['n'];assert len(N)==len(set(N))==n and sum(1<<(len(row[1])) for row in e['history'])==e['M']
 output('six-%d.txt'%n,'%d %d %s %s %d\n%s\n'%(n,e['M'],md,q,c,' '.join(N)))
 if n==39:
  Z=sorted(next(v for v in e['cells'].values() if len(v)==16));output('six-16.txt','16 992 R 0000 0\n'+' '.join(Z)+'\n')
print('PINNED-PARENTS',[(e['n'],e['M']) for e in ctx],len(idx),len(pinned))
