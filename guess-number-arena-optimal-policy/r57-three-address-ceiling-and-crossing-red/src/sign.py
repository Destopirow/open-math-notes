from rules import *
import hashlib
d=Path(__file__).resolve().parents[1];out=Path(sys.argv[1]);prior=json.load(open(d/'inputs/r54-signed.json'));old=json.load(open(d/'inputs/composite.json'));CC=names();result={}
def detail(C,b,M,P,S):
 if P is None:
  top=min(C,key=lambda t:(-wt(t),t)); val=(b+1)*wt(top)-sum(map(wt,C))
  for t in C:
   assert t not in S;S[t]=(0,'z') if val<=0 else (b*wt(t),'c') if t==top else (-wt(t),'w')
  return
 k,q,ch=P;h=collections.defaultdict(list);keys={}
 for t in C:h[obs(k,q,t)].append(t)
 for t,p in ch:
  y=obs(k,q,t);assert t in h[y] and y not in keys;keys[y]=p
 fee=1+(len(q) in M);assert b>=fee
 for y,c in h.items():detail(c,b-fee,M|{len(q)},keys.get(y),S)
for side,q,cp in [('A','80655437','coupon.tsv'),('B','80655431','alt-coupon.tsv')]:
 G=collections.defaultdict(list)
 for t in CC:G[obs(132,q,t)].append(t)
 new=collections.defaultdict(dict)
 for row in csv.DictReader(open(d/'inputs'/cp),delimiter='\t'):
  r=divmod(int(row['reply']),10);k=int(row['mode']);new[r][row['first-child-representative']]=[128+k if k<10 else 127+k,row['question'],[]]
 S={};rows={};a14={};tree=json.load(open(out/(side+'.hull.json')))
 for r,c in sorted(G.items()):
  key='%s%s'%r;x=prior[q]['choices'][key];p=None if x[0]=='hold' else tree if x[0]=='tree' else [{'G':128 if len(x[1])==1 else 129,'R':139,'L':138,'Y':137}[x[0]],x[1],[]]
  score=evalp(c,8,{8,9},p)
  if r in new:
   opt=new[r].pop('-');opt[2]=list(new[r].items());a=evalp(c,8,{8,9},opt);assert a[1:]==[len(c),0,0]
   if a[0]>score[0]:p=opt;score=a
  if key!='12':assert score==old[q]['all_24'][key]['taken']
  detail(c,8,{8,9},p,S);v=[sum(S[t][0] for t in c),*[sum(S[t][1]==a for t in c) for a in 'cwz']];assert v==score
  rows[key]=v
  if key=='12':
   for t in c:
    h='%s%s'%obs(tree[0],tree[1],t);vec=a14.setdefault(h,[0]*4);vec[0]+=S[t][0];vec['cwz'.index(S[t][1])+1]+=1
 score=list(map(sum,zip(*rows.values())));assert len(rows)==24 and len(S)==sum(score[1:])==378000 and score[0]==rows['12'][0]+505
 hh=hashlib.sha256()
 for t,(v,c) in sorted(S.items()):hh.update(f'{t}\t{c}\t{v}\n'.encode())
 result[side]={'Y9':score,'actual_C12':rows['12'],'other23':score[0]-rows['12'][0],'all24':rows,'C12_second_read':a14,'per_name_receipt_sha256':hh.hexdigest()}
 print(side,rows['12'],score,a14['11'],hh.hexdigest())
(out/'signed.json').write_text(json.dumps(result,sort_keys=True)+'\n')
