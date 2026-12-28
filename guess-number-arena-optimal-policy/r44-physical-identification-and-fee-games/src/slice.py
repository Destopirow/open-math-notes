"""Build variably localized rank tables while preserving the pinned upstream source unchanged."""
from pathlib import Path
import subprocess as S,shutil,os,sys
W=Path('work/slicebuild');(W/'up').mkdir(parents=True,exist_ok=True);(W/'src').mkdir(exist_ok=True)
for p in Path('up').glob('*'):shutil.copy(p,W/'up'/p.name)
for n in ('fastmulti.cpp','boot.hpp'):shutil.copy(Path('src')/n,W/'src'/n)
p=W/'up/kernel.hpp';s=p.read_text().replace('int rankCap[10]={};','int childCap[10]; int rankCap[10]={};')
assert s.count('r=max(r,rankCap[w]);auto &a=split')==1
s=s.replace('r=max(r,rankCap[w]);auto &a=split','r=max(r,childCap[w]);auto &a=split').replace('auto &a=split(b-1,F^(1<<w),rankCap[w]);','auto &a=split(b-1,F^(1<<w),childCap[w]);')
p.write_text(s)
s=Path('src/indexed6.cpp').read_text();a=s.index('ifstream in(av[4]);');s=s[:a]+r'''
ifstream in(av[4]);assert(in);int w,q,m,orig;while(in>>w>>q>>m>>orig){
 auto gs=partition(w,q,m);int sum=0;for(auto s:gs){copy(rankCap,rankCap+10,childCap);
 for(int j=1;j<=4;j++){int z=1;for(auto&r:small[j]){int v=0;for(auto g:r.g)v+=(g&s).nz();z=max(z,v);}childCap[j]=min(childCap[j],z);}
 for(int j=5;j<=9;j++)childCap[j]=min(childCap[j],11);
 vector<int>found;hitlist(s,found);for(int x:found){int w0=hr[x/32].w;childCap[w0]=max(childCap[w0],x%32);}
 vector<int>tmp;auto &large7=sevenList(s,tmp);int z=6;for(int x:large7)z=max(z,x%32);childCap[7]=min(childCap[7],z);
 memo.clear();alloc.clear();tightmemo.clear();solv.clear();cache.clear();paidR=*max_element(childCap+1,childCap+10);
 int v=patch(s,5,158^(1<<w));cout<<"child "<<w<<" "<<q<<" "<<m<<" "<<s.count()<<" "<<(s&hd).count()<<" "<<v<<" caps";for(int j=1;j<=9;j++)cout<<" "<<childCap[j];cout<<endl;sum+=v;}
 cout<<"head "<<w<<" "<<q<<" "<<m<<" "<<orig<<" "<<sum<<endl;}}
'''
# Complete width-seven low-rank sieve. LCS rank need not be at most five.
fm=W/'src/fastmulti.cpp';v=fm.read_text();code=r"""
long long lc_phys=0;
void ll7(int len,int orbit){if(len==7){lc_phys+=orbit;unsigned u=0;for(int i=0;i<N;i++)u|=1u<<__builtin_popcount(st[len].L[i]);if(__builtin_popcount(u)<=lowR)return;array<Mask,16>b{};for(int i=0;i<N;i++)b[__builtin_popcount(st[len].L[i])].put(i);vector<Mask>g;for(auto z:b)if(z.nz())g.push_back(z);addLarge(g);if(orbit==2){for(auto&z:g)z=image(z);addLarge(g);}return;}for(int d=0;d<10;d++){if(orbit==1&&d==2)continue;for(int i=0;i<N;i++){unsigned a=st[len].L[i],x=a|match[d][i];st[len+1].L[i]=x&~(x-((a<<1)|1));}ll7(len+1,orbit==2||d==1?2:1);}}
"""
v=v.replace('void makeLarge(){',code+'void makeLarge(){').replace('assert(lcs<=lowR&&ys.size()<=size_t(lowR));','assert(ys.size()<=size_t(lowR));if(lcs>lowR){for(int d=0;d<10;d++)for(int i=0;i<N;i++)match[d][i]=posi[i][d]?1u<<(posi[i][d]-1):0;ll7(0,1);assert(lc_phys==10000000);}cerr<<"LCS physical "<<lc_phys<<endl;')
fm.write_text(v)
s=s.replace('lowR=6;','lowR=atoi(av[3]);assert(lowR>=4&&lowR<=6);').replace('for(int r=7;r<=rankCap[7];r++)','for(int r=lowR+1;r<=rankCap[7];r++)').replace('int z=6;for(int x:large7)','int z=lowR;for(int x:large7)')
(W/'src/slice.cpp').write_text(s)
S.run(['g++','-O3','-std=c++17']+([]if os.getenv('PORTABLE')else['-march=native'])+[str(W/'src/slice.cpp'),'-o','work/slice'],check=True)
