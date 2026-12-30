#include "bank.hpp"
int main(){init();vector<V>ref(128);for(int i=0;i<129;i++)ref[reply(130,"02080",i)].push_back(i);set<V>goal;for(auto v:ref)if(!v.empty())goal.insert(v);int n=0,N=0,both=0,x38=0,x37=0;map<int,vector<int>>sum;
for(int v=0;v<100000;v++){string q=to_string(v);q=string(5-q.size(),'0')+q;for(int k:{129,130,131,132,137,138,139}){vector<V>g(128);for(int i=0;i<129;i++)g[reply(k,q,i)].push_back(i);set<V>s;for(auto&t:g)if(!t.empty())s.insert(t);int a=s.count(ref[0]),b=s.count(ref[10]),eq=s==goal;N++;x38+=a;x37+=b;both+=a*b;n+=eq;if(!sum.count(k))sum[k]=V(4);sum[k][0]+=a;sum[k][1]+=b;sum[k][2]+=a*b;sum[k][3]+=eq;}}
cout<<N<<" "<<x38<<" "<<x37<<" "<<both<<" "<<n<<endl;for(auto[k,v]:sum){cout<<k;for(auto t:v)cout<<" "<<t;cout<<endl;}}
