from pathlib import Path
import hashlib,json,re
P=Path(__file__).resolve().parent;R=P/'records'
gh=lambda x:hashlib.sha1(b'blob '+str(len(x)).encode()+b'\0'+x).hexdigest()
sha=lambda x:hashlib.sha256(x).hexdigest()
s=json.loads((R/'summary.json').read_bytes())
receipts={};logs=[];excluded=[]
for f in sorted((P/'logs').glob('*.out')):
 z=f.read_bytes();err=f.with_suffix('.err')
 if err.exists() and err.stat().st_size:excluded.append(f.name);continue
 a=[]
 for line in z.decode(errors='replace').splitlines():
  if not line.startswith('RECEIPT '):continue
  sig,tag,j,n,h=line.split();name=tag+'-'+j+'.json';f0=R/name
  if not f0.is_file():raise ValueError(name)
  raw=f0.read_bytes()
  if (len(raw),gh(raw))!=(int(n),h):raise ValueError(('stale receipt',name))
  receipts[name]=[len(raw),h,sha(raw)];a.append(name)
 if a:logs.append([f.name,len(z),sha(z),a])
for t in s['classes']:
 for stage in ['paid','agenda','front','width']:
  assert '%s-%d.json'%(stage,t['j']) in receipts,(t,stage)
extras=['cut-16.txt','cut-18.txt','cut-27.txt','cut-31.txt','cut-31-130.txt','cut-39.txt','paid-filter-39.txt','six-18.out','held-27.txt','held-31.txt','held-39.txt','fast-31.txt','fast6-31.txt','look-27.txt']
def extra(name):
 x=(R/name).read_bytes();return [name,len(x),gh(x),sha(x)]
out={'trustedHostCount':s['completeShellClasses'],'receipts':receipts,'typedLogs':logs,'nativeVerifierRecords':list(map(extra,extras)),'exclusions':'A preliminary 45-threshold call inadvertently used the default 46 threshold; an independent literal recomputation rejected it. Its five omitted rows were included on corrected reruns before freeze. Early unbounded exploration, interrupted cloud processes, unclosed rows, partial stdout and exploratory heuristic policies are not accepted as optimality certificates. cut-39.txt is deliberately limited to completed horizons 0,1,2. For cut-31 threshold 129 a nonempty survivor is expected; it is a 130 witness, not a failure to verify the 130 upper.','coverage':'Receipts report what the author actually regenerated. These are not the independent root release gate.'}
(R/'author-receipts.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('AUTHOR-RECEIPTS',len(receipts),len(logs),len(extras))
