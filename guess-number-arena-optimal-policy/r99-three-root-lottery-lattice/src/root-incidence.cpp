#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <unordered_set>
#include <unordered_map>
#include <vector>
using namespace std; using M=uint64_t;
constexpr M H=((1ull<<45)-1)^4095, D=(1ull<<22)|(1ull<<31);
int wt(M z){return __builtin_popcountll(z)+__builtin_popcountll(z&D);}
int main(){
 unordered_set<M> all; M z; int j; while(cin>>z>>j){assert(!(z&~H)&&wt(z)==9);all.insert(z);}
 vector<M> v(all.begin(),all.end()); sort(v.begin(),v.end()); assert(v.size()==13300);
 unordered_set<M> complements; for(size_t i=0;i<v.size();++i)for(size_t k=0;k<i;++k)if(!(v[i]&v[k]))complements.insert(H^(v[i]|v[k]));
 unordered_map<M,vector<pair<M,M>>> starts;
 for(size_t i=0;i<v.size();++i)for(size_t k=0;k<i;++k)if(wt(v[i]&v[k])==1 && complements.count(v[i]|v[k])) {starts[v[i]|v[k]].push_back({v[i],v[k]});starts[v[i]|v[k]].push_back({v[k],v[i]});}
 long long nstarts=0,n31=0,n2=0,solutions=0;
 for(auto &entry:starts){
   M u=entry.first; assert(wt(u)==17);
   vector<M> sub;for(M s:v)if(!(s&~u))sub.push_back(s);
   for(auto [five,four]:entry.second){
     ++nstarts; M a=five&~four,b=four&~five,c=five&four;
     // On five-only, residual is 4; on four-only it is 5; intersection residual 0.
     // Parity forces three xor one = b (and both avoid c). Derive one from three.
     for(M three:sub){
       if(three&c)continue; M one=three^b;
       if(!all.count(one) || one&~u || one&c)continue;
       ++n31;
       // five-only: both selected -> residual zero; neither -> need two 2s.
       // four-only: three selected -> need one 2; one selected -> need two 2s.
       M both=(a&~three)|(b&~three), exactly=b&three, neither=u&~(both|exactly);
       assert(!(both&exactly) && !(both&neither) && !(exactly&neither));
       for(M two:sub){
         if((two&both)!=both || two&neither)continue;
         M other=both|(exactly&~two); if(all.count(other)){++solutions;}
         ++n2;
       }
     }
   }
 }
 cout<<"independent residual parity: masks "<<v.size()<<" complements "<<complements.size()<<" eligible unions "<<starts.size()<<" oriented 5/4 "<<nstarts<<" parity-valid 3/1 "<<n31<<" 2-column checks "<<n2<<" solutions "<<solutions<<"\n";
 assert(complements.size()==1629697&&starts.size()==5740&&nstarts==47070&&solutions==0);
}
