#include "bellman.hpp"
int main(int ac,char**av){int g=atoi(av[1]);int val[]={131,119,56,90,79,83,52};Solver s(g);s.build();s.init();map<pair<int,M>,int>cut;ifstream in("cert/guards"+to_string(g));assert(in.good());M z;int F,t,v,deep=0;
 while(in>>F>>z>>t>>v){assert((F&31)==F&&cnt(F)==4&&z&&!(z&~s.all)&&(t==0||t==1));int c=t?s.solve(z,5,F).u:s.sharp(z,5,F);assert(c<=v);assert(cut.emplace(make_pair(F,z),v).second);deep+=t;}
 cout<<"guards "<<cut.size()<<" deep "<<deep<<endl;
 for(int w=1;w<=5;w++){map<int,int>hist;F=31^s.bit(w);for(int i:s.by[w]){auto&a=s.A[i];int tot=0;for(auto z:a.g){auto it=cut.find({F,z});tot+=it==cut.end()?s.base(z,5,F):it->second;}hist[tot]++;if(tot>=val[g]-4)cout<<"possible "<<a.k<<" "<<a.word<<" "<<tot<<"\n";}
 cout<<"width "<<w<<" classes "<<s.by[w].size()<<" maximum "<<hist.rbegin()->first<<" histogram";for(auto [v,n]:hist)cout<<" "<<v<<":"<<n;cout<<"\n";}}
