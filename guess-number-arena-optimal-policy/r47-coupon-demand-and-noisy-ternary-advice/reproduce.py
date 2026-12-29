#!/usr/bin/env python3
"""Self-contained offline driver. No external software/solver fetched."""
import json,subprocess as S,sys,hashlib,os,concurrent.futures as cf
from pathlib import Path
D=Path('work');D.mkdir(exist_ok=True)
def r(args,inp=None,out=None):
 with (open(inp,'rb') if inp else open('/dev/null','rb'))as i:
  if out is None:S.run(list(map(str,args)),stdin=i,check=True)
  else:
   with open(out,'wb')as o:S.run(list(map(str,args)),stdin=i,stdout=o,check=True)
def cc(pair):
 a,b=pair;r(['g++','-std=c++17','-O3',*([]if os.environ.get('PORTABLE')=='1'else['-march=native']),a,'-o',D/b])
def build():
 r(['python3','src/mkopt.py']);r(['python3','src/mktight.py'])
 pairs=[('src/bank.cpp','bank'),('src/gate.cpp','server'),('src/local.cpp','local'),('src/seed.cpp','seed'),('src/fast.cpp','fast'),('src/strong.cpp','strong'),('src/equiv.cpp','equiv'),('src/cube.cpp','cube'),('src/join.cpp','join'),('work/local-tight.cpp','local-tight'),('work/gate-tight.cpp','server-tight')]
 with cf.ThreadPoolExecutor(max_workers=2)as pool:list(pool.map(cc,pairs))
def native():
 r(['node','src/extract.cjs']);r(['python3','src/gen.py','native'])
 for y,q,c in [(22,'60475',2),(12,'14505',3)]:r([D/'equiv',q,c],D/f'p{y}.in',D/f'e{y}.txt')
 r(['python3','src/exchange.py']);r(['python3','src/cube.py']);r(['node','src/ledger.cjs']);r(['python3','src/stocks.py']);r(['node','src/transport.cjs'])
def advice():
 r(['python3','src/gen.py','advice']);r([D/'join',*(D/f'l{y}.bank.idx'for y in [41,32,40])],out=D/'triples.txt')
 for y in [41,32,40]:r([D/'strong',D/f'l{y}.bank'],D/f'l{y}.in',D/f'l{y}.strong')
 r(['python3','src/special.py']);r(['python3','src/pricefacts.py'])
 r(['python3','src/advice.py']);r(['python3','src/noise.py']);r(['python3','src/curve.py'])
def bundle():
 ps=['boxes.json','nodes.json','ledger.json','transport.json','installed-new.json','stock-rows.json','special.json','advice.json','quarter-oracles.json','curve-oracles.json','curve.json','e22.txt','e12.txt']
 for pat in ['n*.local','n*.swap','*.seed','t*.price','*.cube','price*.json','weighted-price*.json','curve-price*.json']:ps+=sorted(p.name for p in D.glob(pat))
 return sorted(set(ps))
def check():
 r(['python3','src/verify.py',str(D)])
 if Path('cert/SHA256.json').exists():
  H=json.loads(Path('cert/SHA256.json').read_text());assert sorted(H)==bundle()
  for p,h in H.items():assert hashlib.sha256((D/p).read_bytes()).hexdigest()==h,p
def verify():
 r(['python3','src/verify.py','cert'])
 if Path('MANIFEST.json').exists():
  for p,h in json.loads(Path('MANIFEST.json').read_text()).items():assert hashlib.sha256(Path(p).read_bytes()).hexdigest()==h,p
def main():
 cmd=sys.argv[1]if len(sys.argv)>1 else'verify'
 if cmd=='all':build();native();advice();check()
 else:{'verify':verify,'build':build,'native':native,'advice':advice,'check':check}[cmd]()
if __name__=='__main__':main()
