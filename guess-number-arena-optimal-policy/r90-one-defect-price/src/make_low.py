from pathlib import Path as P
s=P('prior88/p75/src/finalpaid.cpp').read_text();s=s.replace('#include "bank.hpp"\n#include "cover.hpp"\n#include "half.hpp"','#include "soft-renamed.hpp"')
s=s.replace('int idx,F,n,W,best,h=7;', 'int idx,F,n,W,h;int best[2];string actions[2];')
p=s.index(' int minarity()');e=s.index(' void evaluate(',p);s=s[:p]+r'''
 U colors[64]{},pairs[7]{};
 void mk(){for(int j=0;j<n;j++)for(int v=0;v<n;v++)if(reply(139,"25046",ids[j])==reply(139,"25046",ids[v]))colors[j]|=1ull<<v;for(int j=0;j<7;j++){auto [x,y]=edge[j];U t=0;for(int i=0;i<n;i++)if(ids[i]==x||ids[i]==y)t|=1ull<<i;if(pc(t)==2)pairs[j]=t;}}
 bool dirty(U x){if(!x||!(x&(x-1)))return false;if(x&~colors[__builtin_ctzll(x)])return true;for(U p:pairs)if(p&&(x&p)==p)return true;return false;}
 int toll(U x){return dirty(x)?m(x):0;}
 int minarity(){return (n-1+h-1)/h;}
 void check(const U*ps,int tot,int k,const string&word){int ds=2*toll(full),ex=0;for(int j=0;j<tot;j++){U a=ps[j];ex+=max(0,pc(a)-h);if(ex>1)return;ds+=toll(a);if(ds>=max(best[0],best[1]))return;}
 int fail=0;for(int j=0;j<tot;j++){U x=ps[j];if(!(x&(x-1)))continue;B mask{};while(x){int i=__builtin_ctzll(x),u=ids[i];mask[u/64]|=1ull<<(u%64);x&=x-1;}if(one(mask,F)<0){if(++fail>1||oneSoft(mask,F,1).c==INF)return;}}
 for(int e=fail;e<=1;e++)if(ds<best[e]){best[e]=ds;actions[e]=to_string(k)+":"+word;}}
'''+s[e:]
p=s.index('if(pc(a)>h||pc(b)>h)');e=s.index(' alignas',p)
s=s[:p]+r'''if(max(0,pc(a)-h)+max(0,pc(b)-h)>1)continue;auto both=(p.two&s.zero)|(p.zero&s.two)|(p.one&s.one),c=(p.near&s.zero)|(p.zero&s.near)|(p.back&s.front),e=both&~c;if(max(0,pc(a)-h)+max(0,pc(b)-h)+max(0,pc(c)-h)+max(0,pc(e)-h)>1)continue;if(2*toll(full)+toll(a)+toll(b)+toll(c)+toll(e)>=max(best[0],best[1]))continue;
 U ps[32]{};for(int i=0;i<n;i++)ps[runs[p.raw[i]|(s.raw[i]<<4)]]|=1ull<<i;check(ps,32,139,p.q+s.q.substr(1));}}}
'''+s[e:]
s=s.replace('if(pc(x)>h){ok=false;', 'if(pc(x)>h+1){ok=false;').replace('if(v>h)return;', 'if(v>h+1)return;')
p=s.index('int main(');s=s[:p]+r'''
int main(int ac,char**av){init();bank();prepParts();map<int,B> sig;for(int i:all){if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);sig[reply(139,"25046",i)][i/64]|=1ull<<(i%64);}for(auto p:sig)colorClasses.push_back(p.second);int id,F,n,W,cap0,cap1;B b;
 while(cin>>id>>F>>n>>W>>hex>>b[0]>>b[1]>>b[2]>>dec>>cap0>>cap1){Ctx c;c.idx=id;c.F=F;c.n=n;c.W=W;c.set0=b;c.best[0]=cap0;c.best[1]=cap1;c.h=0;for(int w:{1,2,3,5})if(F&bit(w))c.h=max(c.h,H[w]);assert(c.h==4||c.h==7);c.init0();c.mk();assert(c.dirty(c.full));
 if(2*W<max(c.best[0],c.best[1])){c.green();c.red();c.yellow();c.lcs();}cout<<id<<" "<<F<<" "<<n<<" "<<W<<" cap "<<cap0<<" "<<cap1<<" lower "<<c.best[0]<<" "<<c.best[1]<<" actual "<<(c.actions[0].empty()?"-":c.actions[0])<<" "<<(c.actions[1].empty()?"-":c.actions[1])<<" joins "<<c.rjoins<<" LCS "<<c.lc<<endl;}}
'''
P('work/low.cpp').write_text(s)
