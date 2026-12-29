from decide import *
import hashlib
def digest(s):return hashlib.sha256(s).hexdigest()
def pack():
 loadexact();a,live=score();assert not live
 # Remove nonessential scans; choose lexical tiebreak so replay needs only this fixed short list.
 by={w:[] for w in range(5,8)};idx={}
 for f in cm.glob('g-*'):
  u,i,w,c=f.name.split('-');i,w,c=map(int,(i,w,c));vv=list(map(int,f.read_text().split()));idx[i,w,c]=vv;by[w].append((i,w,c))
 rec=np.array([r[3] for r in R]);adj=[[] for i in a]
 for j,rr in enumerate(rec):
  for i in set(rr):adj[i].append(j)
 totals=a[rec].sum(axis=1)
 for w in [7,6,5]:
  for i,_,c in sorted(by[w]):
   t=zcols[w,c][i];zcols[w,c][i]=rawcols[w,c][i];val=min(old[i],max(other[i],*(v[i] for v in zcols.values())));delta=int(val-a[i]);jj=np.asarray(adj[i],int);k=(rec[jj]==i).sum(axis=1)
   if not np.any(totals[jj]+delta*k>=goal):
    totals[jj]+=delta*k;a[i]=val;del idx[i,w,c]
   else:zcols[w,c][i]=t
 text=''.join(f'{i} {w} {c} {row[2]} {row[3]}\n' for (i,w,c),row in sorted(idx.items()));Path('cert/green-cases.txt').write_text(text)
 return idx
def validate(cases):
 for (i,w,c),(word,z) in cases.items():zcols[w,c][i]=min(zcols[w,c][i],z)
 a,rr=score();assert not rr
 R0=[]
 for pa,i,q,js,x,y in R:R0.append((int(a[js].sum()),pa,i,q,list(map(int,a[js])),x,y))
 worst=max(R0,key=lambda r:r[0]);res={'prior_physical_excluded':47113139,'prior_residual_rows':len(R0),'prior_width8_9':[sum(r[-2] for r in R0),sum(r[-1] for r in R0)],'new_strict_exclusions':sum(r[-1]+r[-2] for r in R0),'remaining':0,'all_exactly_four':47733840,'canonical_receipt_sets':len(a),'green_cases_by_width':[sum(w==b for i,w,c in cases) for b in [5,6,7]],'green_cases':len(cases),'green_case_file_sha256':digest(Path('cert/green-cases.txt').read_bytes()),'max_residual_ceiling':worst[0],'max_example':worst[1:5],'all_residual_ceiling_digest':digest(json.dumps(R0,separators=(',',':')).encode()),'initial_ub30_max':max(int(old[z[3]].sum()) for z in R),'initial_ub30_open':sum(old[z[3]].sum()>=goal for z in R)}
 res['initial_ub30_open']=int(res['initial_ub30_open']);Path('work/coverage.json').write_text(json.dumps(res,separators=(',',':'))+'\n');print(res)
if __name__=='__main__':
 if sys.argv[1:] and sys.argv[1]=='pack':
  pack()
  # Forget ALL old scan results before checking the surviving subset (score() reads only current bounds).
 for k,v in rawcols.items(): zcols[k]=v.copy()
 cases={}
 for row in Path('cert/green-cases.txt').read_text().splitlines():
  i,w,c,word,z=map(int,row.split());cases[i,w,c]=[word,z]
 validate(cases)
