from pathlib import Path
from collections import defaultdict,Counter
import json,math
def load(deck='deck.txt',source='roots.txt'):
    roots={}
    for row in map(str.split,open(source)):
        j=int(row[0]);roots[j]={'r':list(map(int,row[:16])),'T':row[16:],'s':{},'v':{},'p':[]}
    for a in map(str.split,open(deck)):
        if a[0]=='J':z=roots[int(a[1])];z['c']=list(map(int,a[2:]))
        elif a[0]=='S':z['s'][int(a[1])]=tuple(map(int,a[2].split(',')))
        elif a[0]=='V':z['v'][int(a[1]),int(a[2])]=tuple(map(int,a[3:]))
        else:
            assert a[0]=='P'
            z['p'].append((int(a[1]),a[2],int(a[3]),int(a[4]),tuple(map(int,a[5:]))))
    return roots
def layers(T):
    W=[math.factorial(9-len(t)) for t in T]
    b,d=min(W),max(W)-min(W)
    return b,d,W.count(max(W)) if d else 0
def cost(T):
    return math.prod(len(a-{'-'})+1 for i in range(9) for a in [{t[i] if i<len(t) else '-' for t in T}] if len(a)>1)
def select(roots,focus=False):
    jobs={}
    for j,z in roots.items():
        r=z['r'];b,d,h=layers(z['T'])
        floor=z['c'][0] if focus else max(r[1],*r[4:8])
        w={}
        for i,q,old,bill,keys in z['p']:
            if bill<=floor:continue
            for k in keys:
                _,cheap,paid,*_=z['v'][k,i]
                if cheap>=paid:continue
                S=z['s'][k]
                for group,ids in enumerate([S,tuple(t for t in S if t<h)]):
                    if len(ids)<9:continue
                    if min(len(ids),r[8+group])<9:continue
                    w[ids]=min(w.get(ids,10**8),cheap)
        for ids in w:
            x=(j,ids);jobs[x]=[z['T'][i] for i in ids]
    return jobs
def make(fn,L):
    with open(fn,'w') as f:
        for i,((j,ids),T) in enumerate(L):print(i,j,','.join(map(str,ids)),*T,file=f)
if __name__=='__main__':
    roots=load();pri=set(map(int,open('priority.txt')));a=select(roots);b=select(roots,True)
    W=[x for x in b.items() if x[0][0] in pri]+[x for x in b.items() if x[0][0] not in pri]
    make('needs.txt',W)
    print('jobs',len(a),len(b),sum(cost(T) for T in b.values()),Counter(len(t)//10 for t in b.values()))
    for j,z in list(roots.items())[:13]:
        g=[t for (x,I),t in b.items() if x==j]
        print(j,z['c'][:4],len(g),sum(cost(x) for x in g),sum(len(t) for t in g))
    print('max',max(map(len,b.values())),max(map(cost,b.values())))
