#include <bits/stdc++.h>
using namespace std;using U=uint32_t;
int fact(int x){int y=1;for(int i=2;i<=x;i++)y*=i;return y;}
struct Word{char op;string q;int c;};
int label(const Word &a,const string &t){
 int n=a.q.size();if(a.op=='Y'){int z=0;for(char d:a.q)z+=t.find(d)!=string::npos;return z;}
 if(a.op=='G'){int x=0,y=0;for(int j=0;j<n&&j<(int)t.size();j++)if(a.q[j]==t[j]){if(j<a.c)x++;else y++;}return x*16+y;}
 if(a.op=='R'){int z=0;for(int k=2;k<=n;k++){int v=0;for(int j=0;j+k<=n;j++)v+=t.find(a.q.substr(j,k))!=string::npos;z=z*10+v;}return z;}
 assert(a.op=='L');int dp[10][10]={};for(int i=1;i<=n;i++)for(int j=1;j<=(int)t.size();j++)dp[i][j]=max({dp[i-1][j],dp[i][j-1],dp[i-1][j-1]+(a.q[i-1]==t[j-1])});return dp[n][t.size()];
}
struct Bank{
 vector<string>C; vector<int>w; vector<vector<U>> f,b; vector<int> w0,w1,h0,h1;unordered_map<U,int> cache;
 pair<int,int> stat(U x){return {w0[x&65535]+w1[x>>16],max(h0[x&65535],h1[x>>16])};}
 int settle(U x,int b){auto [s,h]=stat(x);return max(0,(b+1)*h-s);}
 vector<U> get(Word q,int m){
 assert(q.q.size()==1||q.q.size()==2||q.q.size()==m);assert((q.op=='G' && (q.q.size()==1?q.c==0:(q.c>0&&q.c<(int)q.q.size())))||(q.op!='G'&&q.c==0));
 map<int,U> p;for(int i=0;i<(int)C.size();i++)p[label(q,C[i])]|=U(1)<<i;vector<U>v;for(auto [k,x]:p)v.push_back(x);return v;
 }
 void init(){
  int n=C.size();for(auto&t:C)w.push_back(fact(9-t.size()));
  auto build=[&](int a,int s,vector<int>&W,vector<int>&H){W.resize(1<<s);H.resize(1<<s);for(int x=1;x<(1<<s);x++){int y=x&(x-1),i=__builtin_ctz(x)+a;W[x]=W[y]+w[i];H[x]=max(H[y],w[i]);}};
  build(0,min(n,16),w0,h0);build(16,max(n-16,0),w1,h1);
 }
 int score(U x){
 auto it=cache.find(x);if(it!=cache.end())return it->second;
 int h=stat(x).second,z=settle(x,2);for(auto &P:b){if(z>=2*h)break;int v=0;for(U u:P)if(u&x)v+=settle(u&x,1);z=max(z,v);}return cache[x]=min(z,2*h);
 }
};
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);int cases;cin>>cases;long long cnt=0,queries=0,pcases=0,words=0,checks[7]={};
 for(int jj=0;jj<cases;jj++){int j,n,m,nf,nb,nr,hash,dict;cin>>j>>n>>m>>nf>>nb>>nr>>hash>>dict;Bank b;for(int i=0;i<n;i++){string t;cin>>t;b.C.push_back(t);}b.init();int P[4];for(auto &x:P)cin>>x;for(int i=0;i<nf+nb;i++){Word w;cin>>w.op>>w.q>>w.c;auto z=b.get(w,m);(i<nf?b.f:b.b).push_back(z);}words+=nb;
 U all=n==32?~U(0):(U(1)<<n)-1;bool uniform=all_of(b.w.begin(),b.w.end(),[&](int x){return x==b.w[0];});
 vector<pair<U,int>> bad; if(hash){function<void(U,int,int)> dfs=[&](U x,int from,int k){if(k>=2){int s=b.score(x);if(s<2*b.stat(x).second)bad.push_back({x,s});}if(k==4)return;for(int i=from;i<n;i++)dfs(x|(U(1)<<i),i+1,k+1);};dfs(0,0,0);assert((int)bad.size()==dict);}
 for(int r=0;r<nr;r++){U A;int i,old,alt,mul,cap[4],d[4],v[5];cin>>A>>i>>old>>alt>>mul;for(int &x:cap)cin>>x;for(int &x:d)cin>>x;for(int &x:v)cin>>x;
  assert(i>=0&&i<nf&&find(b.f[i].begin(),b.f[i].end(),A)!=b.f[i].end());U D=all^A;int k=__builtin_popcount(D);vector<int> an,out,wg;for(int a=0;a<n;a++)if(A&(U(1)<<a)){an.push_back(a);wg.push_back(b.w[a]);}else out.push_back(a);
  sort(wg.rbegin(),wg.rend());int mass=b.stat(D).first,top=accumulate(wg.begin(),wg.begin()+min(k,(int)wg.size()),0);int pair=INT_MAX;if(uniform){pair=0;for(U u:b.f[i])pair+=__builtin_popcount(u&D)/2*b.w[0];}
  int d1=min({mass,top,pair});assert(d[0]==mass&&d[1]==d1);cnt++;checks[0]++;checks[1]+=d1<mass;
  if(d[2]>=0){
    checks[2]++;int profit[32][5]={};for(auto [mask,val]:bad){U x=mask&A;if(__builtin_popcount(x)!=1)continue;int a=__builtin_ctz(x),cost=__builtin_popcount(mask)-1;profit[a][cost]=max(profit[a][cost],2*b.w[a]-val);}
    vector<int>dp(k+1,-10000000);dp[0]=0;
    for(int a:an){vector<int>q=dp;profit[a][4]=b.w[a];for(int j=0;j<=k;j++)if(dp[j]>=0)for(int c=1;c<=4&&j+c<=k;c++)q[j+c]=max(q[j+c],dp[j]+profit[a][c]);dp=q;}
    int d2=min(d1,*max_element(dp.begin(),dp.end())),d3=d2;assert(d[2]==d2);checks[3]+=d2<d1;
    if(k<=8&&d2>0){
      int N=1<<k;vector<U> map(N);for(int s=1;s<N;s++)map[s]=map[s&(s-1)]|(U(1)<<out[__builtin_ctz(s)]);
      vector<int>dp(N,-10000000);dp[0]=0;
      for(int a:an){vector<int>q=dp, val(N);for(int s=1;s<N;s++)val[s]=max(0,2*b.w[a]-b.score(map[s]|(U(1)<<a)));for(int s=0;s<N;s++)if(dp[s]>=0)for(int t=(N-1)^s;t;t=(t-1)&((N-1)^s))if(val[t]>0)q[s|t]=max(q[s|t],dp[s]+val[t]);dp=q;}
      d3=min(d2,*max_element(dp.begin(),dp.end()));checks[4]++;
    }
    assert(d[3]==d3);checks[5]+=d3<d2;
  }else assert(d[3]<0);
  int cur=old;assert(v[0]==old);for(int z=0;z<4;z++){if(d[z]>=0){int hi=alt;for(int a=0;a<4;a++)hi=max(hi,min(cap[a],mul*((P[a]+d[z])/(2*mul))));cur=min(cur,hi);}assert(v[z+1]==cur);}checks[6]+=v[4]<v[1];
 }
 queries+=b.cache.size();pcases++;
 }
 cout<<"PASS "<<pcases<<" slots "<<cnt<<" words "<<words<<" queried "<<queries<<" checks";for(auto x:checks)cout<<' '<<x;cout<<'\n';
}
