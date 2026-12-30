#include "bank.hpp"
int main(){init();bank();V g;for(int i:all)if(reply(129,"14",i)==1)g.push_back(i);assert(g.size()==42);int m;while(cin>>m){V c(129);int total=0;for(int&v:c){cin>>v;total+=v;assert(v>=0);}int best=0,ct=0;string name;
for(int w:{1,3,5})for(int a:cheap[w]){ct++;vector<V>groups(32);for(int i:g)groups[D[a].l[i]].push_back(i);int v=0,ex=0;for(auto&b:groups){if(b.size()==1)v+=c[b[0]];if(m==2&&b.size()==2)ex=max(ex,max(c[b[0]],c[b[1]]));}if(v+ex>best){best=v+ex;name=to_string(D[a].k)+" "+D[a].q;}}
assert(ct==70757);cout<<"premium "<<m<<" "<<best<<" "<<total<<" "<<ct<<" "<<name<<endl;}}
