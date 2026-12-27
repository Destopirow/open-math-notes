from pathlib import Path
from itertools import chain
import json,hashlib,sys
p=Path(__file__).resolve().parent;K=p/'records';j=lambda q:json.loads(q.read_bytes());d=lambda n:j(K/(n+'.json'));gh=lambda b:hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest();sha=lambda b:hashlib.sha256(b).hexdigest()
s=d('summary');hp=j(p/'hosts.json');bounds=[]
for h in hp:
 k=h['j'];a=d('agenda-'+str(k));w=d('width-'+str(k));f=d('front-'+str(k));p1=d('paid-'+str(k));N=len(a['facts'])+1
 b=K/('bills-%d.json'%k);q=K/('uncap-0-%d-%d.json'%(N,k));aa=[k,h['ct'],h['m'],a['F'],a['paid'],a['booked'],a['hist'],sum(w0['named'] for w0 in w['out']),N,None,None]
 if b.is_file() or q.is_file():
  B=j(b if b.is_file() else q);assert len(B)==N
  if b.is_file() and q.is_file():assert j(b)==j(q)
  aa[9]=N;aa[10]=b.name if b.is_file() else q.name
 else:
  L=p/('logs/ready-bills-%d.jsonl'%k);aa[9]=0 if not L.is_file() else len(L.read_text().splitlines());aa[10]='partial' if aa[9] else None
 bounds.append(aa)
assert len(bounds)==15
logs=[];records={};logtext={}
for f in sorted((p/'logs').glob('*.out')):
 data=f.read_bytes()
 if not data:continue
 err=f.with_suffix('.err');eb=err.read_bytes() if err.is_file() else b''
 if eb:continue
 text=data.decode()
 receipts=[]
 for line in text.splitlines():
  if not line.startswith('RECEIPT '):continue
  _,tag,host,n,git=line.split();d0=K/(tag+'-'+host+'.json');s0=d0.read_bytes();assert (int(n),git)==(len(s0),gh(s0)),line
  receipts.append([tag,int(host),int(n),git]);records[tag+'-'+host]=git
 if len(receipts)==0:
  if f.stem not in ['affine5','affine5-final','next6','harvest5','prefix5','prefix5-final','python-joint','regenerate5','small5','trie5','trie5-final','verify5','verify5-cross','joint-cut','sites4','union','check-union','next36','five-all']:continue
 logs.append([f.name,len(data),sha(data),receipts]);logtext[f.name]=text
out={'balance':'author verification, not root A/B','shellColumns':['J','count','m','full','upfront','prebook','hist','literalWidthFaces','physicalBillsInclAnchor','uncappedAltBillsRun','data'], 'shell':bounds,'primaryPaidChecks':[[k,d('paid-independent-'+str(k))['best'],d('paid-independent-'+str(k))['raw']] for k in [4190,5278,5790]],'rescueRaw':[[k,d('paid-'+str(k))['r']['check']['raw']] for k in [1633,5924,2000]],'initialBroadCache':'For J1633 wide uncapped Map exceeded Javascript maximum; for J5924 a bulk process was killed without a completed paid receipt. Those attempts are not accepted. All three uniform cases used the exact bounded-memo route, without limiting candidate words.', 'coldReceiptCount':len(records),'logs':logs,'sourceHashOfAuditLogSHA256':sha(json.dumps(logtext,ensure_ascii=False,separators=(',',':')).encode()+b'\n'),'literalFive':d('five-summary'),'union':s,'independentPython':d('python-joint'),'scope':'Data and captured completed stdout/stderr filtering are provenance. The word independent describes separate finite algorithms of the author, not the root reviewer.'}
(p/'AUTHOR-RECEIPTS.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
(K/'captured-completed-stdout.json').write_text(json.dumps(logtext,ensure_ascii=False,separators=(',',':'))+'\n')
m='''# R24 — What changes when one can act a coin earlier?

**Author-generated candidate summary**, conditional on verified R23. See independent audit for publication. Whole attainable / outer bracket **[%d, %d] / 10!**. The inherited fixed-four-coin conditional bracket becomes **[%d, %d]**. Relative to R23, the reachable numerator rises **%d**: +364 at 187 real five-coin sites, +%d independently on the complete actual size-35 four-coin shell. Only the latter changes the old conditional b4 ledger. Its conditional upper falls %d; the unrestricted global upper is unchanged. Remaining older b4 population: 1,300 weighted entries, 695 role classes, residual gap 61,289.

* **Earlier physical decision:** all 7,870 sites / 28,510 true names with 2–6 candidates at b5 and M992, both optima proved exactly: 713,877 with a free new opener versus 713,623 with each old opener locked, incumbent 713,611. Thus 160 *must change the first word*; 6 other sites repair an unchanged opener's continuation. Add 21 extra perfect fresh rows. Total native replacement: 5565→5929, all 1,035 selected true targets guessed correctly. [Proof, worked example and scope](FIVE-COIN.md).
* **Choice of first fee matters:** even optimizing the first word and all later moves on R23's native17016, a one-spelling paid portfolio achieves 42 only by paying first. Any fresh first plus one global paid spelling yields ≤41. Two paid spellings reach full 44. No additional arena gain for discovering this separation. [Complete inventory and native plans](PORTFOLIO.md).
* **Actual 35-name shell:** 22 histories / 16 F roles / 15 classes, all original gaps (534) closed. J4190 has two different real incoming digit maps with multiplicities 7 and 1. J5278 m5 and J5790 m6 were not replaced with short surrogates. [Four-coin proof](SIZE-35.md), [joint ledger](summary.json).
* **Next measurable challenge:** 18-name parent at six coins, held physical first exactly 90 (already includes two repaired siblings); an alternative scout only reaches 88. [What remains open](NEXT.md).

| J | actual histories | m | exact | paid first | prebook fee | histogram fee | literal width × partition rows |
|---:|---:|---:|---:|---:|---:|---:|---:|
'''%(s['global'][0],s['global'][1],*s['fixed'],s['global'][0]-15464290,s['actualB4'][2],s['actualB4'][3])
m+=''.join('| '+' | '.join(map(str,row[:8]))+' |\n' for row in bounds)
m+='\nSigned [score, correct, wrong, safe] totals on strictly improved b4 histories: **'+str(s['nativeB4Strict'])+'**. Combined disjoint physical prefix trie: '+str(s['unionNodes'])+' nodes, '+str(s['disjointTargets'])+' original names, each measured against all 986,410 legal targets with prior total 3,628,800. Conditional-only improvements are not added to attainable score. Memory, runtime and offline certificates are not an official contest submission.\n\n[中文摘要](ZH.md) · [Offline reproduction](REPRODUCE.md) · [independent root handoff](INDEPENDENT-HANDOFF.md) · [precedents](PRIOR.md) · [what actually ran](AUTHOR-RECEIPTS.json).\n'
(p/'README.md').write_text(m)
print('READY SUMMARY',len(logs),len(records),bounds)
