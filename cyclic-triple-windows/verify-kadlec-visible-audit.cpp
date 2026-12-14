#include <algorithm>
#include <array>
#include <cassert>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <set>
#include <vector>
int mod(int x,int m){int r=x%m;return r<0?r+m:r;}
int norm(int x,int y){return std::max({std::abs(x),std::abs(y),std::abs(x-y)});}
int top(int m){int r=0;while(3*(r+1)*(r+1)<=4*m)++r;return r;}
int factor(int m){for(int p=2;p*p<=m;++p)if(m%p==0)return p;return m;}
int visible(int m,int a,int b,int cap){
  int best=cap+1;
  for(int x=-cap;x<=cap;++x){
    if(a==1){
      if(std::gcd(x,m)!=1)continue;
      int y0=mod(b*x,m);
      for(int y:{y0,y0-m})best=std::min(best,norm(x,y));
    }else{
      for(int y=-cap;y<=cap;++y)
        if((b*x-a*y)%m==0&&std::gcd(std::gcd(x,y),m)==1)best=std::min(best,norm(x,y));
    }
  }
  return best;
}
std::array<int,2> orbit(int m,int a,int b,const std::vector<int>& allunits){
  // Enumerate every affine image whose minimum sorted residue is 0.
  std::array<int,2> best{m,m};
  std::array<int,3> w{0,a,b};
  for(int u:allunits)for(int i=0;i<3;++i){
    int j=(i+1)%3,k=(i+2)%3;
    int x=mod(u*(w[j]-w[i]),m),y=mod(u*(w[k]-w[i]),m);
    if(x>y)std::swap(x,y);
    best=std::min(best,std::array<int,2>{x,y});
  }
  return best;
}
int main(){
  const std::array<std::array<int,3>,15> target{{
    {49,8,1},{121,12,1},{169,15,1},{289,19,2},{323,20,1},
    {361,21,2},{437,23,10},{529,25,3},{841,32,1},{899,33,2},
    {961,35,2},{1147,39,1},{1369,42,1},{1517,43,4},{1591,46,1}
  }};
  int verified_cases=0,candidate_count=0;
  for(int m=9;m<=1600;m+=2){
    int p=factor(m),q=m/p,H=top(m);
    if(q<p||factor(q)!=q||H<=q)continue;
    assert(2*p>H);
    std::vector<int> units;
    for(int x=1;x<m;++x)if(std::gcd(x,m)==1)units.push_back(x);
    std::vector<int> span(m);
    int val=q;
    for(int b=2;b<m;++b){
      span[b]=visible(m,1,b,H);
      assert(span[b]<=H);
      val=std::max(val,span[b]);
    }
    std::set<std::array<int,2>> actual,predicted;
    for(int b=2;b<m;++b){
      if(val==q)assert((span[b]==val)==(b%q==0||(b-1)%q==0));
      if(span[b]==val)actual.insert(orbit(m,1,b,units));
    }
    int est=q;
    for(int r=q+1;r<=H;++r)for(int a=1;a<r;++a)if(std::gcd(a,r)==1){
      assert(std::gcd(r,m)==1);
      int y=1;
      while(y<r&&(a*y-m)%r!=0)++y;
      assert(y<r);
      bool closed=(a*(r-y)>=r*r-m&&(r-a)*y>=r*r-m);
      bool no_shorter=true;
      // Unfiltered lattice window, testing both determinant signs
      // and without any congruence-to-two-parameters shortcut.
      for(int u=-r+1;u<r&&no_shorter;++u)for(int v=-r+1;v<r;++v){
        if((u||v)&&norm(u,v)<r&&(a*v-r*u)%m==0){no_shorter=false;break;}
      }
      assert(no_shorter==closed);
      ++candidate_count;
      if(!no_shorter)continue;
      if(r>est){est=r;predicted.clear();}
      if(r==est)predicted.insert(orbit(m,a,r,units));
    }
    if(est==q)for(int b=2;b<m;++b)if(b%q==0||(b-1)%q==0)predicted.insert(orbit(m,1,b,units));
    assert(val==est&&actual==predicted);
    assert((target[verified_cases]==std::array<int,3>{m,val,int(actual.size())}));
    ++verified_cases;
    std::cout<<m<<' '<<val<<' '<<H<<' '<<actual.size()<<'\n';
  }
  assert(verified_cases==15);
  // A generating triple with no unit pair, in the three-prime scope.
  assert(visible(105,3,10,35)==10);
  std::cout<<"direct determinant candidates "<<candidate_count<<'\n';
}
