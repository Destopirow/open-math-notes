#include <bits/stdc++.h>
using namespace std;constexpr int N=18;
using R=array<uint8_t,N>;
struct H{size_t operator()(R const&r)const{size_t h=1469598103934665603ULL;for(auto x:r){h^=x;h*=1099511628211ULL;}return h;}};
using P=array<int,4>;
map<P,long long> prof[10];vector<pair<P,long long>> profiles[10];
string C[N],prefix="806",alphabet="123457";
int dp[10][N][7], val[10][N];
unordered_set<R,H> raw,canonical;long long states=0,physical=0;
void collect(int pos,int k,array<int,4> row,P p){
 if(pos==9){prof[k][p]++;return;}
 collect(pos+1,k+1,row,p); // one of six concrete suffix digits
 collect(pos+1,k,row,p); // absent digit 9
 for(char c:prefix){
  array<int,4> z{};for(int j=1;j<=3;j++)z[j]=max({z[j-1],row[j],row[j-1]+(c==prefix[j-1])});
  P q=p;if(z[3]>row[3]){q[0]=z[3];q[z[3]]=k;}
  collect(pos+1,k,z,q);
 }
}
R norm(R r){int a[16];fill(a,a+16,-1);int j=0;for(auto &x:r){if(a[x]<0)a[x]=j++;x=a[x];}return r;}
void visit(int k){
 for(auto const&[p,m]:profiles[k]){
  R r{};for(int i=0;i<N;i++){int v=val[k][i];for(int l=1;l<=p[0];l++)v=max(v,l+val[k-p[l]][i]);r[i]=v;}
  states++;physical+=m;
  if(raw.insert(r).second)canonical.insert(norm(r));
 }
 if(k==9)return;
 for(char c:alphabet){
  for(int i=0;i<N;i++){
   dp[k+1][i][6]=0;for(int j=5;j>=0;j--)dp[k+1][i][j]=max({dp[k+1][i][j+1],dp[k][i][j],dp[k][i][j+1]+(c==C[i][j])});
   val[k+1][i]=dp[k+1][i][0];
  }
  visit(k+1);
 }
}
int main(int argc,char**argv){
 int wt;for(int i=0;i<N;i++){string t;assert(cin>>t>>wt&&t.substr(0,3)==prefix&&wt==1);C[i]=t.substr(3);auto x=C[i];sort(x.begin(),x.end());assert(x==alphabet);}
 collect(0,0,{},{});
 long long pw=1;
 for(int k=0;k<=9;k++){long long c=0;for(auto [p,m]:prof[k]){profiles[k].emplace_back(p,m);c+=m*pw;}cout<<"suffix "<<k<<" cut profiles "<<prof[k].size()<<" physical "<<c<<endl;pw*=6;}
 visit(0);
 cout<<"scalar earliest-cut profiles "<<states<<" physical "<<physical<<" raw "<<raw.size()<<" partitions "<<canonical.size()<<endl;
 assert(states==45803800&&physical==1000000000&&raw.size()==180343&&canonical.size()==94452);
 ifstream f(argv[1],ios::binary);assert(f);int w,m,q;R r;int n=0;
 while(f.read((char*)&w,4)){assert(f.read((char*)&m,4)&&f.read((char*)&q,4)&&f.read((char*)r.data(),N));assert(w==9&&m==1&&canonical.erase(r)==1);n++;}
 assert(n==94452&&canonical.empty());cout<<"All width-nine LCS partitions agree with independent scalar census."<<endl;
}
