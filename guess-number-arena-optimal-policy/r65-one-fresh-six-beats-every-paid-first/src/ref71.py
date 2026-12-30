from pathlib import Path
import json,glob
p=Path(__file__).resolve().parents[1]/'work/71';rows=json.loads((p/'sur.json').read_text());cuts={}
for f in p.glob('u*.bound'):
 a=[list(map(int,l.split())) for l in f.read_text().splitlines()]; 
 if len(a)!=6:continue
 j=int(f.name[1:-6]);n,h,u,paid=a[0][1:5];hold=max(0,6*(1+bool(h))-n-h);after=min(u,max(hold,paid,max(l[5]for l in a)));cuts[j]=u-after
left=[]; ans=[]
for k,w,u,S in rows:
 v=u-sum(cuts.get(j,0)for j in S);ans.append([k,w,u,v])
 if v>=1071:left.append([k,w,u,v,S])
(p/'rem.json').write_text(json.dumps(left)); (p/'refined.json').write_text(json.dumps(ans));print('cut',cuts,'left',len(left),'best',max(x[3]for x in ans))
if left:
 data={int((z:=l.split())[0]):int(z[1])for l in (p/'sur.data').read_text().splitlines()};v=set(range(len(left)));lst=[]
 while v:
  s=max((sum(j in left[i][4]for i in v),min(n,26),-j,j) for j,n in data.items()if j not in cuts and 7<=n<=65 and j not in lst);_,_,_,j=s;lst.append(j);v={i for i in v if j not in left[i][4]};print('next',j,data[j])
 (p/'next').write_text(' '.join(map(str,lst)))
