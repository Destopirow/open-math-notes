from pathlib import Path
import hashlib,json
def capture():
 W=Path('work');O=Path('output');names=[]
 for y in [11,20]:
  names.extend([W/f'boot{y}.txt']+[W/f'g{y}-{w}.out'for w in [1,2,3,4,7]])
  names.extend([W/f'{f}{y}-{w}.bin'for f in 'bz' for w in [5,6,7,8,9]])
  names.extend([O/f'{tag}{y}.txt'for tag in ['gate','seven','deep','sw',('combo'if y==11 else'fastshort')]]+[O/f'scoped{y}.json'])
 names.extend(O/(n+'.bin')for n in ['wide-rg','lcs','near',*[f'complex{j}'for j in range(6)]])
 names.extend([W/'check-a-106527834.probe',W/'check-c-806142735.probe',O/'red11.json',O/'reg11.json',W/'native.json',O/'fixed.json',O/'ranges.json'])
 return {str(p):dict(bytes=p.stat().st_size,sha256=hashlib.sha256(p.read_bytes()).hexdigest())for p in names}
