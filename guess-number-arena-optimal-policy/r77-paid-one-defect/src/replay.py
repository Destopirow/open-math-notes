from input import *
def run(p,c,b,u):
 assert c and b>=0
 if p is None:
  winner=min(c,key=lambda t:(-wt(t),t));p=['guess',winner] if (b+1)*wt(winner)>sum(map(wt,c)) else ['pass']
 if p[0]=='guess':
  assert len(p)==2 and p[1] in c;return {t:b if t==p[1] else -1 for t in c}
 if p[0]=='pass':assert len(p)==1;return {t:0 for t in c}
 k,q,ch=p;fee=1+(len(q) in u);assert b>=fee;g=split(c,k,q);m={}
 for t,v in ch:
  assert t in c;z=reply(k,q,t);assert z not in m;m[z]=v
 return {t:v for z,h in g.items()for t,v in run(m.get(z),h,b-fee,u|{len(q)}).items()}
def main():
 A,_=entry();old=read('inputs/A.native.json');p,C,b,u=follow(old,A,8,{8,9},route);assert (b,u)==(5,{4,6,7,8,9})
 from pathlib import Path
 res=[]
 for l in Path('cert/survivors.tsv').read_text().splitlines()[1:]:
  k,q,mul,mx,d,*z=l.split();kv=int(k)
  for m in range(3):
   lo,hi=map(int,z[2*m:2*m+2]);assert lo<=hi
   if lo<-1000:continue
   path=Path(f'work/F-{k}-{q}-{m}.json');p=json.loads(path.read_text());assert p[:2]==[kv,q];out=run(p,C,b,u);tot,npos,nneg,nzero=meas(out);assert tot==lo
   assert ([npos==129,nneg==0 and nzero<=2,npos>=128][m])
   res.append([kv,q,m,lo,hi,[npos,nneg,nzero],digest(out)])
   if q=='246858301' and kv==132 and m in (1,2):
    tag='zero2'if m==1 else 'signed1';wr('cert/129.'+tag+'.json',p)
    Path('cert/129.'+tag+'.vec').write_text(''.join(f'{t} {wt(t)} {v}\n' for t,v in sorted(out.items())))
    x=bind(old,A,route,p);v=run(x,A,8,{8,9});x375,c375,z375,u375=follow(x,A,8,{8,9},route[:2]);v375=run(x375,c375,z375,u375);old375,_,_,_=follow(old,A,8,{8,9},route[:2]);print(tag,'129=',meas(out),'defects=',[(t,v)for t,v in sorted(out.items())if v<=0], '375=',meas(v375),'old375=',meas(run(old375,c375,z375,u375)),'nativeA replacement=',meas(v),'digest=',digest(v))
 assert max(r[3] for r in res)==181
 Path('cert/replay.tsv').write_text('\n'.join('\t'.join(str(x) for x in r)for r in res)+'\n')
if __name__=='__main__':main()
