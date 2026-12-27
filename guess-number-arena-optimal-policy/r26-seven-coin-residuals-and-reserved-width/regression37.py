from pathlib import Path
P=Path(__file__).resolve().parent;R=P/'records'
exec((P/'independent-native-base.py').read_text().split('class Node:')[0]);read=lambda p:json.loads(p.read_bytes());g=next(x for x in read(P/'hosts37.json')if x['j']==5284);C=g['C'];w=list(map(weight,C));assert len(C)==37 and len(set(w))>1
s=1<<36;chunks=lambda m:[s//512**k%512 for k in range(m)];mass=lambda c:sum(w[9*j+k]for j,v in enumerate(c) for k in range(9)if (v>>k)&1);assert mass(chunks(4))==0 and mass(chunks(5))==w[36]>0
agenda=read(R/'agenda-5284.json');pol=agenda['plans'][4];n=next(x for x in read(R/'native-atlas.json') if x['j']==5284)
def conv(p):
 if p is None:return None
 (o,q,c),kids=p;tr=lambda t:''.join(n['pi'][int(d)] for d in t);return [{'L':138,'R':139,'Y':137}.get(o,128+c),tr(q),[[tr(C[i]),conv(child)] for i,child in kids]]
score=rec(n['C'],4,n['M'],conv(pol));assert score[0]==100==agenda['cheap']
legacy=(R/'front37-original-mismatch.txt').read_text().strip();assert '[[98,94],[100,94]]' in legacy
f=R/'front-5284.json';true=read(f)if f.exists()else None
if true:assert true['ub'][3:]==[100,94] and true['global'][0]==118
out=dict(j=5284,namedBit=s,lastCanonical=C[36],nativeWeight=w[36],fourPanelMass=0,fivePanelMass=w[36],oldFront=legacy,actualCheap=score,correctedFront=true);(R/'panels37.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print('LAST-BIT',w[36],score,'fresh frontier independently completed?',bool(true))
