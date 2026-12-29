from rules import *
C=names();A,B='80655437','80655431';path=Path(sys.argv[1]);prior=json.loads(Path(sys.argv[2]).read_text());R54=json.loads(Path(sys.argv[3]).read_text())
bins={}
for q in (A,B):
 h=collections.defaultdict(list)
 for t in C:h[obs(132,q,t)].append(t)
 bins[q]=h
assert len(bins[A])==len(bins[B])==24
for r,S in bins[A].items():assert all(obs(132,A+'9',t)==r for t in S)
def bkey(r):return str(r[0])+str(r[1])
def oldact(q,r):
 x=prior[q]['choices'][bkey(r)]
 if x[0]=='tree':raise ValueError()
 return None if x[0]=='hold' else [{'G':128 if len(x[1])==1 else 129,'Y':137,'L':138,'R':139}[x[0]],x[1],[]]
rr={};B12=bins[B][1,2];r54=evalp(B12,8,{8,9},R54);assert r54==[21865,7289,17,23]
for exp in ('mixed','all','guard','horizon'):
 tree=json.loads((path/(exp+'.plan.json')).read_text());known=json.loads((path/(exp+'.json')).read_text())['signed'];rows={}
 for r,S in bins[B].items():
  v=evalp(S,8,{8,9},tree if r==(1,2) else oldact(B,r));rows[bkey(r)]=v
  if r!=(1,2):assert v==prior[B]['per_reply'][bkey(r)]
 assert rows['12']==known
 total=list(map(sum,zip(*rows.values())));assert sum(total[1:])==378000 and total[0]==rows['12'][0]+352
 rr[exp]={'C12':known,'Y9':total,'by_reply':rows}
# Fee dominance: capacity is for ANY padded strategy, not the displayed padded implementation.
def mapk(k):return k+128 if k<10 else k+127
wanted=collections.defaultdict(dict)
for row in csv.DictReader(open(path/'coupon.tsv'),delimiter='\t'):
 h=wanted[int(row['reply'])];rep=row['first-child-representative'];assert rep not in h;h[rep]=[mapk(int(row['mode'])),row['question'],[]]
branches={};delta=0
for code,P in wanted.items():
 r=divmod(code,10);S=bins[A][r];w=sum(map(wt,S));probe=P.pop('-');probe[2]=[[rep,p] for rep,p in P.items()]
 s=evalp(S,8,{8,9},probe);p=evalp(S,7,{9},probe);h=evalp(S,7,{9},None)[0];upper=max(h,6*w)
 assert s[1:]==p[1:]==[len(S),0,0] and s[0]-p[0]==w and s[0]>upper;gap=s[0]-upper;delta+=gap
 branches[bkey(r)]={'names':len(S),'mass':w,'full_unpadded':s[0],'same_plan_padded':p[0],'any_padded_upper':upper,'strict_gap_at_least':gap}
assert delta==15 and len(branches)==4
# Check independently that inserting the 9 at either last position of R54's 24 words
# gives all current joint-moment survivors (including each multiplicity).
root=Path(__file__).resolve().parents[1]
old=list(csv.DictReader(open(root/'inputs/r54-candidates.tsv'),delimiter='\t'));new=list(csv.DictReader(open(path/'green.tsv'),delimiter='\t'))
assert {(r['word'],r['orbit']) for r in new}=={(q,r['orbit']) for r in old for q in (r['word']+'9',r['word'][:-1]+'9'+r['word'][-1])}
assert (len(new),sum(int(r['orbit']) for r in new))==(48,51840)
d=json.loads((path/'dom.json').read_text());counts={dr:dict(collections.Counter(v[dr]['width'] for v in d.values() if 'type' not in v)) for dr in ('baseline_into_candidate','candidate_into_baseline')}
assert all(x=={1:30,2:17} for x in counts.values())
doc={'spelled_actions':40+sum((w+2)*10**w for w in range(2,10)),'weighted_parent_mass':sum(map(wt,C)),'width9_obstructions_by_first_sufficient_width':counts,'coupon_lower_gaps':branches,'unconditional_within_Y9_gap_at_least':delta,'B':rr}
Path(sys.argv[4]).write_text(json.dumps(doc,sort_keys=True)+'\n')
print({k:(v['C12'],v['Y9']) for k,v in rr.items()},'coupon_gap',delta)
