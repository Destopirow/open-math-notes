from gen import *
def one(r):
 i='t'+str(r);p=lambda s:D/(i+s);bank(i);run([D/'local-tight',p('.bank'),6,94,0],p('.in'),p('.price'));run([D/'seed',5],p('.in'),p('.seed'));p('.bank').unlink();p('.bank.idx').unlink()
if __name__=='__main__':
 sp.run(['node','src/special.cjs'],check=True)
 with cf.ThreadPoolExecutor(max_workers=2)as pool:list(pool.map(one,[2,3,4]))
