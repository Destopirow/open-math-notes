from pricefacts import *
rows=json.loads((D/'ledger.json').read_text())['rows'];z=[]
for v in rows:
 id=v['id'];lo=v['lo'];n=v['n']
 if n>1:
  a,b,sg,p=readprice(D/(id+'.swap'));u=pp(id,sg,a);assert a==b and a>=u['u'],(id,a,b,u)
 else:a=b=v['lo'];p=None;u={'u':0,'mode':'singleton'}
 assert a<=lo;z.append({'id':id,'y':v['y'],'r':v['r'],'m':v['m'],'n':n,'keep6':lo,'keep5':a,'paid':u,'tree':p})
write('stock-rows.json',z)
