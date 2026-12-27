from pathlib import Path
import os,json
P=Path(__file__).resolve().parent;B=Path(os.environ.get('R26','guess-audit-relay6/r26'))/'records';O=P/'inputs';O.mkdir(exist_ok=True)
for z in json.loads((B/'next-eight.json').read_text()):
 def put(f,C,m): (O/f).write_text(f'{len(C)} {m} G 0 0\n'+'\n'.join(C)+'\n')
 for y,C in z['cells'].items():put(f"s{z['n']}-{len(C)}-{''.join(map(str,json.loads(y)))}.txt",C,z['M']|1<<len(z['old'][1]))
 put(f"p{z['n']}.txt",sum(z['cells'].values(),[]),z['M'])
for z in json.loads((B/'reserve-input.json').read_text()):put(f"r{z['j']}.txt",z['C'],z['M'])
