from prep import *
nat=json.loads((d/'cert/native.json').read_text());src=(d/'inputs/r62.row0.wlook').read_text().splitlines();counts=collections.Counter();distr=collections.defaultdict(collections.Counter)
for l in src:
 if l.startswith('D '):
  _,w,v,n=l.split();distr[int(w)][int(v)]+=int(n)
jobs=(d/'work/jobs').read_text().splitlines();rows=[l.split()for l in(d/'cert/frontier.txt').read_text().splitlines()if l.startswith('T ')]
for line,(_,k,q,ub0,u1,a,l,u) in zip(jobs,rows,strict=True):
 assert line==f'{k} {q} {ub0}' and int(l)<=int(u)<=min(int(ub0),int(u1))
 hist=distr[len(q)];hist[int(ub0)]-=1;hist[int(u)]+=1
cells=(d/'cert/frontier.txt').read_text().splitlines();assert cells[-1]=='E 258 163 56 1021'
ceil={w:max(v for v,n in h.items()if n)for w,h in distr.items()};assert max(ceil.values())==163 and all(n>=0 for h in distr.values() for n in h.values())
foc={k+':'+q:[int(v),int(u)]for _,k,q,v,u,p in(l.split(' ',5)for l in(d/'cert/focus.txt').read_text().splitlines()if l.startswith('T '))}
red=(d/'cert/RED.txt').read_text().splitlines();gr=(d/'cert/GREEN.txt').read_text().splitlines()
assert 'T 146971079 20066689 169 147 154'in red and sum(int(l.split()[5])for l in gr if l.startswith('G '))==6307
assert (d/'cert/PAID.txt').read_text().splitlines()[-1].split()[:6]==['T','6476','29731','0','0','142']
assert nat['A.deploy']['new'][0]==22051 and nat['B.deploy']['new'][0]==22005
T,sp0=resolve_alt=None,None
other=663;ach=742-156;otherB=21225;newA=22051
out=dict(eligible=258,priced_cells=56,distinct_projection_stocks=1021,fresh_upper=ceil,paid_upper_by_mode={'G':145,'R':146,'L':133,'Y':55},focus=foc,row77=[156,163],alternative_B375=[156+ach,163+other],others8_actual=ach,others8_upper=other,B_unchanged_siblings_actual=otherB,B_incumbent375=22005-otherB,A_threshold=newA+1-otherB,B_fixed_first_C12_upper=otherB+163+other,new_global_numerator=[15465847+(22051-22042),21318993],unchanged_fixed4=[1200950,1248682])
assert out['alternative_B375']==[742,826] and out['A_threshold']==827 and out['B_fixed_first_C12_upper']==newA
wr(d/'cert/conclusion.json',out);print(json.dumps(out,sort_keys=True))
