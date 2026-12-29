from rules import *
root=Path(__file__).resolve().parents[1];CC=names()
prior=json.loads((root/'inputs/r54-signed.json').read_text())
def mk(k):return k+128 if k<10 else k+127
data={};arg=sys.argv[1:]
for q,cp,tree in [('80655437',arg[0],root/'inputs/ideal.plan.json'),('80655431',arg[1],arg[2])]:
 G=collections.defaultdict(list)
 for t in CC:G[obs(132,q,t)].append(t)
 new=collections.defaultdict(dict)
 for row in csv.DictReader(open(cp),delimiter='\t'):
  r=divmod(int(row['reply']),10);d=new[r];t=row['first-child-representative'];assert t not in d;d[t]=[mk(int(row['mode'])),row['question'],[]]
 by={};delta=0
 for r,S in G.items():
  key='%s%s'%r;x=prior[q]['choices'][key]
  old=None if x[0]=='hold' else json.loads(Path(tree).read_text()) if x[0]=='tree' else [{'G':128 if len(x[1])==1 else 129,'R':139,'L':138,'Y':137}[x[0]],x[1],[]]
  a=evalp(S,8,{8,9},old);b=None;chosen=a
  if r in new:
   d=new[r];p=d.pop('-');p[2]=list(d.items());b=evalp(S,8,{8,9},p);assert b[1:]==[len(S),0,0]
   if b[0]>a[0]:chosen=b;delta+=b[0]-a[0]
  by[key]={'previous':a,'candidate':b,'taken':chosen}
 score=list(map(sum,zip(*(v['taken'] for v in by.values()))))
 assert len(by)==24 and sum(score[1:])==378000;data[q]={'score':score,'complement_gain':delta,'C12':by['12']['taken'],'all_24':by}
Path(arg[3]).write_text(json.dumps(data,sort_keys=True)+'\n')
print({k:(v['score'],v['complement_gain']) for k,v in data.items()})
