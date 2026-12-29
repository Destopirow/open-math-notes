from pathlib import Path
from collections import Counter
T=Path(__file__).with_name('row1.txt').read_text().split()
for q,arity in [('134685246',18),('05246852',12),('4685246',11),('121212121',2),('046850321',15),('246850381',14),('000000000',1)]:
 g=Counter(tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1))for k in range(2,len(q)+1))for t in T)
 assert len(g)==arity
 print(q,len(g),sorted(g.values(),reverse=True))
