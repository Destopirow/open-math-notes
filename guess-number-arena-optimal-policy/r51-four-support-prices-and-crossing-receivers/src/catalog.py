import hashlib,json,math
from pathlib import Path
from collections import Counter
from itertools import combinations
def calc():
 A=[v.split() for v in Path('work/forms4.txt').read_text().splitlines()];N=len(A);allc=[0,0];keep=json.load(open('work/keep.json'));tot=[0,0];still=[0,0];pre=post=0;zero=0;last=0;maxub=0;rows=[];table=[]
 for p,k in keep:
  us,ub=k,None
  if k:
   v=json.load(open(f'work/tr/multi-{p}.json'));us=v['still'];ub=v['lohi'];maxub=max(maxub,ub[1]);last+=len(us)==0
   table.append([p,v['digest']])
  else:zero+=1
  pre+=len(k);post+=len(us)
  for j in (0,1):
   allc[j]+=sum(int(v[j+1]) for v in A); tot[j]+=sum(int(A[i][j+1]) for i in k);still[j]+=sum(int(A[i][j+1]) for i in us)
  rows.append([p,us,ub])
  if p=='1237': assert len(k)==937 and len(us)==0 and ub[1]==21941
 assert N==5376 and [a//210 for a in allc]==[sum((-1)**(4-i)*math.comb(4,i)*i**w for i in range(5)) for w in (8,9)]
 digest=lambda v:hashlib.sha256(json.dumps(v,separators=(',',':')).encode()).hexdigest()
 z={'normalized_shapes':N,'shape_alphabet_rows':N*210,'all_width8_9':allc,'first_remaining_rows':pre,'first_remaining_width8_9':tot,'first_empty_alphabets':zero,'final_remaining_rows':post,'final_remaining_width8_9':still,'final_excluded_width8_9':[a-b for a,b in zip(allc,still)],'final_excluded':sum(allc)-sum(still),'full_alphabets':zero+last,'remaining_alphabets':210-zero-last,'max_final_residual_bound':maxub,'tightened_1237':[937,0,21941],'row_inventory_sha256':digest(rows),'borrowed_bounds_digest':digest(table)}
 Path('work/candidates.json').write_text(json.dumps(rows,separators=(',',':'))+'\n');return z
if __name__=='__main__':
 z=calc();Path('work/support4.json').write_text(json.dumps(z,separators=(',',':'))+'\n');print(z,flush=True)
