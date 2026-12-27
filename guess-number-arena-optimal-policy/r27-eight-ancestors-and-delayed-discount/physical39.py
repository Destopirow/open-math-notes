from pathlib import Path
from collections import defaultdict
import os,json,subprocess
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'));B=Path(os.environ.get('R25','guess-audit-relay5/r25'))
exec((RR/'independent-native-base.py').read_text().split('class Node:')[0].replace("P=Path(__file__).resolve().parent;R=P/'records'",""))
src=(B/'paid6-eval.cpp').read_text().split('int main(int argc,char**argv)')[0]
src=src.replace('struct V{int lo,hi,k=-1,ri=-1;};','vector<Row> paid;struct V{int lo,hi,k=-1,ri=-1;};')
needle=' // Nonclairvoyant first-word search.'
new=' if(b>=2&&(b-2)*W>res.lo){for(int i=0;i<(int)paid.size();i++){if((int)paid[i].p.size()<__builtin_popcountll(s))break;bool yes=true;for(M u:paid[i].p){u&=s;if(u&(u-1)){yes=false;break;}}if(yes){res.lo=(b-2)*W;res.k=-2;res.ri=i;break;}}}\n'
assert needle in src;src=src.replace(needle,new+needle)
src+=r"""
uint32_t seed=18793;uint32_t draw(){seed^=seed<<13;seed^=seed>>17;return seed^=seed<<5;}
void emit(Engine&e,M s,int b,int a){auto v=e.val(s,b,a);if(v.k==-1){cout<<"null";return;}auto&r=v.k==-2?e.paid[v.ri]:e.bank[v.k][v.ri];int tag=r.q.o=='G'?128+r.q.c:r.q.o=='Y'?137:r.q.o=='R'?139:138;cout<<'['<<tag<<",\""<<r.q.q<<"\",[";bool f=true;if(v.k>=0)for(M t:r.p)if(t&s){M z=t&s;auto u=e.val(z,b-1,a^(1<<v.k));if(u.k==-1)continue;if(!f)cout<<",";f=false;cout<<"[\""<<e.C[__builtin_ctzll(z)]<<"\",";emit(e,z,b-1,a^(1<<v.k));cout<<"]";}cout<<"]]";}
int main(){int n,M0;cin>>n>>M0;vector<string>C(n);for(auto&t:C)cin>>t;Engine e(C,M0);e.build();int a=0;for(int k:e.widths)a|=1<<k;set<vector<M>>seen;
 auto add=[&](Q q){if(!(M0>>q.q.size()&1))return;auto p=literal(C,q);if(seen.insert(p).second)e.paid.push_back({p,q});};
 for(int z=0;z<20000;z++){int k=5+draw()%5;string q(k,'0');for(int i=0;i<k;i++){auto&t=C[draw()%n];q[i]=i<(int)t.size()&&z%3?t[i]:char('0'+draw()%10);}if(z%4==1){auto t=C[draw()%n];for(int i=0;i<k;i++)q[i]=t[i%t.size()];for(int i=0;i<2;i++)swap(q[draw()%k],q[draw()%k]);}add({'L',q,0});add({'R',q,0});add({'G',q,1+(int)(draw()%(k-1))});if(z%6==0)add({'Y',q,0});}
 stable_sort(e.paid.begin(),e.paid.end(),[](auto&a,auto&b){return a.p.size()>b.p.size();});auto v=e.val(e.all,5,a);cout<<"{\"lo\":"<<v.lo<<",\"hi\":"<<v.hi<<",\"paid\":"<<e.paid.size()<<",\"plan\":";emit(e,e.all,5,a);cout<<"}\n";}
"""
(P/'physical39.cpp').write_text(src);subprocess.run(['g++','-O3','-std=c++17',str(P/'physical39.cpp'),'-o',str(P/'physical39')],check=True)
C=(B/'six-39.txt').read_text().split()[5:];cand=[l for l in (R/'fullmenu-39.txt').read_text().splitlines()if l.startswith('RECORD ')][-1].split(' ',3);p=json.loads(cand[3]);assert rec(C,6,960,p)[0]==int(cand[2])==136 and p[:2]==[139,'54076']
roots={obs('R','54076',0,t):v for t,v in p[2]};g=defaultdict(list)
for t in C:g[obs('R','54076',0,t)].append(t)
ss=[];children=[]
for i,(y,H)in enumerate(sorted(g.items())):
 inp=f'{len(H)} 992\n'+' '.join(H)+'\n';out=subprocess.check_output([str(P/'physical39')],input=inp,text=True,stderr=subprocess.DEVNULL);z=json.loads(out);base=rec(H,5,992,roots.get(y));ss.append([list(y),len(H),sum(map(weight,H)),base[0],z['lo'],z['hi']]);assert rec(H,5,992,z['plan'])[0]==z['lo']<=z['hi'];winner=z['plan'] if z['lo']>base[0] else roots.get(y);children.append([H[0],winner])
p=[139,'54076',children];sc=rec(C,6,960,p);assert sc[0]>=136
(R/'named39.json').write_text(json.dumps(dict(signed=sc,plan=p,children=ss,heldUpper=sum(r[-1]for r in ss),heldLower=sc[0]),separators=(',',':'))+'\n');print('PHYSICAL39',ss,sc)
