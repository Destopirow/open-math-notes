from entry import *
C,T,P=roots();(D0/'work/A10').write_text(''.join(t+'\n'for t in T))
assert (D0/'work/A10').read_bytes()==(D0/'cert/names.txt').read_bytes()
assert {a:len(s) for a,s in div(T,137,'122').items()}=={3:256,1:8,2:6,0:6}
