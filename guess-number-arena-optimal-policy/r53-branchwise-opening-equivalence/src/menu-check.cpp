// Independent from NumPy/root quotient. Counts actual names by weight and brute subset sums.
#include <array>
#include <algorithm>
#include <iostream>
#include <map>
#include <vector>
#include <set>
#include <string>
#include <functional>
using namespace std;
int main(){
 long long fac[]={1,1,2,6,24,120,720,5040,40320,362880};vector<int>u,l;
 for(int s=0;s<1024;++s){int k=__builtin_popcount(s);if(k<=9&&!(s&(1<<k))){u.push_back(s);l.push_back(k);}}
 for(int w=1;w<=9;w++){
 set<string>partitions;map<vector<array<int,9>>,int>menus;array<int,10>m{};int census=0;long long spelling=0;
 function<void(int,int)>go=[&](int p,int r){
  if(p<9){for(int j=0;j<=r;j++){m[p]=j;go(p+1,r-j);}return;}m[p]=r;census++;
  long long denom=1;for(int v:m)denom*=fac[v];spelling+=fac[w]/denom;
  int rank[10];fill(rank,rank+10,-1);vector<array<int,9>>hist;string labs;
  for(size_t i=0;i<u.size();++i){int s=u[i],v=0;for(int j=0;j<10;j++)if(s&(1<<j))v+=m[j];
    if(rank[v]<0){rank[v]=hist.size();hist.push_back({});}labs.push_back(rank[v]);
    hist[rank[v]][min(l[i],8)]+=fac[l[i]];}
  if(!partitions.insert(labs).second)return;sort(hist.begin(),hist.end());menus[hist]++;
 };go(0,w);
 int pairs=0,mx=0;for(auto&k:menus){int n=k.second;mx=max(mx,n);pairs+=n*(n-1)/2;}
 cout<<w<<" "<<spelling<<" "<<census<<" "<<partitions.size()<<" "<<menus.size()<<" "<<pairs<<" "<<mx<<"\n";}
}
