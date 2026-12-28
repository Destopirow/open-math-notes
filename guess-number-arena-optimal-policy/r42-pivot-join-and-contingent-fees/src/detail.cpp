#define R41_EMBED
#include "refine.cpp"
int main(int ac,char**av){init();safeRanks();loadrank("work/rank21.txt");rootK=12;load42();lowR=8;makeSmall();int w=7,F=30,b=5;
for(int a=1;a<ac;a++){int q=atoi(av[a]),total=0;for(auto m:partition(w,q,2)){
int nu=m.count(),fmax=0;for(int j:{1,2,3,4}){int f=F^(1<<j);int mx=0;for(auto &q:small[j]){int u=0;for(auto g:q.g)if((g=g&m).nz())u+=multi(g,4,f);mx=max(mx,u);}fmax=max(fmax,mx);}
int low=split(3,F,11)[nu][0],pmax=low,above=0,tested=0;set<vector<Mask>>seen;auto&t=rt(3,F);
for(auto &row:hirow){int u=0;vector<Mask>g;for(int j=0;j<row.n;j++){Mask z;z.a={row.g[j].a&m.a[0],row.g[j].b&m.a[1],0};if(z.nz()){u+=t[z.count()][0];g.push_back(z);}}
if(u>pmax){above++;sort(g.begin(),g.end());if(!seen.insert(g).second)continue;int v=0;for(auto z:g)v+=multi(z,3,F);pmax=max(pmax,v);tested++;}}
int best=max({stop(m,5),fmax,pmax});total+=best;cout<<"branch "<<av[a]<<" "<<T[m.head()]<<" "<<nu<<" fresh "<<fmax<<" omitted "<<low<<" paid "<<pmax<<" upper "<<best<<" tested "<<tested<<endl;}cout<<"head "<<av[a]<<" "<<total<<endl;}}
