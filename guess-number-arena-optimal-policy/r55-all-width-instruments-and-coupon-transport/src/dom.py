from bank import *
q0='03455687';ga=groups(q0);order=sorted(ga,key=lambda x:len(ga[x]));print('order',[(r,len(ga[r]),plain(ga[r])) for r in order],flush=True)
# Only the two (long=2, short=0) cells collide. Test all bijections inside each bin.
A=bins(ga);m1={r:collections.Counter(menu1(c)) for r,c in ga.items()};m2={};cert={};rows=list(csv.DictReader(open(sys.argv[1]),delimiter='\t'))
for z in rows:
 q=z['word']; gb=groups(q);B=bins(gb);assert {k:len(v) for k,v in A.items()}=={k:len(v) for k,v in B.items()};mb={r:collections.Counter(menu1(c)) for r,c in gb.items()}
 report={};cert[q]=report
 if q==q0+'9':report['type']='silent-pad';continue
 opp={}
 for dr in ('baseline_into_candidate','candidate_into_baseline'):
  for w in (1,2):
   for k in sorted(A,key=lambda k:(sum(k),k)):
    if w==2 and k not in opp:
     for r in A[k]:
      if r not in m2:m2[r]=down2(ga[r])
     opp[k]={r:down2(gb[r]) for r in B[k]}
    u,v,ma,mv=A[k],B[k],(m1 if w==1 else m2),(mb if w==1 else opp[k])
    if dr=='candidate_into_baseline':u,v,ma,mv=v,u,mv,ma
    if not match(u,v,ma,mv):
     report[dr]={'width':w,'bin':k,'source_replies':u,'destination_replies':v,'failed_pairs':[(r,t,witness(ma[r],mv[t])) for r in u for t in v if witness(ma[r],mv[t]) is not None]};break
   if dr in report:break
 print(q,{d:(a['width'],a['bin']) for d,a in report.items()},flush=True)
Path(sys.argv[2]).write_text(json.dumps(cert,sort_keys=True,default=int)+'\n')
