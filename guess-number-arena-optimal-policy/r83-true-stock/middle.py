import runpy,collections,itertools,json,pathlib,contextlib,io
with contextlib.redirect_stdout(io.StringIO()): m=runpy.run_path(str(pathlib.Path(__file__).with_name('literal.py')))
p=m['p'];G=m['G'];C=m['C'];qpart=m['qpart']
def act(k,q):return ('G '+q+(' '+str(k-128)if len(q)>1 else ''))if k<137 else {137:'Y ',138:'L ',139:'R '}[k]+q
actions=[]
for n in (1,2,3):
 for v in itertools.product('0123456789',repeat=n):
  q=''.join(v)
  for k in ([128] if n==1 else list(range(129,128+n)))+[137,138,139]:actions.append((n,act(k,q)))
def key(n,a,S):return (n,tuple(qpart(a,S)))
out={}
for label,reply,shape in [(0,(0,0),3),(10,(1,0),1)]:
 rows=[l.split(' ',8)for l in (p/f'cert/shape-{label}-1.log').read_text().splitlines()if l.startswith('action ')]
 win={key(len(v[5]),act(int(v[4]),v[5]),G[reply]) for v in rows if int(v[6])==shape}
 assert all(v[3]=='1' and v[7]=='0' for v in rows if int(v[6])==shape)
 literal={a for n,a in actions if key(n,a,G[reply]) in win}
 assert literal==set(json.loads((p/'cert/menus-middles.json').read_text())[str(label)])
 out[label]=sorted(literal)
assert len(out[0])==24 and out[10]==['L 721'] and not(set(out[0])&set(out[10]))
forced={}
for l in (p/'cert/force-1-1.log').read_text().splitlines():
 if not l.startswith("forced "):continue
 _,j,k,q,s,flag,*tree=l.split();assert int(j)==1;forced[act(int(k),q)]=(int(s),int(flag))
assert set(forced)==set(out[0])|set(out[10]) and all(v[0]>0 for v in forced.values())
print(json.dumps({'fresh_questions':len(actions),'winning_physical':out,'third_reply_at_least_one_defect':len(forced),'third_reply_codes':collections.Counter(v[0] for v in forced.values())},indent=2))
