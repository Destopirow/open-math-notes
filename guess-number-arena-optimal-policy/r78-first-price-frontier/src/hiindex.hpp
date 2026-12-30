#include "bank.hpp"
#include "cover.hpp"
map<pair<B,int>,bool>can;map<B,bool>injectMemo;vector<Op>hi;vector<vector<ll>>bad;int lim[22]{};
void loadHi(){init();bank();int k,h;string q;ifstream in("work/high.tsv");while(in>>k>>q>>h){Lab raw;for(int i:all)raw[i]=reply(k,q,i);int mp[128]{},n=0;Lab l;for(int i:all){if(!mp[raw[i]])mp[raw[i]]=++n;l[i]=mp[raw[i]]-1;}assert(n==h);hi.push_back({k,q,l,h});}assert(hi.size()>4287);stable_sort(hi.begin(),hi.end(),[](auto&a,auto&b){return a.h>b.h;});prepParts();bad.assign(129*128/2,vector<ll>((hi.size()+63)/64));for(int a=0;a<hi.size();a++){auto&q=hi[a];for(int x=0;x<=q.h;x++)lim[x]++;V seen[32];for(int i:all){auto &v=seen[q.l[i]];for(int j:v)bad[i*(i-1)/2+j][a/64]|=1ull<<(a%64);v.push_back(i);}}}
