from readpins import *
def load_inputs():
    P={}
    for s in open('parents.txt'):
        a=s.split()
        P[int(a[0])]=(list(map(int,a[1:8])),a[8:])
    return P
def roles(P):
    tag={}
    for i in range(11,18):
      for row in pinned('r'+str(i),'edits'):
        f,j,sector,street,ct,size=row[:6]
        if j not in P:continue
        assert len(P[j][1])==size
        data=(j,sector,street,ct)
        assert tag.setdefault(f,data)==data
    ans=[]
    for row in pinned('r17','native'):
        f,j,ol,l,ou,st,u,fresh,paid,orig,stop=row
        if j not in P or l>=u or min(fresh,max(paid))<=l:continue
        assert [l,u,fresh,*paid]==P[j][0]
        j2,site,a,t=tag.get(f,(j,'F',f,1))
        assert j==j2 and t>=1
        ans.append((f,j,site,a,t))
    return ans
