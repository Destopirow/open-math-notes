from gen import *
def one(row):
 i,n,w=(row[k]for k in ('id','n','m'));p=lambda ext:D/(i+ext)
 if n==1:return
 # A legal width-5/width-6 substitution is at the first head, not each chosen child.
 b=p('.xbank');run([D/'bank',b],p('.in'));run([D/'fast',b],p('.in'),p('.greedy'));f=int(p('.greedy').read_text().split()[0])
 run([D/'local-tight',b,6,62,f],p('.in'),p('.swap'));a=int(p('.swap').read_text().split()[0])
 if 4*w>=a and not p('.seed').exists():run([D/'seed',5],p('.in'),p('.seed'))
 b.unlink();Path(str(b)+'.idx').unlink()
 print(i, f,a,flush=True)
if __name__=='__main__':
 with cf.ThreadPoolExecutor(max_workers=2)as pool:list(pool.map(one,sorted(json.loads((D/'nodes.json').read_text()),key=lambda a:-a['n'])))
