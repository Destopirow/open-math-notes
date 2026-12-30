from entry import *
from copy import deepcopy
def dump(name,o): Path('cert/'+name).write_text(json.dumps(o,separators=(',',':'))+'\n')
A,T=entry(); CC=split(T,130,'4046'); P=read('inputs/A.r69.json')
Q=deepcopy(P);par=next(p for t,p in Q[2] if t in T)
old=deploy(P,A,8,{8,9}); receipts=[]
for grp,r,k,w,base,peak in [(12,(0,0),139,'45030',189,192),(16,(1,1),129,'20805',160,161)]:
 S=CC[r];row=next(e for e in par[2] if e[0] in S)
 rows=Path('cert/search'+str(grp)+('.tight'if grp==12 else '')).read_text().splitlines()
 rec=next(l.split(maxsplit=7) for l in rows if l.startswith('H ') and l.split()[3:7]==[str(k),w,str(peak),'1'])
 tree=json.loads(rec[-1]);assert tree[:2]==[k,w]
 prev=deploy(row[1],S,6,{4,7,8,9});after=deploy(tree,S,6,{4,7,8,9});assert meas(prev)[0]==base and meas(after)[0]==peak;row[1]=tree
 receipts.append([grp,len(S),sum(map(wt,S)),meas(prev),meas(after),sorted(Counter(after[t]-prev[t] for t in S).items())]);print('true-arm',receipts[-1])
new=deploy(Q,A,8,{8,9});changed=set(CC[0,0])|set(CC[1,1]);assert all(new[t]==old[t] for t in A if t not in changed)
for N,C in [('otherA',[t for t in A if t not in T]),('parent',T),('A',A)]:print(N,len(C),sum(map(wt,C)),meas({t:old[t]for t in C}),meas({t:new[t]for t in C}))
assert meas(new)[0]-meas(old)[0]==4
for r,S in sorted(CC.items()): print('arm',r,len(S),sum(map(wt,S)),meas({t:new[t]for t in S}))
dump('A.new.json',Q);Path('cert/signed.tsv').write_text('name\tweight\told\tnew\n'+''.join(f'{t}\t{wt(t)}\t{old[t]}\t{new[t]}\n' for t in A))
print('digests',digest(old),digest(new))
