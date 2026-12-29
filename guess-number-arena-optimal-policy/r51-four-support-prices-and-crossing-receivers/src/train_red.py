from blocktrain import *
from scipy.optimize import linprog
from check_routes import obs
def feats(w):
 return [z[:4]+(0,)*max(0,4-len(z)) for z in sorted(set(tuple(sum(((m>>i)&((1<<(j-1))-1))==((1<<(j-1))-1) for i in range(w-j+1)) for j in range(2,w+1)) for m in range(1<<(w-1))))]
def maxword(T,w):
 return [[len(Ti)]+[max(Counter(t[i:i+k] for t in Ti for i in range(len(t)-k+1)).values(),default=0)*max(0,w-k+1) for k in range(2,6)] for Ti in [[t for t,h,_ in T if h==j] for j in [1,2]]]
def train(T,w):
 f=feats(w);b=6-1-(w>=8);vec=np.array([*sum(maxword(T,w),[]),*([1]*len(f))]); rows=[];rhs=[]
 for r,coeff in enumerate(f):
  for j in range(2):
   for d in range(b):
    v=np.zeros(len(vec));v[5*j:5*j+5]=-np.array([1,*coeff]);v[10+r]=-1/A(d,768|1<<w);rows.append(v);rhs.append(-(j+1)*(b-d))
 res=linprog(vec,A_ub=np.array(rows),b_ub=rhs,bounds=(0,None));assert res.success
 return [math.ceil(x*100000-1e-6) for x in res.x[:10]]
if __name__=='__main__':
 import sys
 stem=sys.argv[1] if len(sys.argv)>1 else "";G=defaultdict(list)
 for t,h,z in S:G[obs(138,stem or '11121373',t)].append((t,h,z))
 data={f'{y}-{w}':train(T,w) for y,T in G.items() for w in range(1,8)}
 Path('cert/red'+stem+'.json').write_text(json.dumps(data,separators=(',',':'))+'\n')
