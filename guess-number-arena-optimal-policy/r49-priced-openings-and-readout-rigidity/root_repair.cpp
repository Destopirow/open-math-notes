#include <iostream>
#include <vector>
#include <algorithm>
#include <limits>
using namespace std;
int main(){int n,k;cin>>n;vector<int> w(n);for(int &v:w)cin>>v;cin>>k;int full=(1<<n)-1;vector<int> mw(full+1);for(int m=1;m<=full;m++)for(int i=0;i<n;i++)if(m>>i&1)mw[m]+=w[i];vector<vector<int>> all(k,vector<int>(full+1));for(int r=0;r<k;r++){int e;cin>>e;vector<int> edge;while(e--){int i,j;cin>>i>>j;edge.push_back((1<<i)|(1<<j));}
vector<char> ok(full+1,1);vector<int> chrom(full+1,100),prefix(full+1,1e9);vector<long long> ways(full+1);chrom[0]=0;ways[0]=1;prefix[0]=0;
for(int s=1;s<=full;s++){for(int p:edge)if((p&s)==p){ok[s]=0;break;}if(ok[s]){chrom[s]=1;prefix[s]=0;ways[s]=1;continue;}int lo=s&-s;for(int t=(s-1)&s;t;t=(t-1)&s){if(!(t&lo))continue;int u=s^t;prefix[s]=min(prefix[s],mw[s]+prefix[t]+prefix[u]);if(ok[t]){int v=1+chrom[u];if(v<chrom[s]){chrom[s]=v;ways[s]=ways[u];}else if(v==chrom[s])ways[s]+=ways[u];}}}
int num=0;for(int m=1;m<full;m+=2){all[r][m]=mw[full]+prefix[m]+prefix[full^m];num+=all[r][m]==prefix[full];}cout<<"G "<<chrom[full]<<' '<<ways[full]<<' '<<prefix[full]<<' '<<num<<'\n';}
for(int m=1;m<full;m+=2){cout<<"C "<<m;for(int r=0;r<k;r++)cout<<' '<<all[r][m];cout<<'\n';}}
