exec(open('src/stagec.py').read())
dl={}
for x in rows('work/deletion-d.tsv'):dl.setdefault(int(x[0]),[]).append(x)
for x in rows('work/low4d.tsv'):
 j=next(i for i,r in enumerate(R)if key(r)==tuple(x[:4]));v=list(map(int,x[4:7]))
 if j in dl:
  assert len(dl[j])==len({l[1]for l in dl[j]})==int(R[j][2]) and bounds[j][0]==NO
  y=max(max(int(l[2])for l in dl[j]),v[2],int(R[j][9]));lowerUpper(j,[NO,y,y])
 else:lowerUpper(j,[max(u,vv)for u,vv in zip(v,map(int,R[j][10:13]))])
L=fold(C)
P('cert/cheap-upper.tsv').write_text('k word strict_upper twozero_upper onebad_upper\n'+''.join(' '.join(map(str,x))+'\n'for x in L))
assert len(L)==45 and [x[1]for x in L if x[4]>=175]==['04'] and [x[1]for x in L if x[3]>=174]==['04','04020']
for i in (2,3,4):print('upper leaders mode',i,sorted(L,key=lambda y:-y[i])[:9])

