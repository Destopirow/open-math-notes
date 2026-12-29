from itertools import permutations
from pathlib import Path
import collections,sys,json,math
def main():
 out=Path(sys.argv[1]);out.mkdir(parents=True,exist_ok=True); blocks=collections.defaultdict(list);ys=collections.defaultdict(list);allw=[]; universe=[]
 for l in range(10):
  digits='0123456789'.replace(str(l),'')
  for lets in permutations(digits,l):
   t=''.join(lets);universe.append(t);ys[sum(d in t for d in '000344568')].append(t)
   if not {'0','3','4','5','6','8'}<=set(t):continue
   hits=[a==b for a,b in zip(t,'80655437')];xy=(sum(hits[:4]),sum(hits[4:]));blocks[xy].append(t);allw.append(t)
 def save(name,W):(out/(name+'.txt')).write_text(''.join(t+'\n' for t in sorted(W)))
 save('parent',allw);save('root',universe)
 for y,W in ys.items():save('Y'+str(y),W)
 for (a,b),W in blocks.items():save('G'+str(a)+str(b),W)
 assert sorted(blocks[1,2])==sorted(json.loads((Path(__file__).resolve().parents[1]/'inputs/names.json').read_text()))
if __name__=='__main__':main()
