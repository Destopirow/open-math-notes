"""Independent full-word count by an edge-type transfer DP. Does not visit a search prefix.
Run labels here are literal tuples of the counts of all consecutive link windows."""
import collections,functools,pathlib,json,sys
def check(y):
    d=pathlib.Path('work')
    C=[s.split()[0] for s in (d/f's{y}.in').read_text().splitlines()]
    rows=[s.split() for s in (d/f'p{y}.out').read_text().splitlines()]
    rate={int(row[1]):int(row[2]) for row in rows if row[0]=='rate'}
    assert len(rate)==30 and all(rate[k]<=rate[k+1] for k in range(1,30))
    cut={11:422,20:358,21:219}[y]
    digits='0123456789';edge={}
    for x in digits:
        for z in digits:
            hits=sum(x+z in t for t in C)
            edge[x,z]=(int(hits>0),int(hits==len(C)))
    D={(x,0,0):1 for x in digits}; report=[]
    for w in range(2,10):
        b=1<<(w-2);nextD=collections.defaultdict(int)
        for (x,m,f),mult in D.items():
            for z in digits:
                em,ef=edge[x,z];nextD[z,m+em*b,f+ef*b]+=mult
        D=nextD
        if w not in (5,6,8,9):continue
        signatures=[tuple(sum((s>>i)&((1<<l)-1)==(1<<l)-1 for i in range(w-l)) for l in range(1,w)) for s in range(1<<(w-1))]
        @functools.lru_cache(None)
        def budget(m,f):
            # Enumerate subsets of OPTIONAL coordinates, then attach all required links.
            opt=m^f; sub=opt; v=set()
            while True:
                v.add(signatures[f|sub])
                if sub==0:break
                sub=(sub-1)&opt
            return rate[len(v)]
        checked=sum(mult for (x,m,f),mult in D.items() if budget(m,f)>cut)
        row=next(row for row in rows if row[:2]==['paid',str(w)])
        assert sum(D.values())==10**w and checked==int(row[3]) and int(row[4])==10**w-checked
        report.append([w,len(D),checked,10**w-checked])
    return report
if __name__=='__main__':print(json.dumps({y:check(y) for y in (11,20,21)},separators=(',',':')))
