from prep import *
f=(d/'inputs/r62.row0.wlook').read_text().splitlines();lim=164
jobs=[(int(w),int(raw),int(v),int(k),q)for typ,w,raw,v,k,q in(x.split()for x in f if x.startswith('C '))if int(v)>=lim]
cnt=collections.Counter(x[0]for x in jobs);hist=collections.Counter()
for l in f:
 if l.startswith('D '):
  _,w,v,n=map(str,l.split())
  if int(v)>=lim:hist[int(w)]+=int(n)
assert cnt==hist and len(jobs)==258
(d/'work/jobs').write_text(''.join(f'{k} {q} {v}\n'for w,r,v,k,q in sorted(jobs,key=lambda t:(-t[2],t[3],t[4]))))
