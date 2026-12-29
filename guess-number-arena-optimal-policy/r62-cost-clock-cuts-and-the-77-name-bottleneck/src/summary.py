from prep import *
import hashlib
D=json.load(open(d/'work/trainstates.json'));nat=json.load(open(d/'cert/native.json'))
C=d/'cert'
def rows(p,key):
 return [l.split()[1:] for l in p.read_text().splitlines()if l.split()[0]==key]
def modes(T):
 dims=[len(set(t[i:i+1]for t in T))>1 for i in range(9)]
 return max((1+sum(dims[:c]))*(1+sum(dims[c:w]))for w in [4,5,6,7,8,9] for c in range(1,w)),len(set(''.join(sorted(t))for t in T)),1+max(max(len(x),len(y))-obs(138,x,y)for x in T for y in T)
# At the first cap layer combine tested project + high rows by (mode,word); unrefined count-bin upper still valid.
out={'roles':{}}
for tag in ['split1','split2','split3','split4']:
 T,p,b,M=D[tag];green,Y,L=modes(T);assert green<=20
 g=max(int(x[4])for x in rows(C/(tag+'.wgreen'),'P'))
 red=rows(C/(tag+'.wred'),'P');ar={int(a):int(v)for a,v in rows(C/(tag+'.wred'),'A')};redcap=max(max(int(x[6]),int(x[8]))for x in red)
 dmax=max(max(int(x[5]),int(x[1]) if int(x[1])<=12 else int(x[2]))for x in red);assert max(green,dmax,Y,L)<=20
 ffile=C/(tag+'.wlook');tmp=collections.defaultdict(dict)
 orig=(C/(tag+'.wlook')).read_text().splitlines()
 # Complete histogram for low firsts; C rows refined after first stage. Hist counts already include those Cs.
 hh=collections.defaultdict(collections.Counter)
 for w,ub,count in rows(ffile,'D'):hh[int(w)][int(ub)]+=int(count)
 proxy={(int(k),q):(int(w),int(rem))for w,raw,rem,k,q in rows(ffile,'C')}
 if tag=='split1':
  proj={};high={}
  for line in (C/(tag+'.project')).read_text().splitlines():
   k,q,wub,v8,v12,v20=line.split();proj[int(k),q]=int(v20)
  for k,q,u,h in rows(C/(tag+'.high'),'F'):high[int(k),q]=int(h)
  assert set(proj)=={k for k,(w,r)in proxy.items()if w==5 and r>=235}
  assert set(high)=={k for k,v in proj.items()if v>=235}
  for k,v in proj.items():
   w,orig=proxy[k];assert hh[w][orig]>0;hh[w][orig]-=1;hh[w][min(orig,v,high.get(k,v))]+=1
 f={w:max(i for i,q in vs.items()if q>0)for w,vs in hh.items()}
 pmax=max(g,redcap,ar[Y],ar[L]);out['roles'][tag]={'n':len(T),'weight':sum(map(wt,T)),'green_arity_bound':green,'RED_arity_bound':dmax,'Y_colors':Y,'LCS_colors':L,'paid_GREEN':g,'paid_RED':redcap,'paid_Y':ar[Y],'paid_LCS':ar[L],'paid':pmax,'fresh':f,'incumbent':evalp(T,5,set(M),p)[0],'root':[max(evalp(T,5,set(M),p)[0],nat.get(tag,{}).get('new',[0])[0]),max(pmax,max(f.values()))]}
 print(tag,out['roles'][tag])
for tag in ['split5','split6','split7','split8']:
 T,p,b,M=D[tag];line=(C/(tag+'.compact')).read_text().split(' ',5);_,n,lo,hi,N,tree=line;v=evalp(T,b,set(M),json.loads(tree));assert v[0]==int(lo)==int(hi)
 out['roles'][tag]={'n':len(T),'weight':sum(map(wt,T)),'root':[int(lo),int(hi)],'states':int(N)}
# If the slow optional direct projection fits within the budget record it separately, never needed for the guaranteed rank envelope.
z=out['roles'];sum8=sum(r['root'][1]for r in z.values());fixed0=evalp(D['split0'][0],5,set(D['split0'][3]),D['split0'][1])[0]
s2=z['split1']['root'][1]+z['split4']['root'][1]+395
out['scope']={'split375_parent_if_only_row0_fixed':fixed0+sum8,'split375_parent_if_only_two_mixed_released':s2,'row0_incumbent':fixed0,'required_row0_to_beat_old_A':814-sum8,'required_row0_to_beat_new_A':818-sum8,'new_candidate_A_C12':nat['A']['new'][0],'new_candidate_B_C12':nat['B']['new'][0],'new_global_lower':15465843+nat['A']['new'][0]-22038,'unchanged_global_upper':21318993,'unchanged_fixed4':[1200826,1250922]}
wr(C/'scope.json',out);print('SCOPE',out['scope'])
