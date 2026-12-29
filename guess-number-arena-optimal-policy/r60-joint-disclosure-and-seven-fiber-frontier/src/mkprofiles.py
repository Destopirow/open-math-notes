from rules import *
p=Path(__file__).resolve().parents[1]/'work'
def combine(f,g,r,core):
 T=f.read_text().split()[7:];n=len(T);D=1+max(len(t)-obs(138,t,u) for t in T for u in T);Y=len(set(map(frozenset,T)));R=max(D,Y)
 def last(z):
  a=z.read_text().splitlines()[-1].split();assert int(a[2])==9 and len(a)==7+n,(z,a);return list(map(int,a[7:]))
 H=[max(v,w,m if m<=R else R-1) for m,(v,w) in enumerate(zip(last(g),last(r)),1)]
 return [core]+H
if __name__=='__main__':
 for n in map(int,sys.argv[1:]):
  f=next(p.glob(f'n{n}-*.job'));a=combine(f,Path(str(f)+'.profG'),Path(str(f)+'.profR'),(1<<n)-1);Path(str(f)+'.proj').write_text(' '.join(map(str,a))+'\n')
