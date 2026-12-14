#include <algorithm>
#include <array>
#include <bitset>
#include <cassert>
#include <functional>
#include <iostream>
#include <numeric>
#include <unordered_map>
#include <vector>

using Point=std::array<int,9>;
int sq(const Point& x){int n=0;for(int v:x)n+=v*v;return n;}
int norm(const Point& x){int n=0;for(int v:x)if(v>0)n+=v;return n;}
int code(const Point& x,int m){
  int k=0;
  for(int i=0;i<m;i++)k=9*k+(x[i]+4);
  return k;
}
struct Item{int t;std::vector<signed char> H;};
using Mask=std::bitset<4096>;
void test(int m){
  const int Q=1<<m,M=Q-1;
  int B=1+m*(m-1)*(m*m-m+6)/4;
  Point x{};
  std::vector<Point> vectors;
  auto gen=[&](auto&& self,int i,int p,int n)->void{
    if(i==m){if(p==n)vectors.push_back(x);return;}
    for(int v=n-4;v<=4-p;v++){
      x[i]=v;self(self,i+1,p+std::max(v,0),n+std::max(-v,0));
    }
  };
  gen(gen,0,0,0);
  std::sort(vectors.begin(),vectors.end(),[](const Point& a,const Point& b){
    if(sq(a)!=sq(b))return sq(a)<sq(b);
    return a>b;
  });
  std::vector<Item> live;
  std::unordered_map<int,int> table;
  std::vector<signed char> val(Q),actual(Q);
  auto compatible=[&](const std::vector<signed char>& A,const std::vector<signed char>& C){
    for(int i=0;i<Q;i++)if(A[i]+C[M^i]>4)return false;
    return true;
  };
  for(const Point& v:vectors){
    std::vector<int> kids;
    auto obtain=[&](const Point& z){
      assert(sq(z)<sq(v)||(sq(z)==sq(v)&&z>v));
      assert(norm(z)<=norm(v));
      auto i=table.find(code(z,m));
      if(i==table.end())return false;
      kids.push_back(i->second);return true;
    };
    bool all=true;
    for(int i=0;i<m&&all;i++)for(int j=i+1;j<m&&all;j++){
      if(v[i]<v[j]){
        Point z=v;std::swap(z[i],z[j]);all=obtain(z);
      }
      if(all&&std::abs(v[i]-v[j])>=2){
        Point z=v;
        const int h=v[i]<v[j]?1:-1;z[i]+=h;z[j]-=h;all=obtain(z);
      }
    }
    if(!all)continue;
    actual[0]=0;
    for(int i=1;i<Q;i++){
      int b=__builtin_ctz(unsigned(i));
      actual[i]=actual[i&(i-1)]+v[b];
    }
    val=actual;
    for(int k:kids)for(int i=0;i<Q;i++)val[i]=std::max(val[i],live[k].H[i]);
    if(!compatible(val,val))continue;
    assert(table.emplace(code(v,m),int(live.size())).second);
    live.push_back({norm(v),val});
  }
  assert(live.size()<4096);
  Mask inner;
  std::vector<int> outer;
  int c3=0,c4=0;
  for(int i=0;i<int(live.size());i++){
    if(live[i].t<=2)inner.set(i);
    else{outer.push_back(i);if(live[i].t==3)++c3;else ++c4;}
  }
  assert(inner.count()==unsigned(B));
  std::vector<Mask> E(live.size());
  for(int i:outer)for(int j=0;j<int(live.size());j++)if(compatible(live[i].H,live[j].H))E[i].set(j);
  std::sort(outer.begin(),outer.end(),[&](int i,int j){
    if(E[i].count()!=E[j].count())return E[i].count()<E[j].count();
    return i<j;
  });
  int target=m<=3?B:B-1,first=0,nodes=0;
  auto visit=[&](auto&& self,int take,Mask candidates,int first_position)->void{
    ++nodes;
    if(take+int(candidates.count())<=target)return;
    assert(take+int((candidates&inner).count())<=target);
    for(int q=first_position;q<int(outer.size());q++){
      int j=outer[q];
      if(!candidates[j])continue;
      candidates.reset(j);
      self(self,take+1,candidates&E[j],q+1);
    }
  };
  Mask left;left.set();
  for(int i=0;i<int(outer.size());i++){
    int j=outer[i];left.reset(j);
    Mask p=left&E[j];
    first=std::max(first,1+int(p.count()));
    visit(visit,1,p,i+1);
  }
  using Record=std::array<int,6>;
  const std::array<Record,8> records{{
    {9,1,1,5,2,5},{61,9,6,21,22,19},{309,36,6,56,105,55},
    {1251,80,2,123,82,131},{4251,174,10,236,184,271},
    {12559,382,30,422,412,505},{33111,728,69,708,797,869},
    {79459,1272,139,1125,1411,1405}
  }};
  const Record out{int(vectors.size()),c3,c4,first,nodes,B};
  assert(out==records[m-2]);
  std::cout<<m;for(int p:out)std::cout<<' '<<p;
  std::cout<<std::endl;
}
int main(){for(int m=2;m<=9;m++)test(m);}
