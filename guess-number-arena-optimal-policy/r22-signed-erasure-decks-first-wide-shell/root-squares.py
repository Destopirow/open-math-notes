import itertools,json
ix=json.load(open('index.json'))['records']
H={g['j']:g for g in json.load(open('hosts.json'))}
def data(k):return json.loads(''.join(open(f).read() for f,z in ix[k]['parts']))
def reply(q,t):
 op,s,c=q
 if op=='Y':return sum(x in t for x in s)
 if op=='G':return tuple(sum(i<len(t) and x==t[i] for i,x in enumerate(s) if (i<c)==b) for b in (True,False))
 if op=='R':return tuple(sum(s[i:i+k] in t for i in range(len(s)-k+1)) for k in range(2,len(s)+1))
 assert op=='L'; dp=[[0]*(len(t)+1) for _ in range(len(s)+1)]
 for i,x in enumerate(s,1):
  for j,y in enumerate(t,1):dp[i][j]=max(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]+(x==y))
 return dp[-1][-1]
def price(q,C,er):
 import math
 d={}
 for i,t in enumerate(C):
  if i in er:continue
  d.setdefault(reply(q,t),[]).append(math.factorial(9-len(t)))
 return sum(max(0,2*max(a)-sum(a)) for a in d.values())
for j,i,k,qs,want,old in [
 (1255,31,32,[('R','00',0),('L','19',0),('G','90',1),('Y','19',0)],[12,14,14,12],[12,14,14,12]),
 (8399,15,16,[('R','00',0),('R','49',0),('R','09',0),('L','09',0)],[48,48,46,50],[48,42,42,36])]:
 g=H[j];C=g['C'];t=data(f'ties:{j}');d=data(f'{"two-anchor" if j==8399 else "deck"}:{j}')['cards'];d={ (x[0],x[1]):(x[2],x[3]) if j==8399 else (x[4],x[5]) for x in d}
 ers=[set(),{i},{k},{i,k}];v=[t['opt']]
 for z,q in zip(ers,qs):
  group={x for x in range(33) if x not in z}; labels={reply(q,C[x]) for x in group};assert len(labels)==1 and set(x for x in range(33) if reply(q,C[x]) in labels)==group
  assert len(q[1])==2 and not(g['orig'][0][2]>>2&1)
  if z:
   a=sorted(z);a=a+[ -1 ] if len(a)==1 else a
   e,q0=d[tuple(a)];assert price(q0,C,z)==e;v.append(e)
 assert v==want
 for p in t['parts']:
  q=p['q'];assert [price(q,C,z) for z in ers]==old
  assert (reply(q,C[i])==reply(q,C[k]))==(j==1255)
 assert t['positiveTypedWords']==(1 if j==1255 else 43)
 print('PASS',j,'true corners',v,'fixed-word',old,'curvature',v[3]-v[1]-v[2]+v[0], 'tied words',t['positiveTypedWords'])
