from rules import *
p=Path(__file__).resolve().parents[1]/'work';S={5,6,7,8,9}
for n,v in [(129,164),(69,126),(77,134),(59,111),(48,95),(33,74)]:
 f=next(p.glob(f'n{n}-*.job'));T=f.read_text().split()[7:];line=Path(str(f)+'.train').read_text().strip();x=line.split(maxsplit=4);P=json.loads(x[4]);assert int(x[3])==v==evalp(T,5,S,P)[0];print(n,v,P[:2])
