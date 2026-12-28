// A short first opening leaves width 7 fresh. Drop the generic permitted answer rank
// 8 -> 6 and explicitly price every fresh width-7 partition of rank >=7.
#define R41_EMBED
#include "tightmulti.cpp"
#include "boot.hpp"
int main(int ac,char**av){init();safeRanks();loadrank(av[1]);int y=atoi(av[2]),T0=atoi(av[3]);paidR=boot(y);lowR=6;makeSmall();makeLarge();ifstream in(av[4]);assert(in);string line;int n=0;while(getline(in,line)){istringstream v(line);string tag;int w,q,m,shape,u;v>>tag;if(tag!="survivor")continue;v>>w>>q>>m>>shape>>u;if(w==7||u<T0)continue;int F=158^(1<<w),z=0;for(auto g:partition(w,q,m))z+=multi(g,5,F);assert(z<=u);cout<<"short "<<w<<" "<<q<<" "<<m<<" "<<u<<" "<<z<<"\n";n++;}cout<<"named7 "<<large.size()<<" rows "<<n<<endl;}
