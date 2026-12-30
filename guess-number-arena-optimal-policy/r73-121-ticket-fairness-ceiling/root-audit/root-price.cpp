#include <algorithm>
#include <array>
#include <bit>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
#include <unordered_set>
#include <vector>
using namespace std;
using U=uint32_t; using L=long long;
constexpr int N=19,K=10; constexpr U ALL=(1u<<N)-1;
array<string,N> target;
array<vector<vector<U>>,6> bank;
array<array<L,K>,1u<<N> P;
array<array<L,K>,6> dummy;
int ans(string const&q,string const&t,int mode){
 if(mode<5){int n=0,m=0;for(int i=0;i<(int)q.size()&&i<(int)t.size();++i)if(q[i]==t[i]) (i<mode?n:m)++; return n*16+m;}
 if(mode==5){int n=0;for(char x:q)n+=(t.find(x)!=string::npos);return n;}
 if(mode==6){int dp[10][10]{};for(int i=1;i<=(int)q.size();++i)for(int j=1;j<=(int)t.size();++j)dp[i][j]=max({dp[i-1][j],dp[i][j-1],dp[i-1][j-1]+(q[i-1]==t[j-1])});return dp[q.size()][t.size()];}
 int n=0;for(int len=2;len<=(int)q.size();++len){int matches=0;for(int i=0;i+len<=(int)q.size();++i)matches+=t.find(q.substr(i,len))!=string::npos;n=n*16+matches;}return n;
}
struct Outcome {array<L,K> best;vector<U> tie;};
map<pair<int,U>,Outcome> cache;
Outcome const& score(int w,U part){
 auto it=cache.find({w,part});if(it!=cache.end())return it->second;
 unordered_set<U> distinct;
 for(int j:{1,2,3,5})if(j!=w)for(auto const& row:bank[j]){
 U singles=0;for(U m:row){U v=part&m;if(v&&!(v&(v-1)))singles|=v;}
 distinct.insert(singles);
 }
 Outcome o;o.best.fill(-1);
 for(U m:distinct){for(int k=0;k<K;++k)o.best[k]=max(o.best[k],P[m][k]);}
 for(U m:distinct)if(P[m][0]==o.best[0])o.tie.push_back(m);
 return cache.emplace(make_pair(w,part),move(o)).first->second;
}
int main(){
 ifstream in("root-prices.in");for(auto&t:target)in>>t;
 array<L,K> expected{},best{};for(int k=0;k<K;++k){for(int j=0;j<N;++j)in>>P[1u<<j][k];in>>expected[k];}for(U m=1;m<=ALL;++m)if(m&(m-1)){U lo=m&(-m);for(int k=0;k<K;++k)P[m][k]=P[lo][k]+P[m^lo][k];}
 int total=0;
 for(int w:{1,2,3,5}){set<vector<U>> rows;int limit=1;for(int i=0;i<w;++i)limit*=10;
 for(int i=0;i<limit;++i){string q=to_string(i);q=string(w-q.size(),'0')+q;
 for(int mode=0;mode<8;++mode){if(mode<5&&!(w==1?mode==0:mode>0&&mode<w))continue;
 map<int,U> g;for(int t=0;t<N;++t)g[ans(q,target[t],mode)]|=1u<<t;
 if(g.size()<2)continue;vector<U> v;for(auto [a,b]:g)v.push_back(b);sort(v.begin(),v.end());rows.insert(move(v));
 }}
 bank[w].assign(rows.begin(),rows.end());total+=rows.size();cout<<"width "<<w<<" shapes "<<rows.size()<<endl;
 }
 best.fill(-1);set<pair<U,U>> profiles;int tightRoots=0;
 for(int w:{1,2,3,5})for(auto const&row:bank[w]){
 U once=0;vector<Outcome const*> cells;array<L,K> val{};
 for(U m:row)if(!(m&(m-1)))once|=m;else cells.push_back(&score(w,m));
 for(int k=0;k<K;++k){val[k]=2*P[once][k];for(auto o:cells)val[k]+=o->best[k];}
 if(val[0]>best[0])profiles.clear(),tightRoots=0;
 if(val[0]>=best[0]){++tightRoots;auto collect=[&](auto self,int i,U one)->void{if(i==(int)cells.size()){profiles.insert({once,one});return;}for(U m:cells[i]->tie)self(self,i+1,one|m);};collect(collect,0,0);}
 for(int k=0;k<K;++k)best[k]=max(best[k],val[k]);
 }
 cout<<"total "<<total<<" cells "<<cache.size()<<" tight roots "<<tightRoots<<" profiles "<<profiles.size()<<endl;
 for(int k=0;k<K;++k){cout<<k<<" "<<best[k]<<" expected "<<expected[k]<<endl;if(best[k]!=expected[k])return 2;}
 ofstream out("root-profiles.txt");for(auto [a,b]:profiles)out<<a<<" "<<b<<"\n";
}
