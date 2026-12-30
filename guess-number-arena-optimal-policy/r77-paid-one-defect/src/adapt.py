from pathlib import Path
p=Path('src')
s=(p/'r74-proof.cpp').read_text().split('int main(){init();bank();shadow();')[0]
# Gate on 25, not 24: with a single defect, a 25-name reply must be retained.
s=s.replace('if(m<=24){roots','if(m<=25){roots').replace('if(max(n0,n1)>24)','if(max(n0,n1)>25)').replace('if(max(a,b)>24)','if(max(a,b)>25)').replace('if(m>24)break;}if(m<=24)','if(m>25)break;}if(m<=25)').replace('pass24','pass25')
(p/'r77-paid.cpp').write_text(s+(p/'deficit.inc').read_text())
s=(p/'r74-lcs.cpp').read_text().replace('>24','>25').replace('<=24','<=25')
(p/'r77-lcs.cpp').write_text(s)
orig=(p/'r74-proof.cpp').read_text().split('int main(){init();bank();shadow();')[0]
for name,inc in [('front','frontier'),('deletion-check','deletion-check'),('native-discovery','native')]:
 (p/(name+'.cpp')).write_text(orig+(p/(inc+'.inc')).read_text())
(p/'fair.cpp').write_text(orig+(p/'fair.inc').read_text())
