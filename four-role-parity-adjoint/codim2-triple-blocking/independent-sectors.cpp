#include <bits/stdc++.h>
using namespace std;
using U=__uint128_t;
int pc(U u){return __builtin_popcountll((uint64_t)u)+__builtin_popcountll((uint64_t)(u>>64));}
int sg(int a,int b){return __builtin_parity((unsigned)(a&b))?-1:1;}
int mod3(int a){return (a%3+3)%3;}
int main(int argc,char**argv){
 U ord[128]={};for(int a=1;a<128;a++)for(int k=0;k<128;k++)if(sg(a,k)==1)ord[a]|=U(1)<<k;
 map<array<int,4>,long long> H;
 set<array<int,4>> filter;bool second=argc>1;if(second){ifstream f("filter.txt");array<int,4> x;while(f>>x[0]>>x[1]>>x[2]>>x[3])filter.insert(x);}
 ifstream in("independent-marks.txt");int n;in>>n;long long tests=0,ret=0;
 for(int i=0;i<n;i++){int V[13];for(int &x:V)in>>x;
  for(int q=0;q<=6;q++){int m;in>>m;while(m--){int mask;in>>mask;int sign[13];for(int j=0;j<13;j++)sign[j]=mask>>j&1?1:-1;
   // Direct full character sums, and direct unordered physical pair incidence.
   U support=0;for(int k=0;k<128;k++){int z=0;for(int j=0;j<13;j++)z+=sign[j]*sg(k,V[j]);if(mod3(z))support|=U(1)<<k;}
   int w[128]={};for(int j=0;j<13;j++)for(int k=j+1;k<13;k++)w[V[j]^V[k]]+=sign[j]==sign[k]?1:2;
   for(int a=1;a<128;a++){int ep=pc(support&ord[a]),em=pc(support&~ord[a]);array<int,4> x{q,ep,em,w[a]};tests++;
    if(!second)H[x]++;else if(filter.count(x)){cout<<i<<' '<<q<<' '<<mask<<' '<<a<<' '<<ep<<' '<<em<<' '<<w[a]<<'\n';ret++;}
   }
  }}
 }
 if(!second)for(auto [x,c]:H){for(int i:x)cout<<i<<' ';cout<<c<<'\n';}
 cerr<<"tests "<<tests<<" retained "<<ret<<" hist "<<H.size()<<'\n';
}
