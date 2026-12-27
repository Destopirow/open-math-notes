#include <bits/stdc++.h>
using namespace std;
using A=array<uint8_t,18>;
struct Hash{size_t operator()(A const&a)const{uint64_t x=0;for(auto v:a)x=x*11995408973635179863ull+v;return x;}};
struct Job{int id,n,y,g;vector<string>C;};
int main(){vector<Job>jobs;int id,n,y,g;while(cin>>id>>n>>y>>g){Job j{id,n,y,g,{}};for(int i=0;i<n;i++){string s;cin>>s;j.C.push_back(s);}jobs.push_back(j);}
#pragma omp parallel for schedule(dynamic)
for(int at=0;at<(int)jobs.size();at++){auto j=jobs[at];int n=j.n;vector<int>w(n);int W=0;for(int i=0;i<n;i++){w[i]=1;for(int k=2;k<=9-(int)j.C[i].size();k++)w[i]*=k;W+=w[i];}
auto val=[&](A a){int sum[256]{},mx[256]{},ix[18],cnt=0;for(int i=0;i<n;i++){int t=a[i];if(!sum[t])ix[cnt++]=t;sum[t]+=w[i];mx[t]=max(mx[t],w[i]);}int v=0;for(int i=0;i<cnt;i++){int t=ix[i];v+=max(0,2*mx[t]-sum[t]);}return v;};
int Y=0,G=0;long long Yct=0,Gct=0;A yc[10]{};for(int d=0;d<10;d++)for(int i=0;i<n;i++)yc[d][i]=j.C[i].find('0'+d)!=string::npos;
auto yw=[&](auto&&self,A a,int k,int d)->void{if(k==9){Y=max(Y,val(a));Yct++;return;}for(int c=d;c<10;c++){A b=a;for(int i=0;i<n;i++)b[i]+=yc[c][i];self(self,b,k+1,c);}};
if(j.y<W)yw(yw,A{},0,0);else Y=W;
auto gh=[&](int a,int b){unordered_set<A,Hash>S;S.insert(A{});for(int k=a;k<b;k++){vector<A>cols;for(int d=0;d<10;d++){A u{};for(int i=0;i<n;i++)u[i]=k<(int)j.C[i].size()&&j.C[i][k]=='0'+d;cols.push_back(u);}unordered_set<A,Hash>Z;for(auto u:S)for(auto v:cols){A w{};for(int i=0;i<n;i++)w[i]=u[i]+v[i];Z.insert(w);}S=move(Z);}return vector<A>(S.begin(),S.end());};
if(j.g<W){for(int c=1;c<9;c++){auto L=gh(0,c),R=gh(c,9);for(auto l:L)for(auto r:R){A a{};for(int i=0;i<n;i++)a[i]=l[i]+16*r[i];G=max(G,val(a));Gct++;}}}else G=W;
#pragma omp critical
cout<<j.id<<" "<<j.y<<" "<<Y<<" "<<j.g<<" "<<G<<" "<<Yct<<" "<<Gct<<" "<<(Y<=j.y&&G<=j.g?"PASS":"FAIL")<<endl;
}}
