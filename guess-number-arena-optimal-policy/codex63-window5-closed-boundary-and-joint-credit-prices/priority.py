from merge import *
def bags(T):
 M=[[int(any(str(a)+str(b) in t for t in T)) for b in range(10)] for a in range(10)]
 row=[1]*10;z=[1]+[0]*9
 for i in range(2,10):
  row=[sum(a*b for a,b in zip(row,col)) for col in zip(*M)]
  x=sum(row)
  if x==0:break
  z=[sum(z[j-i*k]*math.comb(x+k-1,k) for k in range(j//i+1)) for j in range(10)]
 return sum(z)
def possible():
 B=load();Z=tables();D=quote(B,Z)
 ct=Counter()
 for v in rows(D):ct[v['j']]+=v['ct']
 A=[]
 for j,z in B.items():
    l,u,f,cap,new,_=D[j]
    y,a,r,g=z['r'][4:8]
    threshold=max(l,cap,y,a,g)
    if threshold<new:
        n=bags(z['T']);b,d,h=layers(z['T'])
        A.append((j,(new-threshold)*ct[j],n,threshold==l,h,d,z['r'][10:13],threshold,new))
 return A
if __name__=='__main__':
 A=possible()
 for C in (A,[w for w in A if w[3]],[w for w in A if not w[4]],[w for w in A if w[3]and not w[4]],[w for w in A if w[0] in set(map(int,open('priority.txt')))]):
    print(len(C),sum(w[1] for w in C),sum(w[2] for w in C))
 print([w for w in A if w[0] in set(map(int,open('priority.txt')))])
 print(sorted(A,key=lambda w:-w[1]/w[2])[:8])
