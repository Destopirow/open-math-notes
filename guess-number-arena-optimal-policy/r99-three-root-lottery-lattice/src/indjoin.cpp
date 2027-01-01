// Independent exhaustive six-subset join. No Bloom table, no reversed row-class splitting.
#include <bits/stdc++.h>
using namespace std;using M=uint64_t;
M D=(1ull<<22)|(1ull<<31),H=((1ull<<45)-1)^4095;
int mass(M u){return __builtin_popcountll(u)+__builtin_popcountll(u&D);}
int main(){set<M>S;M m;int j;while(cin>>m>>j){S.insert(m);assert(mass(m)==9&&!(m&~H));}vector<M> v(S.begin(),S.end());unordered_set<M>U;
 for(int i=0;i<v.size();i++)for(int h=0;h<i;h++)if(!(v[h]&v[i]))U.insert(H^(v[h]|v[i]));
 // Fixed labelled columns (descending weights). Row patterns determined by weight=9 and their exact B-masses.
 int q[6]={5,4,3,2,2,1},deg[64]{},pairMass[6][6]{};
 for(int r=0;r<64;r++){int s=0;for(int i=0;i<6;i++)if(r>>i&1)s+=q[i];if(s==9){
  if(r==(1|2))deg[r]=1;
  else if(r==(1|4|32))deg[r]=5;
  else if(r==(1|8|16))deg[r]=3;
  else if(r==(2|8|16|32))deg[r]=4;
  else if(r==(2|4|8)||r==(2|4|16))deg[r]=2;
  else assert(false);
 }}
 for(int r=0;r<64;r++)for(int i=0;i<6;i++)for(int j=0;j<6;j++)if((r>>i&r>>j)&1)pairMass[i][j]+=deg[r];
 unordered_map<M,vector<pair<int,int>>> candidates;long long pairs=0;
 for(int i=0;i<v.size();i++)for(int j=0;j<i;j++){M u=v[i]|v[j];if(mass(v[i]&v[j])==1&&U.count(u)){candidates[u].emplace_back(i,j);++pairs;}}
 long long picked[7]{};M pick[6];long long solutions=0;
 for(auto&[u,starts]:candidates){vector<M>within;for(M s:v)if(!(s&~u))within.push_back(s);
  for(auto[i,j]:starts)for(int rev=0;rev<2;rev++){pick[0]=rev?v[i]:v[j];pick[1]=rev?v[j]:v[i];
  auto search=[&](auto&& next,int k)->void{picked[k]++;if(k==6){int actual[64]{};for(M w=u;w;w&=w-1){M z=w&-w;int r=0;for(int i=0;i<6;i++)if(pick[i]&z)r|=1<<i;actual[r]+=mass(z);}if(equal(begin(actual),end(actual),begin(deg)))solutions++;return;}
   for(M s:within){bool ok=true;for(int i=0;i<k;i++)if(mass(s&pick[i])!=pairMass[k][i]){ok=false;break;}if(!ok)continue;pick[k]=s;next(next,k+1);}};search(search,2);
 }}
 cout<<"masks "<<v.size()<<" disjoint-complements "<<U.size()<<" eligible-unions "<<candidates.size()<<" unordered-54 "<<pairs<<" partial-jobs";for(int i=2;i<=6;i++)cout<<" "<<picked[i];cout<<" solutions "<<solutions<<"\n";assert(!solutions);
}
