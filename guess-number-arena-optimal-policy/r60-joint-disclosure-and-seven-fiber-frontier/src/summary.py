from rules import *
from collections import Counter,defaultdict
p=Path(__file__).resolve().parents[1]/'work'; c=p.parent/'cert'
def job(n):return next(p.glob(f'n{n}-*.job'))
def ext(n,e):return Path(str(job(n))+'.'+e)
def mx(f,inc):return max([inc]+[int(l.split()[3]) for l in open(f)])
def ar(T):return max(len(set(map(frozenset,T))),1+max(len(v)-obs(138,v,u)for v in T for u in T))
def card(file,a):return next(int(r[3]) for l in open(file)if (r:=l.split())[1]=='cardinal' and int(r[2])==max(2,a))
paidbase={20:48,24:56,29:66,33:73,42:91,48:95,59:119};pcaps={}
for n,v in paidbase.items():
 T=job(n).read_text().split()[7:];A=ar(T);cp=card(ext(n,'hh'),A);ee=('u73' if n==33 and ext(n,'u73G').exists() else 'u')
 pcaps[n]=[max(mx(ext(n,ee+m),v)for m in 'GR'),A,cp]
fresh={20:mx(ext(20,'fupper'),47),24:mx(ext(24,'fupper'),56),29:mx(ext(29,'tight'),66),33:mx(ext(33,'tight'),74),42:mx(ext(42,'coreup'),92),48:mx(ext(48,'fupper'),95),59:mx(ext(59,'coreup'),123)}
ceil={n:max(fresh[n],a,cp) for n,(a,_,cp) in pcaps.items()}
assert ceil=={20:49,24:58,29:66,33:75,42:92,48:104,59:123},ceil
# Large neutral residual 77: all paid G/R final caps; scalar modes bounded by arbitrary cells of bounded arity.
n=77;f=job(n);T=f.read_text().split()[7:];a=ar(T);h=[0]+[max(int(l.split()[j+1])for l in open(ext(n,'wide'))if l.startswith('H ')) for j in range(1,n+1)]
D=[0]+[-100000]*n
for _ in range(a):D=[max(D[j-m]+(3 if m==1 else m+h[m]) for m in range(j+1))for j in range(n+1)]
wide=[int(ext(n,'wfresh').read_text().splitlines()[-1].split()[1]),*[int(ext(n,'wpay'+m).read_text().splitlines()[-1].split()[-1])for m in 'GR'],a,D[n]];assert max(wide[:3]+wide[-1:])==157
# Unique physical 75 across the entire game: only one fresh class remained above 74.
strong=[l.split()[:2] for l in open(ext(33,'tight')) if int(l.split()[3])>74];assert strong==[['129','062']],strong
T=job(33).read_text().split()[7:];key=lambda k,q:sorted(tuple(i for i,v in enumerate(T) if obs(k,q,v)==y) for y in {obs(k,q,t)for t in T});part=key(129,'062');aliases=[]
for q in map(''.join,itertools.product(DIG:=tuple('0123456789'),repeat=3)):
 for k in [129,130,137,138,139]:
  if key(k,q)==part:aliases.append([k,q])
assert aliases==[[129,'062']]
gate={}
for q,n in [('062',14),('4860',29),('4860',4)]:
 pre=p/f'force{q}-{n}';a=ar(Path(str(pre)+'.in').read_text().split()[7:]);U,V=map(int,Path(str(pre)+'.caps').read_text().splitlines()[-1].split()[1:]);Z=card(Path(str(pre)+'.hh'),a);gate[q+'-'+str(n)]=[U,V,a,Z]
assert (p/'literal2.tsv').read_text().strip()=='top 31';assert gate['4860-29'][1]==31 and gate['4860-29'][3]<=31
ch={}
for f in sorted(c.glob('channel*.tsv')):
 rs=[l.split()for l in open(f)];x=[r for r in rs if r[2]=='0'];ch[f.stem]=[sum(int(l[3]) for l in rs),sum(int(l[3])for l in x),max([int(l[6])for l in x]or [0])]
res={'paid_GR_cardArity_cardCap':pcaps,'fresh':fresh,'upper':ceil,'neutral77_fresh_G_R_scalarArity_cap':wide,'lookup':gate,'literal29_tight':31,'optimal_first_raw':aliases,'full_mode_raw_decoding_and_maxsingle':ch,'weak_residual_bounds':{'neutral':[192,215],'mixed':[219,228],'other':[201,215]},'caps_paid_parent':[r['upper']for r in json.load(open(p/'paidclasses.json'))]}
assert max(res['caps_paid_parent'])==686
(p/'proof.json').write_text(json.dumps(res,sort_keys=True,separators=(',',':'))+'\n');print(res)
