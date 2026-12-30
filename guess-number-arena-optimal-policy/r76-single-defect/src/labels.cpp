#define main market_main
#include "market.cpp"
#undef main
int main(){Ct x;vector<array<int,10>>pos;string q,t;ifstream ti("work/allnames"),f("work/allqs");while(ti>>t){array<int,10>p;p.fill(-20);for(int i=0;i<t.size();i++)p[t[i]-48]=i;pos.push_back(p);}int k;ofstream o("work/allqs.bin",ios::binary);while(f>>k>>q){map<int,int>d;vector<unsigned char>b;for(const auto&p:pos){int r=x.lab(k,q,p);auto it=d.try_emplace(r,d.size()).first;b.push_back(it->second);}o.write((char*)b.data(),b.size());}}
