"""Exhaustive small-alphabet check of the per-target sealed-side inequality."""
from itertools import product
from collections import Counter
def lengths(q,t):
 marks=''.join('1'if q[i:i+2]in t else '0'for i in range(len(q)-1))
 return [len(x)+1 for x in marks.split('0')if x]
def check(T):
 triples={t[i:i+3]for t in T for i in range(len(t)-2)}
 stat=Counter()
 for w in product('012',repeat=9):
  q=''.join(w);blocks=[]
  for i in range(7):
   if q[i:i+3]in triples:
    if blocks and blocks[-1][1]>i:blocks[-1][1]=i+3
    else:blocks.append([i,i+3])
  g=len(blocks);D=sum(j-i for i,j in blocks);A=9-D+g-1
  for t in T:
   true=lengths(q,t);inside=[];seal=0
   for i,j in blocks:
    inside.extend(lengths(q[i:j],t))
    seal+=int(q[i:i+2]in t or q[i]not in t[1:])
    seal+=int(q[j-2:j]in t or q[j-1]not in t[:-1])
   a=inside.count(2);s=sum(h for h in inside if h>=3)
   assert sorted(h for h in inside if h>=3)==sorted(h for h in true if h>=3)
   hi=min((9-s)//2,a+min(A,(A+g+1-seal)//2))
   old=min((9-s)//2,a+min(A,(A+g+1)//2))
   assert a<=true.count(2)<=hi<=old
   stat['checks']+=1;stat['strict']+=hi<old
   if hi<old and 'example'not in stat:
    stat['example']=1;print(T,t,q,blocks,'seals',seal,'interval',a,hi,'old',old)
 print(stat)
if __name__=='__main__':
 check(['012','021','120','210'])
 check(['0123','1023','2103','2013','0213','1203'])
