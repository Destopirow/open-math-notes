#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <tuple>
#include <vector>

using Value=long long;
struct Sig{
  int t,a,b;
  std::array<Value,5> w{};
  auto key()const{return std::tuple(-t,__builtin_popcount(a)+__builtin_popcount(b),a,b);}
};
bool compat(int t,int u,int a,int b,int c,int d){
  if(t+u<=4)return true;
  for(int l=1;l<=4;l++){
    unsigned M=(1u<<l)-1;
    if(__builtin_popcount(a&M)+__builtin_popcount(c&M)-l>=t+u-4)return true;
    if(__builtin_popcount(b&M)+__builtin_popcount(d&M)-l>=t+u-4)return true;
  }
  return false;
}
int choose(int n,int k){
  int r=1;
  for(int q=0;q<k;q++)r=r*(n-q)/(q+1);
  return r;
}
int B(int m){return 1+m*(m-1)*(m*m-m+6)/4;}
int main(){
  std::vector<Sig> V;
  for(int t=0;t<=4;t++)for(int a=0;a<16;a++)for(int b=0;b<16;b++)
    if(__builtin_popcount(a)<=t&&__builtin_popcount(b)<=t&&compat(t,t,a,b,a,b))
      V.push_back({t,a,b,{}});
  std::array<int,5> count{};
  std::array<int,1280> idx;idx.fill(-1);
  for(int k=0;k<int(V.size());k++){
    const auto& u=V[k];
    idx[256*u.t+16*u.a+u.b]=k;++count[u.t];
    if(!u.t)V[k].w.fill(1);
  }
  assert((count==std::array<int,5>{1,25,121,125,31}));
  for(int m=10;m<=14;m++){
    // Literal disjoint signed supports throughout all m positions.
    // Position supports are not grouped by their number of middle sites.
    std::vector<unsigned> masks;
    for(unsigned a=1;a<(1u<<m);a++)if(__builtin_popcount(a)<=4)masks.push_back(a);
    for(unsigned p:masks)for(unsigned n:masks)if((p&n)==0){
      int a=p&15,b=0;
      for(int r=0;r<4;r++)if((n>>(m-1-r))&1)b|=1<<r;
      int s=__builtin_popcount(p),j=__builtin_popcount(n);
      for(int t=std::max(s,j);t<=4;t++){
        int k=idx[256*t+16*a+b];
        if(k>=0)V[k].w[m-10]+=choose(t-1,s-1)*choose(t-1,j-1);
      }
    }
    int inner=0;
    for(auto& u:V)if(u.t<=2)inner+=u.w[m-10];
    assert(inner==B(m));
  }
  std::array<std::array<Value,5>,2> lows;
  for(auto& r:lows)r.fill(1000000000);
  for(const auto& x:V)if(x.t>2){
    std::array<Value,5> delta;
    for(int m=10;m<=14;m++)delta[m-10]=B(m);
    for(const auto& y:V)if((y.t<3||y.key()>=x.key())&&compat(x.t,y.t,x.a,x.b,y.a,y.b))
      for(int i=0;i<5;i++)delta[i]-=y.w[i];
    for(int j=0;j<5;j++){
      lows[x.t-3][j]=std::min(lows[x.t-3][j],delta[0]);
      for(int i=0;i<4-j;i++)delta[i]=delta[i+1]-delta[i];
    }
  }
  assert((lows==std::array<std::array<Value,5>,2>{{{23,157,91,20,2},{1051,626,250,53,5}}}));
  for(const auto& r:lows){for(auto v:r)std::cout<<' '<<v;std::cout<<'\n';}
}
