from input import *
def key(c,ix):return sum(1<<ix[t]for t in c)
def run():
 A,_=entry();base=read('work/A.rescue.new.json');ori=read('work/A.native.new.json');alt=read('work/A.guaranteed.new.json')
 P,C,b,u=follow(base,A,8,{8,9},route);baseline=deploy(base,A,8,{8,9});assert (len(C),b,u)==(129,5,{4,6,7,8,9})
 idx={s:i for i,s in enumerate(C)};rows={};pol={}
 for l in Path('work/row-policy.jsonl').read_text().splitlines():
  i,sc,p=l.split(maxsplit=2);pol[int(i)]=(int(sc),json.loads(p))
 for s in Path('work/need.tsv').read_text().splitlines():
  i,F,n,W,inc,*parts=s.split();i,F,n,W=map(int,(i,F,n,W));bits=sum(int(x,16)<<(64*j)for j,x in enumerate(parts));g=[t for t in C if 1<<idx[t]&bits]
  assert (len(g),sum(map(wt,g)))==(n,W);sc,p=pol[i];rows[F,bits]=sc,p
  if sc<0:assert p is None
  else:
   v=deploy(p,g,4,{j for j in range(1,10)if not F>>(j-1)&1});assert min(v.values())>0 and meas(v)[0]==sc
 best=-1;optimal=[];lines=[]
 for line in Path('work/tight.tsv').read_text().splitlines():
  w,k,q,status,*_=line.split();w,k=int(w),int(k);F=23^(1<<(w-1))
  if status=='blocked':lines.append(line);continue
  p=[k,q,[]];vals=[];bad=False
  for _,g in split(C,k,q).items():
   mask=key(g,idx);sc,ch=rows[F,mask]
   if sc<0:
    lines.append(f'{w} {k} {q} blocked {len(g)} '+' '.join(f'{mask>>(64*i)&(2**64-1):x}'for i in range(3)));bad=True;break
   vals.append((len(g),sc));p[2].append([min(g),ch])
  if bad:continue
  lines.append(f'{w} {k} {q} found 129');v=deploy(p,C,b,u);assert min(v.values())>=1 and sum(s for _,s in vals)==meas(v)[0]
  full=bind(base,A,route,p);z=deploy(full,A,8,{8,9});assert all(z[t]==v.get(t,baseline[t])for t in A);assert min(z.values())>=1
  sc=meas(v)[0];print('opening',k,q,'reply size/value',sorted(vals,reverse=True),'129',meas(v),'A',meas(z),digest(v))
  optimal.append((k,q,sc));wr(f'work/opt129-{k}-{q}.json',p)
  if sc>best:best=sc;wr('work/A.positive.new.json',full);leading=z
 print('strict-positive canonical frontier',optimal,'strongest A',meas(leading),digest(leading))
 assert dict(((k,q),sc)for k,q,sc in optimal)=={(129,'04'):174,(129,'14'):165,(129,'040'):170,(129,'140'):159,(138,'261'):160}
 assert meas(leading)==[22057,7329,0,0]
 Path('work/final.tsv').write_text('\n'.join(lines)+'\n')
if __name__=='__main__':run()
