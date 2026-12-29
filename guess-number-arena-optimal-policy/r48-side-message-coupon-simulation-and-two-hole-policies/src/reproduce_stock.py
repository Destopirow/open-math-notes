from pathlib import Path
import subprocess as s,sys,json,os,hashlib
R=Path(__file__).resolve().parents[1];os.chdir(R);D=Path('work');D.mkdir(exist_ok=True);i='k31_12'
def run(cmd,ip=None,op=None):
 with (open(ip,'rb')if ip else open(os.devnull,'rb'))as f,(open(op,'wb')if op else open(os.devnull,'wb'))as o:s.run(list(map(str,cmd)),stdin=f,stdout=o,check=True)
for k in ['atlasbank','local','seed','stockaux','stockpair']:
 if not (D/k).exists():run(['g++','-O3','-std=c++17',Path('src')/(k+'.cpp'),'-o',D/k])
run(['node','src/siblings.cjs']);p=D/(i+'.in');bank=D/(i+'.pbank');run([D/'atlasbank',bank],p);run([D/'seed',4],p,D/(i+'.seed4'));run([D/'stockaux'],p,D/(i+'.aux'))
for F in (30,102):run([D/'stockpair',bank,F],p,D/(i+'.F'+str(F)));run([D/'local',bank,6,F,0],p,D/(i+'.fresh'+str(F)))
bank.unlink();run(['node','src/backing.cjs'],op=D/'backing.json');assert (D/'backing.json').read_bytes()==Path('cert/backing.json').read_bytes()
print('mixed-alphabet paired-coupon exchange exact 73 -> 85; full seed/refinement and witnessed trees passed')
