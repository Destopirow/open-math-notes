from prep import *
D=json.load(open(d/'work/trainstates.json'));allinfo={};jobs=[];chosen={}
for tag in ('split1','split4','A_401','A_404','B_401','B_404'):
 T,p,b,M=D[tag];source={(int(k),q):pp for v,k,q,pp in json.load(open(d/'work'/(tag+'.selected')))}
 info={}
 for line in (d/'cert'/(tag+'.tail')).read_text().splitlines():
  if line.startswith('T'):continue
  _,k,q,rep,n,v,u,tree=line.split(' ',7);n,v,u=map(int,(n,v,u));k=int(k);tree=json.loads(tree);Q=source[k,q];r=obs(k,q,rep);S=grp(T,k,q)[r];m=set(M)|{len(q)}
  p2={obs(k,q,t):a for t,a in Q[2]}.get(r);vh=evalp(S,3,m,p2)[0];assert n==len(S) and evalp(S,3,m,tree)[0]==v
  if vh>v:tree=p2
  v=max(v,vh);assert v<=u;info.setdefault((k,q),[]).append([rep,v,u,tree,S])
 # Choose strongest real candidate (not all candidates are exactly closed).
 pick=max(info,key=lambda l:(sum(x[1]for x in info[l]),-sum(x[2]-x[1]for x in info[l])));k,q=pick
 chosen[tag]=[k,q];rows=info[pick];print(tag,k,q,sum(a[1]for a in rows),sum(a[2]for a in rows))
 for i,(rep,v,u,tree,S)in enumerate(rows):
  ad=tag+':'+str(i);h=sum(wt(t)==2 for t in S);Y=len(set(''.join(sorted(t))for t in S));L=1+max(max(len(x),len(y))-obs(138,x,y)for x in S for y in S)
  sc=lambda a:min(len(S)+h,a+h-(len(S)>a));need=u>v
  allinfo[ad]=[rep,v,u,tree,S,Y,L,sc(Y),sc(L)]
  if need:
   assert len(S)<32
   print(' gap',ad,len(S),v,u,sc(Y),sc(L));jobs.append(f'{ad} 3 {sum(1<<w for w in M)} {v} 0 x {len(S)} '+' '.join(S))
wr(d/'work/choices.json',chosen);wr(d/'work/gaps.json',allinfo);(d/'work/gaps.jobs').write_text('\n'.join(jobs)+'\n')
