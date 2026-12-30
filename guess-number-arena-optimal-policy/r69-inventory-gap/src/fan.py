from walk import *
import subprocess
def main():
 p=subprocess.Popen([str(D/'work/prior'),'15'],cwd=D,stdin=subprocess.PIPE,stdout=subprocess.PIPE,text=True)
 lines={};results={}
 def run(a,h):
  a,h=map(int,(a,h));k=(a,h)
  if k not in lines:
   p.stdin.write(f'{a} {h}\n');p.stdin.flush();line=p.stdout.readline();assert line
   if a:state=sample(line)
   else:
    _,_,l,u,js=line.split(maxsplit=4);Q=json.loads(js);z=literal(Q,S,6,{4,7,8,9},0,1);L,H=[sum(v for t,v in z.items()if(len(t)==7)==v0)for v0 in (False,True)]
    assert int(l)==int(u)==H;state=(None,L,H,int(l),int(u))
   print('oracle',a,h,*state[1:5],flush=True);assert state[3]==state[4]
   lines[k]=line;results[k]=tuple(state[1:3])
  return results[k]
 left=run(1,0);right=run(0,1)
 def go(P,Q):
  if P==Q or P[1]==Q[1]:return
  x,y=P;z,w=Q;assert y<w and x>=z,(P,Q)
  f=F(x-z,w-y);v=run(f.denominator,f.numerator)
  now=f.denominator*v[0]+f.numerator*v[1];old=f.denominator*x+f.numerator*y
  assert now>=old
  if now>old:go(P,v);go(v,Q)
 go(left,right)
 # identify robust canonical tie policy (from extra right vertex or interior support)
 for r in (F(1),F(2),F(4),F(8)):run(r.denominator,r.numerator)
 p.stdin.close();assert p.wait()==0
 (D/'work/fan.json').write_text(json.dumps(list(lines.values()),separators=(',',':'))+'\n')
if __name__=='__main__':main()
