from inspectb import *
import os,sys
def wider():
    wo=Path.cwd();path=B3.resolve()
    sys.path.insert(0,str(path));os.chdir(path)
    from readpins import pinned,parents
    P=parents();hall=dict(pinned('r11','hall'));addr={}
    for i in range(11,18):
        for f,j,s,a,t,*_ in pinned('r'+str(i),'edits'):
            assert addr.setdefault(f,(s,a,t))==(s,a,t)
    A={};V=[]
    for f,j,ol,l,ou,st,u,z,paid,src,h in pinned('r17','native'):
        b=P[j]
        if len(b)!=4 or any(r[3]!='0123456789' for r in b) or len(b[0][2])<38 or l>=u or l>=min(z,max(paid)):continue
        C=b[0][2];m=len(hall[j][0]['cuts'])+1
        if m<4:continue
        assert j not in T and 4<=m<=7 and all(x[2]==C for x in b) and [x[4] for x in b]==paid and h<=l
        W=list(map(weight,C));k=(m//2+1)*(m-m//2+1)
        vals=[j,l,u,z,*paid,k,k if max(W)>min(W) else 0,30,30,30,30,*C]
        assert A.setdefault(j,vals)==vals
        V.append([f,j,m,len(C),sum(W),l,u,z,paid,*addr.get(f,('F',f,1))])
    os.chdir(wo);return A,V
if __name__=='__main__':
    a,v=wider()
    print(len(a),len(v),collections.Counter(tuple(sorted(set(map(weight,t[14:])))) for t in a.values()))
    print('G',sum(math.prod(len(d-{None})+1 if len(d)>1 else 1 for d in [{s[i] if i<len(s) else None for s in row[14:]} for i in range(9)]) for row in a.values()))
    Path('wide.txt').write_text(''.join(' '.join(map(str,row))+'\n' for j,row in sorted(a.items())),encoding='utf8')
    Path('wide.json').write_text(json.dumps(v,separators=(',',':'))+'\n')
