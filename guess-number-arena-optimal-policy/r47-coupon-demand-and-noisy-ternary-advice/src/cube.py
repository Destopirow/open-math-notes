from gen import *
def cube(row):
 i,n=row['id'],row['n'];p=lambda ext:D/(i+ext)
 if i!='n12_2':return
 b=p('.cbank');run([D/'bank',b],p('.in'));run([D/'cube',b],p('.in'),p('.cube'));b.unlink();Path(str(b)+'.idx').unlink()
if __name__=='__main__':
 with cf.ThreadPoolExecutor(max_workers=2)as pool:list(pool.map(cube,json.loads((D/'nodes.json').read_text())))
