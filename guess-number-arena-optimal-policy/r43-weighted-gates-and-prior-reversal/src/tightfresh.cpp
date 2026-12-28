#define R41_EMBED
#include "tightmulti.cpp"
#include "boot.hpp"
int main(int ac,char**av){init();safeRanks();int y=atoi(av[2]),th=atoi(av[3]);loadrank(av[1]);lowR=atoi(av[4]);paidR=boot(y);cout<<"rank "<<paidR<<endl;makeSmall();makeLarge();int global=th-1;
 for(int w:{1,2,3,4,7}){int F=158^(1<<w),n=0,st=0,best=th-1,nb=0;auto&t=rt(5,F);string line;ifstream in("work/g"+to_string(y)+"-"+to_string(w)+".out");int expected=-1;map<int,int>his;
 while(getline(in,line)){istringstream is(line);string tag;is>>tag;if(tag=="gate"){int t;is>>t>>expected;assert(t<=th);}if(tag!="candidate")continue;int ww,q,m,u;is>>ww>>q>>m>>u;auto g=partition(w,q,m);sort(g.begin(),g.end(),[](Mask a,Mask b){return W(a)>W(b);});int z=0;for(auto x:g){auto a=feature(x);z+=t[a.n][a.h];}assert(z<=u);if(z<th){n++;continue;}
 for(auto x:g){if(z<th)break;auto a=feature(x);z+=one(x,5,F)-t[a.n][a.h];}if(z>=th){st++;for(auto x:g){if(z<th)break;z+=multi(x,5,F)-one(x,5,F);}}
 n++;best=max(best,z);if(z>=th){his[z]++;nb++;cout<<"survivor "<<w<<" "<<q<<" "<<m<<" "<<u<<" "<<z<<"\n";}}
 assert(n==expected);global=max(global,best);cout<<"end "<<w<<" th "<<th<<" rows "<<n<<" after1 "<<st<<" after2 "<<nb<<" bound "<<best<<endl;}cout<<"fresh "<<global<<endl;}
