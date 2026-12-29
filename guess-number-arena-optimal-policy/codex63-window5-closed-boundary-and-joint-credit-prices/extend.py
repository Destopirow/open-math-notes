from merge import *
def expand():
 T={int(l.split()[0]):l for l in open('small.txt')}
 pri=set(map(int,open('priority.txt')))
 return ''.join(l for j,l in T.items() if j not in pri),''.join(str(j)+'\n' for j in T if j not in pri)
def layers2():return load('deep-deck.txt','deep-roots.txt')
def need2():
 base=tables()
 A=select(layers2(),True)
 return [(k,v) for k,v in A.items() if k not in base]
if __name__=='__main__':
 import sys
 if 'roots' in sys.argv:
  for key,s in zip(('roots','priority'),expand()):Path('deep-'+key+'.txt').write_text(s)
 else:
  C=need2();print(len(C),sum(cost(t) for k,t in C),Counter(len(t)//10 for k,t in C));make('deep-needs.txt',C)
