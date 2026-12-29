from bank import *
A=groups('80655437');B=groups('80655431'); tr=str.maketrans('17','71'); pack={}; swapped=0
for r,cs in A.items():
 c=B[r]
 trans=lambda t:t if len(t)==7 else t.translate(tr);src={worlds[i] for i in cs};dest={worlds[i] for i in c}; assert {trans(t) for t in src}==dest
 dic={}
 if all(len(t)==9 for t in src):
  assert {t.translate(tr) for t in src}==dest;dic['digit_witness']='0723456189'
 else:
  for w in (1,2):
   if w==2 and len(src)>250:break
   x=collections.Counter(menu1(cs)) if w==1 else down2(cs);y=collections.Counter(menu1(c)) if w==1 else down2(c)
   if 'forward_obstruction' not in dic and witness(x,y):dic['forward_obstruction']=(w,witness(x,y))
   if 'reverse_obstruction' not in dic and witness(y,x):dic['reverse_obstruction']=(w,witness(y,x))
   if len(dic)==2:break
 pack['%s%s'%r]=dic
print('pure',sum('digit_witness' in v for v in pack.values()),'two-sided obstruction',sum(len(v)==2 for v in pack.values()),'rest',[(k,list(v)) for k,v in pack.items() if len(v)!=2 and 'digit_witness' not in v]);Path(sys.argv[1]).write_text(json.dumps(pack,sort_keys=True,default=int)+'\n')
