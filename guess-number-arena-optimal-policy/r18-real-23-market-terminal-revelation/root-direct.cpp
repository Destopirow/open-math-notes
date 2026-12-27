#include <bits/stdc++.h>
using namespace std;
struct Job {int id,n,floor,cap,expected; vector<string> names;};
struct Half {array<uint8_t,32>a{};};
int main(){
 vector<Job> jobs;
 int id,n,b,u,e;while(cin>>id>>n>>b>>u>>e){Job j{id,n,b,u,e,{}};for(int i=0;i<n;i++){string s;cin>>s;j.names.push_back(s);}jobs.push_back(j);}
 array<uint8_t,256> labels;map<vector<int>,int> sig;
 for(int x=0;x<256;x++){vector<int> a;for(int k=1;k<=8;k++){int c=0;for(int i=0;i+k<=8;i++)c+=((x>>i)&((1<<k)-1))==((1<<k)-1);a.push_back(c);}if(!sig.count(a))sig[a]=sig.size();labels[x]=sig[a];}
 if(sig.size()>32){cerr<<"labels exceed 32";return 1;}
 #pragma omp parallel for schedule(dynamic)
 for(int z=0;z<(int)jobs.size();z++){
 auto j=jobs[z];int n=j.n;array<int,32>w{};bool unit=true;
 uint32_t symbols[100]{};for(int i=0;i<n;i++){w[i]=1;for(int t=2;t<=9-(int)j.names[i].size();t++)w[i]*=t;unit=unit&&w[i]==w[0];for(int p=1;p<(int)j.names[i].size();p++)symbols[10*(j.names[i][p-1]-'0')+j.names[i][p]-'0']|=1u<<i;}
 int best=j.floor, centers=0;long long pairs=0,lefts=0,rights=0;string witness;
 auto make=[&](int c,bool right){vector<Half> out;unordered_set<string> seen;seen.reserve(12000);
 for(int i=0;i<10000;i++){int x=i;array<int,5> d;d[right?0:4]=c;for(int k=0;k<4;k++){d[right?4-k:3-k]=x%10;x/=10;}array<uint32_t,4> E;for(int p=0;p<4;p++)E[p]=symbols[10*d[p]+d[p+1]];Half h;string name(n,'\0');for(int t=0;t<n;t++){uint8_t a=0;for(int p=0;p<4;p++)a|=((E[p]>>t)&1)<<p;h.a[t]=a;name[t]=char(a);}if(seen.insert(name).second)out.push_back(h);}
 return out;};
 // Every complete 9-digit word has exactly one shared center; dedup each side by the entire physical edge-state vector. No Hall or bound-based pruning here.
 for(int c=0;c<10&&best<j.cap;c++){
 auto L=make(c,false),R=make(c,true);centers++;lefts+=L.size();rights+=R.size();
 for(auto &a:L){if(best==j.cap)break;for(auto &b:R){pairs++;int v=0;if(unit){uint32_t seen=0,once=0;for(int i=0;i<n;i++){uint32_t bit=1u<<labels[a.a[i]|(b.a[i]<<4)];once|=bit&~seen;once&=~(bit&seen);seen|=bit;}v=__builtin_popcount(once)*w[0];}else{int mass[32]{},mx[32]{};uint32_t seen=0;for(int i=0;i<n;i++){int q=labels[a.a[i]|(b.a[i]<<4)];mass[q]+=w[i];mx[q]=max(mx[q],w[i]);seen|=1u<<q;}while(seen){int q=__builtin_ctz(seen);seen&=seen-1;v+=max(0,2*mx[q]-mass[q]);}}
 if(v>best)best=v;if(best>=j.cap)break;}}
 }
 #pragma omp critical
 {cout<<j.id<<" "<<j.floor<<" "<<j.cap<<" "<<j.expected<<" "<<best<<" "<<centers<<" "<<lefts<<" "<<rights<<" "<<pairs<<" "<<(best==j.expected?"PASS":"FAIL")<<endl;}
 }
 return 0;
}
