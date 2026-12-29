from tails import *
B=book();Path('caps.json').write_text(json.dumps([None]+[[l.tolist() for l in L] for L in B[1:]],separators=(',',':')))
D=100;C=solve(B,D)(6,768);P=np.arange(6*D+1);N=np.array([7329,303,7632]);out=[]
for m in (1,2,3):
 v=C*m+N[:,None]*P;z=v.min(axis=1);out.append(dict(symbols=m,upper=int(min(z[2],z[0]+z[1])//D),prices=list(map(int,v.argmin(axis=1))),separate_numerators=list(map(int,z)),den=D))
Path('work/open-signal.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print(out)
