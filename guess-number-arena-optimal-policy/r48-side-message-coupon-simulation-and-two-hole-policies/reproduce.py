from pathlib import Path
import sys,subprocess as s,os
root=Path(__file__).resolve().parent;os.chdir(root);mode=sys.argv[1] if len(sys.argv)>1 else 'all'
assert mode in ('all','verify','native','channel','backing')
if mode!='backing':s.run([sys.executable,'reproduce_core.py',mode],check=True)
if mode in ('all','backing'):s.run([sys.executable,'src/reproduce_stock.py'],check=True)
