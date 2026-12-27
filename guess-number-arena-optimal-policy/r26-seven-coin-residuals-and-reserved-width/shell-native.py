from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda f:json.loads(f.read_bytes())
import sys
G={g['j']:g for n in ('hosts.json','hosts37.json')for g in read(P/n)};A=read(R/'native-atlas.json');assert len(G)==31 and len(A)==36 and sum(t['upper']-t['old'] for t in A)==860
allow=read(R/'closed-class-ids.json') if (R/'closed-class-ids.json').exists() else sorted(j for j in G if all((R/f'{s}-{j}.json').is_file()for s in ['paid','agenda','front','width']))
complete=set(allow);survey=[];active=[]
def trans(t,pi):return ''.join(pi[int(d)]for d in t)
def conv(z,C,pi):
 if z is None:return None
 (o,q,c),subs=z;return [{'L':138,'R':139,'Y':137}.get(o,128+c),trans(q,pi),[[trans(C[i],pi),conv(s,C,pi)]for i,s in subs]]
for z in A:
 j=z['j'];g=G[j];f=R/f'quick-{j}.json';exact=j in complete
 choices=[(k,read(R/f'{k}-{j}.json')) for k in ['quick','wide','agenda'] if (R/f'{k}-{j}.json').exists()]
 if not choices:continue
 source,src=next((v for v in choices if v[0]=='agenda'),max(choices,key=lambda v:v[1]['F'])) if exact else max(choices,key=lambda v:v[1]['F']);k=src['F'];lo=z['old'];hi=z['upper'];assert k<=hi
 if exact:
  a=read(R/f'front-{j}.json');w=read(R/f'width-{j}.json');assert a['global'][0]==k and int(w['fullMask'])==(1<<z['n'])-1
  assert src['paid']==read(R/f'paid-{j}.json')['r']['v'] and k>=lo
  if f.exists():assert read(f)['F']<=k
 pl=conv(src['policy'],g['C'],z['pi']);sc=rec(sorted(z['C']),4,z['M'],pl);assert sc[0]==k
 survey.append([j,z['id'],z['sec'],z['site'],z['n'],z['m'],lo,k,hi,exact,sc,source]); 
 if exact or k>lo:active.append(dict(z,v=k,plan=pl,signed=sc,exact=exact,source=source,capAfter=k if exact else hi))
(R/'four-survey.json').write_text(json.dumps(survey,separators=(',',':'))+'\n');(R/'active-four.json').write_text(json.dumps(active,separators=(',',':'))+'\n');print('SURVEY',len(survey),len(complete),'active',len(active),'achievable gain',sum(r['v']-r['old']for r in active),'upper drop',sum(r['upper']-r['capAfter']for r in active))
