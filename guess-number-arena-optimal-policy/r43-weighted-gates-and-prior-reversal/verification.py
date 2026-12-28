"""Committed evidence format: compressed text receipts + exact binary census hashes."""
import hashlib as H,pathlib as P,json,base64,gzip,subprocess as S,sys
W=P.Path('work');R=P.Path('records');load=lambda p:json.loads(P.Path(p).read_text());sha=lambda b:H.sha256(b).hexdigest()
def objects():
 e=load(R/'evidence.json');compressed=b''.join(base64.b64decode(P.Path(p).read_text()) for p in e['chunks']);assert sha(compressed)==e['gzip'];raw=gzip.decompress(compressed);assert sha(raw)==e['raw'];o=json.loads(raw);assert {k:sha(s.encode())for k,s in o.items()}==e['files'];return o,e
def checkfixed():
 for p,s in load('MANIFEST.json')['files'].items():assert sha(P.Path(p).read_bytes())==s,p
 for p,a in load('UPSTREAM.json')['pins'].items():
  b=P.Path(p).read_bytes();assert sha(b)==a['sha256'] and H.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==a['blob'],p
def checkfull():
 o,e=objects();checkfixed()
 for k,s in o.items():assert (W/k).read_text()==s,k
 for k,s in e['derived_binary'].items():assert sha((W/k).read_bytes())==s,k
 for k,p in [('ledger.json',R/'ledger.json'),('literal.json',R/'prior.json'),('checks.json',R/'checks.json'),('installed-1507.json',P.Path('plans/installed-1507.json'))]:
  assert (W/k).read_bytes()==p.read_bytes(),k
 print(f"full check: {len(o)} receipts and {len(e['derived_binary'])} rebuilt banks; both native signs and 2D fee laws match")
def verify():
 checkfixed();o,e=objects();W.mkdir(exist_ok=True);(W/'tilt').mkdir(exist_ok=True)
 for k,s in o.items():(W/k).write_text(s)
 S.run(['node','src/prep.cjs'],check=True,stdout=S.DEVNULL)
 for argv,key,p in [(['node','src/ledger.cjs'],'ledger.json',R/'ledger.json'),([sys.executable,'src/sign.py'],'literal.json',R/'prior.json')]:
  out=S.check_output(argv);(W/key).write_bytes(out);assert out==p.read_bytes()
 assert (W/'installed-1507.json').read_bytes()==P.Path('plans/installed-1507.json').read_bytes()
 for y,t in [(11,380),(20,330)]:
  k=str(y);l=load(R/'checks.json')[k];r=(W/f'res{y}.out').read_text().splitlines()[-1].split();assert l['firstResidualUpper']==int(r[5]) and l['whole'][1]==t-1 and l['freshResiduals']==int(r[3]);assert l['paidAtMost']<l['whole'][0]
 print(f"{len(o)} checksummed receipts; two native parent scores, all fee rows, 18 rays, prior square replayed; quick verification is not full-bank recomputation")
