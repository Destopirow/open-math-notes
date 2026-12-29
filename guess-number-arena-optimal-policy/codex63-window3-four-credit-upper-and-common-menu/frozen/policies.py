"""Literal policies for three conditional G experiments; Python verifier."""
from panel import panel
from menu import menu
from collections import defaultdict
from pathlib import Path
from itertools import product
import json,math
def key(q):
    table={}
    h=1
    for t in q:h=h*8+table.setdefault(t,len(table))
    return h
def decode(q,live,word):
    pos=[i for i in live if i<len(q)]
    v=str(word).zfill(len(pos)) if pos else ''
    pi={}
    for i,d in zip(pos,v):assert pi.setdefault(q[i],d)==d
    assert len(pi)==len(set(pi.values()))
    for d in '0123456789':
        if d not in pi:pi[d]=min(set('0123456789')-set(pi.values()))
    return ''.join(pi[d] for d in '0123456789'),''.join(pi[d] for d in q)
def labels(q,T):
    # Literal LCS via all nonempty subsequences of lengths at most three.
    Y=[];L=[];R=[];G=[];H=[]
    for t in T:
        p=[t.find(d) for d in q]
        Y.append(sum(i!=-1 for i in p))
        L.append(3 if len(p)==3 and 0<=p[0]<p[1]<p[2] else
                 2 if any(0<=x<y for k,x in enumerate(p) for y in p[k+1:]) else
                 int(max(p)>=0))
        R.append(tuple(sum(q[i:i+d] in t for i in range(len(q)-d+1)) for d in range(2,len(q)+1)))
        m=[i==k for k,i in enumerate(p)]
        G.append((m[0],sum(m[1:])));H.append((sum(m[:2]),sum(m[2:])))
    for op,ans in zip(('Y','L','R','G1','G2'),[Y,L,R,G,H]):
        if op=='G2' and len(q)!=3:continue
        if op=='G1' and len(q)==1:op='G0'
        D=defaultdict(int)
        for i,x in enumerate(ans):D[x]|=1<<i
        yield tuple(sorted(D.values())),op+':'+q
def bank(T):
    d={}
    for size in (1,2,3):
        for a in product('0123456789',repeat=size):
            for p,op in labels(''.join(a),T):d.setdefault(p,op)
    return d
def actual(T,q,c,B):
    fam=defaultdict(int)
    for i,t in enumerate(T):
        hits=[a==b for a,b in zip(q,t)]
        fam[(sum(hits[:c]),sum(hits[c:]))]|=1<<i
    points=[0]*len(T);branches=[]
    for rep,S in sorted(fam.items()):
        if S.bit_count()==1:
            points[S.bit_length()-1]=2;branches.append([rep,'submit',T[S.bit_length()-1]]);continue
        success=max(0,3-S.bit_count())
        plan='submit';chosen=None
        for p,op in B.items():
            value=sum((s&S).bit_count()==1 for s in p)
            if value>success:success=value;plan=op;chosen=p
        if chosen is None:
            if not success:branches.append([rep,'zero']);continue
            i=(S&-S).bit_length()-1;branches.append([rep,plan,T[i]])
            for j in range(len(T)):
                if S>>j&1:points[j]=2 if j==i else -1
        else:
            winners=[]
            for cell in chosen:
                x=cell&S
                if x.bit_count()==1:
                    i=x.bit_length()-1;points[i]=1;winners.append(T[i])
            branches.append([rep,plan,winners])
    return sum(s*math.factorial(9-len(t)) for s,t in zip(points,T)),branches,points
def records():
    rows=panel()
    byid={j:(ct,T) for j,ct,T in rows}
    shapes=defaultdict(dict)
    for a in map(str.split,open('shapes.tsv')):
        j,k,*v=map(int,a);shapes[j][k]=v
    data=open('panel.txt').read().splitlines()
    meta=dict((int(line.split()[0]),line.split()) for line in data[:-3])
    _,total,free,cuts,one,template,cut,_,_=data[-3].split()
    solo={j:(q,c) for q,c,J in menu()['menu'] for j in J}
    actualjoint={int(a[0]):a for a in map(str.split,open('joint.txt'))}
    allscores=[0]*3;replay=[]
    for j,ct,T in rows:
        x=meta[j];live=[int(d) for d in x[4]]
        assert live==[k for k,S in enumerate(zip(*T)) if len(set(S))>1]
        B=bank(T);assert len(B)==int(x[6])
        for i,(pat,c) in enumerate([(template,int(cut)),(None,5),solo[j]]):
            if pat is None:
                val,raw=max((v[4],v[12]) for k,v in shapes[j].items() if k.bit_length()==3*len(live)+1)
                literal=['9']*9
                for p,d in zip(live,str(raw).zfill(len(live))):literal[p]=d
                q=''.join(literal);pi=None
                assert val==int(x[8+c])
            else:
                v=shapes[j][key(pat[p] for p in live if p<len(pat))]
                val=v[c-1];pi,q=decode(pat,live,v[7+c])
                if i==0:assert [str(j),str(ct),str(val),pi,q]==actualjoint[j]
                if i==2:assert val==int(x[8])
            assert 4<=len(q)<=9 and 0<c<len(q)
            score,branches,points=actual(T,q,c,B);assert score==val,(j,i,q,score,val)
            allscores[i]+=ct*score
            replay.append(dict(j=j,ct=ct,test=['one','cut5','menu'][i],template=pat,perm=pi,q=q,cut=c,score=val,plan=branches,signed=points))
    assert allscores==list(map(int,[one,cuts,free]))
    out=Path('plays.jsonl');out.write_text(''.join(json.dumps(r,separators=(',',':'))+'\n' for r in replay),encoding='utf8')
    print('literal',len(replay),allscores,'exposures each',sum(t*len(T) for j,t,T in rows))
if __name__=='__main__':records()
