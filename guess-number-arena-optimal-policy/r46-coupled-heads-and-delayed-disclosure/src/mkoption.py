"""Generate a separate variant so a virtual label action cannot silently enter the native solver."""
from pathlib import Path
def build():
 d=Path('work/option-src');d.mkdir(exist_ok=True);s=Path('src/bank.cpp').read_text();assert s.count('bank[7]')==1
 (d/'bank.cpp').write_text(s.replace('bank[7]','bank[8]'))
 s=Path('src/gate.cpp').read_text().split('struct T{')[0];assert 'rk[7]'in s and "ostringstream o;o<<'['"in s
 s=s.replace('rk[7]','rk[8]').replace('w<=6;w++','w<=7;w++').replace("ostringstream o;o<<'['",'if(a.w==7)return "[0,\\"label\\"";ostringstream o;o<<\'[\'')
 (d/'option.cpp').write_text(s+Path('src/option-main.inc').read_text())
if __name__=='__main__':build()
