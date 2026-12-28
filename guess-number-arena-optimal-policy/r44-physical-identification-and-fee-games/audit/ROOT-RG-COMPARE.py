from pathlib import Path
from struct import iter_unpack
S=set()
for p in sorted(Path('rg-banks').glob('*.bin')):
 a=p.read_bytes();assert len(a)%18==0
 S.update(x[0]for x in iter_unpack('18s',a))
 print(p.name,'cumulative',len(S),flush=True)
assert len(S)==1923441
raw=Path('packet/output/wide-rg.bin').read_bytes()
assert len(raw)==30*1923441
for _,_,_,part in iter_unpack('<iii18s',raw):
 assert part in S
 S.remove(part)
assert not S
print('Complete paid red/green family matches all independently generated canonical partitions.')
