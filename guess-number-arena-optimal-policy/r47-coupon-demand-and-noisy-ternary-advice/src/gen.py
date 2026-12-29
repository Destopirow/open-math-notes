from pathlib import Path
import json,subprocess as sp,concurrent.futures as cf,sys
D=Path('work')
def run(cmd,inp=None,out=None):
 with (open(inp,'rb') if inp else open('/dev/null','rb')) as a,(open(out,'wb') if out else open('/dev/null','wb')) as b:sp.run(list(map(str,cmd)),stdin=a,stdout=b,check=True)
def bank(i):run([D/'bank',D/(i+'.bank')],D/(i+'.in'))
def native(row):
 i,n,w,f=(row[k]for k in ('id','n','m','old'));p=lambda s:D/(i+s)
 if n==1 or f==5*w:return
 bank(i);run([D/'local',p('.bank'),6,94,f],p('.in'),p('.local'));a,b,_,_,s,_=p('.local').read_text().split(' ',5)
 if 4*w>=int(a):run([D/'seed',5],p('.in'),p('.seed'))
 p('.bank').unlink();p('.bank.idx').unlink()
 print(i,f,'->',a,b,flush=True)
def advice(i):
 bank(i);run([D/'server',D/(i+'.bank'),'caps',D/(i+'.caps')],D/(i+'.in'))
def main():
 with cf.ThreadPoolExecutor(max_workers=2)as pool:
  if sys.argv[1]=='advice':list(pool.map(advice,['l41','l32','l40']))
  else:list(pool.map(native,sorted(json.loads((D/'nodes.json').read_text()),key=lambda a:-a['n'])))
if __name__=='__main__':main()
