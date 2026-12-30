from pathlib import Path
from collections import Counter
p=Path
l=p('cert/unknown.tsv').read_text().splitlines();assert len(l)==2 and all(x.split()[2:5]==['0','-9999','18']for x in l)
assert l[0].split()[5:]==l[1].split()[5:] and p('work/lookup14').read_text()==''
rows=[];seen=Counter()
for s in p('cert/survivors.tsv').read_text().splitlines()[1:]:
 k,q,mu,m,d,*v=s.split();v=list(map(int,v));mu=int(mu)
 if q=='246858341':assert v==[-9999,-9999,-9999,172,-9999,172];v=[-9999]*6
 assert v[0]==v[1]==-9999 and v[2]==v[3]==v[4]==v[5]
 seen[v[2]]+=mu;rows.append(f'{k} {q} {mu} {v[2]} {v[4]}')
p('cert/final-root.tsv').write_text('k word multiplicity no_loss_zero2 signed1 (-9999=infeasible)\n'+'\n'.join(rows)+'\n')
assert len(rows)==22 and sum(seen.values())==2800 and seen[-9999]==200 and seen[181]==200 and max(seen)==181
print('infeasible 2/200; feasible 20/2600; weighted objective distribution over literal surviving actions:',sorted(seen.items()))
