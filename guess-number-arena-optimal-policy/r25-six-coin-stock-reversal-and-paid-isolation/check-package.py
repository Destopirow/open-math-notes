from pathlib import Path
import hashlib,json
P=Path(__file__).resolve().parent;R=P/'records';J=lambda f:json.loads((R/f).read_bytes())
gh=lambda x:hashlib.sha1(b'blob '+str(len(x)).encode()+b'\0'+x).hexdigest()
s=J('summary.json');a=J('author-receipts.json');assert s['globalBracket'][0]==15464660+s['gain4']+8 and s['globalBracket'][1]==21318993
assert s['fixed']==[1200766+s['gain4'],1262055-s['upperDrop4']]
u=J('union-early.json' if s['partial'] else 'union.json')
assert [u['worlds'],u['mass'],sorted(u['subsumed5']),u['signed']['six']]==[986410,3628800,[3,81,85,86,90,91],[362,97,0,0]] and u['R6']==s['six']
w=J('winner31.json');assert len(w['aliases'])==10 and w['aliases']==[['G','08'+str(d)+'7',1] for d in range(10)]
for k,(n,h,z) in a['receipts'].items():
 x=(R/k).read_bytes();assert (len(x),gh(x),hashlib.sha256(x).hexdigest())==(n,h,z),k
for k,n,h,z in a['nativeVerifierRecords']:
 x=(R/k).read_bytes();assert (len(x),gh(x),hashlib.sha256(x).hexdigest())==(n,h,z),k
rn=J('tariff-native.json');assert len(rn)==18 and len({v['pi'] for v in rn})==6
assert {tuple(v['signed']) for v in rn}=={(45,36,0,0),(44,34,0,2),(46,36,0,0)}
G=json.loads((P/'hosts.json').read_bytes());closed={t['j'] for t in s['classes']};assert len(G)==31 and all(g['j'] in closed for g in G if g['ct']>1 or g['m']>3)
assert s['completeShellHistories']==sum(g['ct'] for g in G if g['j'] in closed)
print('COLD-PACKAGE',s['globalBracket'],s['fixed'],s['completeShellHistories'],s['completeShellClasses'],len(a['receipts']))
