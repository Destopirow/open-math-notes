import itertools,collections
# Multiplication table F4 under x²=x+1, independently specified.
M=((0,0,0,0),(0,1,2,3),(0,2,3,1),(0,3,1,2))
v={}
for x,z in itertools.product(range(4),repeat=2):
    v[x+32*z+128*M[x][z]]=-1
for y,z in itertools.product(range(1,8),range(4)):
    k=4*y+128*z
    assert k not in v
    v[k]=1
assert len(v)==44
a=[sum(s*(-1 if (k&x).bit_count()%2 else 1) for k,s in v.items())%3 for x in range(512)]
assert [x for x,y in enumerate(a) if not y]==[0]
print('44 distinct: coefficients',collections.Counter(v.values()),'values',collections.Counter(a))
print('Davenport zero-sumfree lower r+8, upper excludes r+9; r = 31,32,33:',[r+9 for r in (31,32,33)])
