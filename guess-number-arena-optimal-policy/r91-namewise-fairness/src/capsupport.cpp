#include "coverfake.hpp"
#undef main
int dirty(M m){for(auto[a,b]:E)if((m>>a&1)&&(m>>b&1))return 1;return 0;}
int mass(M m){int v=0;for(;m;m&=m-1)v+=D[G[first(m)]].t.size()==7?2:1;return v;}
bool allow(M want){M hard=4095;for(int w:{1,3})for(auto&q:A[w]){
 int cost=13;
 for(M z:q.p)if(M y=z&hard){M T=want&y;int best=100;
 if(!T)best=2*mass(y)*dirty(y);
 if(!dirty(y)&&cnt(T)<=1)best=0;
 for(auto&b:A[4-w]){int c=mass(y)*dirty(y);for(M grp:b.p)if(M g=grp&y){if(cnt(g&T)>1||(dirty(g)&&(g&T))){c=100;break;}if(dirty(g))c+=mass(g);}best=min(best,c);}
 cost+=best;if(cost>25)break;
 }if(cost<=25)return true;
}return false;}
int main(){initialize();for(auto q:G)cout<<"N "<<D[q].t<<"\n";for(M m=0;m<4096;m++)if(cnt(m)<=4&&allow(m))cout<<"allowed 4095 "<<m<<"\n";
 for(M X:{29592358285895ull,26808992858528ull}){set<M>out;for(auto&q:paid){vector<M>ps;for(M g:q.p)if(g&X)ps.push_back(g&X);if(ps.size()<13)continue;auto f=[&](auto&&self,int i,M m)->void{if(i==ps.size()){out.insert(m);return;}for(M a=ps[i];a;a&=a-1)self(self,i+1,m|(a&-a));};f(f,0,0);}
 for(M m:out)cout<<"allowed "<<X<<" "<<m<<"\n";
}}
