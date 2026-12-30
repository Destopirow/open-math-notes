from prep import *
p,c,b,u=follow(N,A,8,U,route[:-1]);assert len(c)==375 and p[:2]==[130,'4860']
orig=split(c,130,'4860')
for x in range(10):
 new=split(c,130,'4860'+str(x));n=sum(reply(130,'4860',t)==reply(130,'4860'+str(x),t)for t in c)
 if n==375:assert new==orig
 print('pad',x,'literal-equal',n,'out of',len(c))
c=orig[0,1];k,q=132,'246850381';g=split(c,k,q)
print('fixed second answer sizes',[(v,len(t)) for v,t in sorted(g.items())])
