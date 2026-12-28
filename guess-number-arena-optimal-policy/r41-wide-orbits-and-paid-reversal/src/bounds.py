"""Audit exhaustive per-lane multiplicities, thresholds, wide banks, and all-family ledger."""
import json,pathlib,collections
d=pathlib.Path('work'); out=[]
def lines(f):return [row.split() for row in (d/f).read_text().splitlines()]
for y in [11,20,21]:
    ranks=dict(tuple(map(int,z)) for z in lines(f'rank{y}.txt'))
    mo=lines(f'mu{y}.out'); pay=lines(f'p{y}.out')
    end={int(z[1]):list(map(int,z[2:])) for z in mo if z[0]=='end'}
    upperPaid=max(int(z[-1]) for z in pay if z[0]=='paid')
    fresh=[];rad=[]
    for w in [1,2,3,4,7]:
        zs=lines(f'g{y}-{w}.out');ln=[list(map(int,z[1:])) for z in zs if z[0]=='lane']
        # w mode counts rank #shape maxU #atmax firstword firstmode
        assert [a[1] for a in ln]==list(range(4)) and all(a[2]==10**w*(max(1,w-1) if a[1]==3 else 1) for a in ln)
        assert max(a[3] for a in ln)==ranks[w]
        mass={int(z[1]):int(z[2]) for z in zs if z[0]=='cap'}
        base=max(a[5] for a in ln)
        assert max(mass)==base and sum(mass.values())==sum(a[2] for a in ln)
        t,n,best,allow=end[w];assert allow==max(t-1,best)
        assert [list(map(int,z[1:])) for z in zs if z[0]=='gate']==[[t,n]]
        gs=[tuple(map(int,z[1:])) for z in zs if z[0]=='candidate']
        looks=[tuple(map(int,z[1:])) for z in mo if z[:2]==['look',str(w)]]
        assert [z[:4] for z in looks]==gs and len(looks)==n and all(z[3]>=t and z[4]<=z[3] for z in looks)
        assert max((z[4] for z in looks),default=0)==best and all(k>=0 for k in mass)
        fresh.append(min(base,allow));rad.append(dict(w=w,physical=sum(mass.values()),rank=ranks[w],laneMax=[a[5] for a in ln],rootRelax=base,gate=t,physicalGate=sum(v for k,v in mass.items() if k>=t),gateRows=n,gateMax=best,upper=fresh[-1]))
    paidRows={int(z[1]):{ 'redChecked':int(z[3]),'redSkipped':int(z[4]),'redLiteralMax':int(z[5]),'redSkipMax':int(z[6]),'greenPhysical':int(z[10]),'greenMax':int(z[11]),'yellowCap':int(z[16]),'lcsCap':int(z[19]),'upper':int(z[-1]) } for z in pay if z[0]=='paid'}
    for w,p in paidRows.items():
        assert p['redChecked']+p['redSkipped']==10**w and p['greenPhysical']==10**w*(w-1)
        assert p['upper']==max(p[k] for k in ('redLiteralMax','redSkipMax','greenMax','yellowCap','lcsCap'))
    out.append(dict(y=y,paid=paidRows,paidUpper=upperPaid,fresh=rad,allUpper=max([0,upperPaid]+fresh)))
print(json.dumps(out,separators=(',',':')))
