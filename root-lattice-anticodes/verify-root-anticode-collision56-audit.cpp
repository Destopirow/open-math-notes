#include <algorithm>
#include <array>
#include <bitset>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <unordered_map>
#include <vector>

using LL=long long;
using Weight=std::array<LL,7>;
using Mask=std::bitset<6000>;
using Point=std::array<int,6>;
using Sig=std::array<int,3>;
struct Vertex{Sig s;Weight w;std::vector<unsigned char> H;};
LL C(int n,int k){
  if(k>n||k<0)return 0;
  LL v=1;
  for(int j=0;j<k;j++)v=v*(n-j)/(j+1);
  return v;
}
int pop(unsigned x){return __builtin_popcount(x);}
LL bound(int D,int m){
  LL p=0;
  for(int j=0;j<=std::min(m-1,D/2);j++)p+=C(m-1,j)*C(D/2,j)*C(m-1-j+(D+1)/2,(D+1)/2);
  return p;
}
Weight newton(Weight x,int d){
  Weight y{};
  for(int k=0;k<=d;k++){
    y[k]=x[0];
    for(int j=0;j<d-k;j++)x[j]=x[j+1]-x[j];
  }
  return y;
}
int score[64][64];
bool compatibility(int D,const Sig& x,const Sig& y){
  return std::max(score[x[1]][y[1]],score[x[2]][y[2]])>=x[0]+y[0]-D;
}
int token(int t,int a,int b){return (t*64+a)*64+b;}
Weight eval_large(int D,int base,int t,int a,int b){
  Weight r{};
  for(int i=0;i<=D;i++){
    int middle=base+i-2*D;
    if(t==0){r[i]=1;continue;}
    // Fill plus sites in the right end and minus sites in the left end,
    // then explicitly assign the middle sites to both signed supports.
    for(int u=0;u<=std::min(D-b,t-a);u++)
      for(int v=0;v<=std::min(D-a,t-b);v++)
        for(int p=0;p<=std::min(middle,t-a-u);p++)
          for(int q=0;q<=std::min(middle-p,t-b-v);q++)
            if(a+u+p&&b+v+q)
              r[i]+=C(D-b,u)*C(D-a,v)*C(middle,p)*C(middle-p,q)*C(t-1,a+u+p-1)*C(t-1,b+v+q-1);
  }
  return newton(r,D);
}
std::vector<Vertex> signatures(int D,int m,bool infinite){
  std::vector<Vertex> V;
  std::array<LL,32768> count{};
  count[0]=1;
  if(!infinite){
    // Enumerate exact disjoint signed supports even at overlapping ends.
    for(unsigned p=1;p<(1u<<m);p++)if(pop(p)<=D){
      unsigned left=((1u<<m)-1)^p;
      for(unsigned n=left;n;n=(n-1)&left)if(pop(n)<=D){
        int a=p&((1u<<D)-1),b=0;
        for(int j=0;j<D;j++)if((n>>(m-1-j))&1)b|=1<<j;
        for(int t=std::max(pop(p),pop(n));t<=D;t++)
          count[token(t,a,b)]+=C(t-1,pop(p)-1)*C(t-1,pop(n)-1);
      }
    }
  }
  std::map<Sig,Weight> cache;
  for(int t=0;t<=D;t++)for(int a=0;a<(1<<D);a++)for(int b=0;b<(1<<D);b++)
    if(pop(a)<=t&&pop(b)<=t&&compatibility(D,{t,a,b},{t,a,b})){
      if(!infinite&&count[token(t,a,b)]==0)continue;
      Weight w{};
      if(infinite){
        Sig key{t,pop(a),pop(b)};
        auto it=cache.find(key);
        if(it==cache.end())it=cache.emplace(key,eval_large(D,m,t,key[1],key[2])).first;
        w=it->second;
      }else w[0]=count[token(t,a,b)];
      V.push_back({{t,a,b},w,{}});
    }
  return V;
}
int key(const Point& x,int m,int D){
  int v=0;
  for(int i=0;i<m;i++)v=v*(2*D+1)+x[i]+D;
  return v;
}
int norm(const Point& x){int r=0;for(int a:x)r+=std::max(a,0);return r;}
int square(const Point& x){int r=0;for(int a:x)r+=a*a;return r;}
bool cuts(int D,const std::vector<unsigned char>& x,const std::vector<unsigned char>& y){
  int all=int(x.size())-1;
  for(int i=0;i<=all;i++)if(x[i]+y[i^all]>D)return false;
  return true;
}
std::vector<Vertex> tiny(int D,int m){
  std::vector<Point> all;
  Point x{};
  auto gen=[&](auto&& self,int j,int p,int n)->void{
    if(j==m){if(p==n)all.push_back(x);return;}
    for(int a=n-D;a<=D-p;a++){x[j]=a;self(self,j+1,p+std::max(a,0),n+std::max(-a,0));}
  };
  gen(gen,0,0,0);
  std::sort(all.begin(),all.end(),[](const Point& a,const Point& b){
    return square(a)!=square(b)?square(a)<square(b):a>b;
  });
  std::unordered_map<int,int> keys;
  std::vector<Vertex> V;
  for(const Point& a:all){
    std::vector<unsigned char> H(1<<m);
    std::vector<int> sums(1<<m);
    for(int i=1;i<(1<<m);i++){
      sums[i]=sums[i&(i-1)]+a[__builtin_ctz(unsigned(i))];
      H[i]=std::max(0,sums[i]); // 0 is contained in every closure.
    }
    bool live=true;
    auto child=[&](const Point& b){
      assert(square(b)<square(a)||(square(b)==square(a)&&b>a));
      auto it=keys.find(key(b,m,D));
      if(it==keys.end()){live=false;return;}
      for(int i=0;i<(1<<m);i++)H[i]=std::max(H[i],V[it->second].H[i]);
    };
    for(int i=0;i<m&&live;i++)for(int j=i+1;j<m&&live;j++){
      int d=a[i]-a[j];Point b=a;
      if(d<0){std::swap(b[i],b[j]);child(b);}
      b=a;
      if(d>=3){b[i]=a[j]+1;b[j]=a[i]-1;child(b);}
      b=a;
      if(std::abs(d)>=2){b[i]+=d<0?1:-1;b[j]+=d<0?-1:1;child(b);}
    }
    if(!live||!cuts(D,H,H))continue;
    assert(keys.emplace(key(a,m,D),V.size()).second);
    V.push_back({{norm(a),a[0]>0,a[m-1]<0},{1},std::move(H)});
  }
  return V;
}
void peel(int D,int m,bool inf,const std::vector<int>& expected){
  auto V=m<=D?tiny(D,m):signatures(D,m,inf);
  int n=V.size();assert(n<6000);
  int degree=inf?D:0;
  Weight B{};
  for(int j=0;j<=degree;j++)B[j]=bound(D,m+j);
  B=newton(B,degree);
  std::vector<Mask> adj(n);
  std::vector<Weight> W(n);
  Mask alive,canonical[2];
  for(int i=0;i<n;i++){
    alive.set(i);
    assert(V[i].w[0]>0);
    for(int s=0;s<2;s++)if(V[i].s[0]<=D/2||(D%2&&V[i].s[0]==D/2+1&&(V[i].s[s+1]&1)))
      canonical[s].set(i);
    for(int j=0;j<=i;j++){
      bool same=m<=D?cuts(D,V[i].H,V[j].H):compatibility(D,V[i].s,V[j].s);
      if(!same)continue;
      adj[i].set(j);adj[j].set(i);
      for(int k=0;k<=degree;k++)W[i][k]+=V[j].w[k];
      if(i!=j)for(int k=0;k<=degree;k++)W[j][k]+=V[i].w[k];
    }
    assert(adj[i][i]);
  }
  for(const auto& A:canonical){
    Weight w{};
    for(int i=0;i<n;i++)if(A[i])for(int j=0;j<=degree;j++)w[j]+=V[i].w[j];
    assert(w==B);
  }
  int tied=0,clique=0;
  bool eq[2]{false,false};
  std::vector<int> rounds;
  while(alive.any()){
    std::vector<int> rem;
    for(int i=0;i<n;i++)if(alive[i]){
      bool flag=true;
      for(int k=0;k<=degree;k++)flag &= W[i][k]<=B[k];
      if(!flag)continue;
      rem.push_back(i);
      if(W[i][0]==B[0]){
        ++tied;
        Mask N=alive&adj[i];
        bool cl=true;
        for(int j=0;j<n&&cl;j++)if(N[j])cl=(N&adj[j])==N;
        if(cl){
          ++clique;assert(N==canonical[0]||N==canonical[1]);
          for(int s=0;s<2;s++)if(N==canonical[s])eq[s]=true;
        }
      }
    }
    assert(!rem.empty());
    rounds.push_back(rem.size());
    for(int i:rem)alive.reset(i);
    for(int i:rem)for(int j=0;j<n;j++)if(alive[j]&&adj[i][j])
      for(int k=0;k<=degree;k++)W[j][k]-=V[i].w[k];
  }
  assert(rounds==expected&&eq[0]&&eq[1]);
  std::cout<<D<<" m="<<m<<(inf?"+":"")<<" V="<<n<<" rounds";
  for(int k:rounds)std::cout<<' '<<k;
  std::cout<<" tied="<<tied<<" clique="<<clique<<std::endl;
}
int main(){
  for(int a=0;a<64;a++)for(int b=0;b<64;b++)
    for(int l=1;l<=6;l++)score[a][b]=std::max(score[a][b],pop(a&((1<<l)-1))+pop(b&((1<<l)-1))-l);
  const std::vector<std::vector<int>> r5={{6},{8,4,24},{16,6,6,18,80},{78,14,26,36,252},{66,28,44,294},{118,54,106,318},{186,102,502},{260,172,566},{446,221,599},{468,240,560}};
  const std::vector<std::vector<int>> r6={{7},{9,4,36},{27,8,9,6,146},{151,64,30,28,455},{450,225,172,1253},{236,114,118,982},{384,217,1387},{595,353,1633},{931,528,1886},{1356,781,2049},{2048,988,2244},{2054,1074,2154}};
  for(int D:{5,6})for(int m=2;m<=2*D+1;m++)peel(D,m,m==2*D+1,(D==5?r5:r6)[m-2]);
}
