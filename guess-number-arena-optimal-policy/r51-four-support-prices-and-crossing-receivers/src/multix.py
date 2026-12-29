from transfer import *
import sys
ST=['','33732712','11112137','37217321']
def multi(pa):
 keep=dict(json.load(open('work/keep.json')))[pa]
 if not keep:return
 for st in ST:
  p=Path(f'work/ub-{pa}{st}.npy')
  if not p.exists():transfer(pa,st)
 bounds=np.minimum.reduce([np.load(f'work/ub-{pa}{st}.npy') for st in ST]).sum(axis=0);ii=np.flatnonzero(bounds>=21980);res={'still':[keep[j] for j in ii],'lohi':[int(bounds.min()),int(bounds.max())],'digest':__import__('hashlib').sha256(bounds.astype('<i8').tobytes()).hexdigest()};Path(f'work/tr/multi-{pa}.json').write_text(json.dumps(res,separators=(',',':'))+'\n');print(pa,len(ii),res['lohi'],flush=True)
if __name__=='__main__':
 for pa in sys.argv[1:]:multi(pa)
