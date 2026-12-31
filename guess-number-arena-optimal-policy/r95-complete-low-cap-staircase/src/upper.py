"""Run integer support tests on every admissible third family; synthesize exact plateaus/transition constraints."""
from __future__ import annotations
from fractions import Fraction as F
from pathlib import Path as P
from collections import Counter
from os import environ
import subprocess as sp,json
B=P(environ['R95_BUNDLE']); cert=P('cert')
ends=[592,595,596,597,600,602,606,608,610]
starts=[585]+[e+1 for e in ends[:-1]]
vals=['12682/17563','2593/3579','40659/55417','8196/11155','1027/1353','3304/4327','18129/23729','1009/1249','115/139']
def rows(p):return [l.split()for l in P(p).read_text().splitlines()]
def save(f,x):P(f).write_text(json.dumps(x,indent=2,sort_keys=True)+'\n')
ws={e:(B/f'inputs/dual-{e}.txt').read_text().strip()for e in ends}
a=sp.check_output(['work/confirm'],text=True,input='\n'.join(ws.values())+'\n').splitlines();assert len(a)==1+4*len(ends)
b=sp.check_output(['work/cell'],text=True,input='\n'.join(ws.values())+'\n').splitlines();assert len(b)==2*len(ends)
# This fixed short list includes every obstruction after the initial common-budget upper on the target intervals.
short='138:176 138:671 138:781 138:271 138:357 138:753 138:172 138:140 138:750 138:057'.split()
g=sp.check_output(['work/r95weighted',*short],text=True,input=''.join(f'{e} {ws[e]}\n'for e in ends))
(cert/'r95-weighted.tsv').write_text(g);ref={};e=None
for t in map(str.split,g.splitlines()):
 if t[0]=='direction':e=int(t[1]);ref[e]={}
 elif t[0]=='root':q=t[1];assert q not in ref[e];ref[e][q]=list(map(int,t[2:]));assert len(ref[e][q])==26
for e in ends:assert set(ref[e])==set(short)
profiles={}; nums={}; T={}
for j,(start,e,goal)in enumerate(zip(starts,ends,vals)):
 w=list(map(int,ws[e].split()));assert len(w)==45 and min(w)>=0;D=sum(w);nums[e]=D
 pref=f'd{e}';(cert/(pref+'-clean.tsv')).write_text('\n'.join([a[0],*a[1+4*j:1+4*(j+1)]])+'\n')
 (cert/(pref+'-big.tsv')).write_text('\n'.join(b[2*j:2*j+2])+'\n')
 path=cert/(pref+'-base.tsv')
 path.write_text(sp.check_output(['python3','src/global.py',pref,str(B/f'inputs/dual-{e}.txt')],text=True))
 base={t[1]:list(map(int,t[5:]))for t in rows(path)if t[0]=='root'}
 assert len(base)==97 and all(len(z)==26 for z in base.values())
 u={q:[min(a,b)for a,b in zip(z,ref[e].get(q,z))]for q,z in base.items()};profiles[e]=u
 mix=json.loads((B/f'inputs/primal-{e}.json').read_text());F0=F(goal);assert F(mix['floor'])==F0 and max(t[3]for t in mix['tickets'])<=start
 assert all(F(max(v[c-585]for v in u.values()),D)==F0 for c in range(start,e+1))
 def active(c):return sorted(q for q,v in u.items()if F(v[c-585],D)==F0)
 assert all(t[1]in active(start)for t in mix['tickets'])
 T[e]=dict(cap=[start,e],fairness=goal,dual_total=D,max_support=int(F0*D),tickets=len(mix['tickets']),tight_names_in_mix=sum(sum(F(t[0])for t in mix['tickets']if t[2]>>i&1)==F0 for i in range(45)),active_at_first=active(start),active_at_last=active(e),coarse_offenders=sorted(q for q,v in base.items()if F(v[e-585],D)>F0))
 print(start,e,goal,'tickets',len(mix['tickets']),'coarse exceptions',*T[e]['coarse_offenders'])
save(cert/'r95-staircase.json',T);save(cert/'r95-profiles.json',profiles)
# Every optimal next-step lottery is on the equality face of its own price direction.
# At the first cost in the new interval, any ticket that exceeds the previous bound must
# (i) cost exactly this first cost and (ii) have its root among these feasible bridge types.
bridges=[]
for j in range(1,len(ends)):
 old=ends[j-1];e=ends[j];first=starts[j];assert first==old+1
 U=T[old]['max_support'];D=nums[old];cap=first-585;r=T[e]['active_at_first']
 g={q:profiles[old][q][cap]for q in r if profiles[old][q][cap]>U};V=max(g.values());p=F(T[e]['fairness']);lb=(p*D-U)/(V-U);assert 0<lb<=1
 mix=json.loads((B/f'inputs/primal-{e}.json').read_text())
 share=sum(F(t[0])for t in mix['tickets']if t[3]==first and t[1]in g)
 assert lb<=share
 bridges.append(dict(first_cap=first,old_total=D,old_support=U,new_support_ceiling=V,required_joint_mass=str(lb),witness_joint_mass=str(share),eligible_roots=g))
 print('transition',first,'mass >=',lb,'on exact price and types',*sorted(g),'observed',share)
save(cert/'r95-bridges.json',bridges)
