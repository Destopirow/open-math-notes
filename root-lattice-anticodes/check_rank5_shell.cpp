// Exact rank-five anticode upper counts (C++20).
// The separate confinement checker verifies the parameter reduction.
// No enumeration of lattice points is used. A term counts independent
// positive/negative compositions after imposing the 0- and 1-deviation
// subset-sum inequalities; all further inequalities are safely omitted.
#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <vector>
using namespace std;
using ll=long long;
using Vec=vector<int>;
vector<Vec> E,T,PP,TT;
int ei[6][6],ti[64];
int bit(const Vec& s){int z=0;for(int i:s)z|=1<<i;return z;}
void init(){
 for(int i=0;i<6;i++)for(int j=i+1;j<6;j++){
  ei[i][j]=ei[j][i]=E.size();E.push_back({i,j});
  for(int k=j+1;k<6;k++){ti[(1<<i)|(1<<j)|(1<<k)]=T.size();T.push_back({i,j,k});}
 }
}
vector<Vec> labels(const vector<Vec>& L,int k){
 vector<Vec> out; int n=L.size(); Vec a(n), B;
 for(auto& s:L)B.push_back(bit(s));
 auto f=[&](auto&& f,int j)->void{
  if(j<0){out.push_back(a);return;}
  int l=0,h=j==n-1?0:k;
  for(int i=j+1;i<n;i++)if(__builtin_popcount(B[i]&B[j])==k-1){
   l=max(l,a[i]);h=min(h,a[i]+1);
  }
  for(a[j]=l;a[j]<=h;a[j]++)f(f,j-1);
 };
 f(f,n-1);
 return out;
}
vector<Vec> trips(int e){
 set<Vec> ans;
 for(auto& p:TT){
  Vec q(20),q2(20);
  for(int i=0;i<20;i++){
   int b=bit(T[i]),d=p[i]-p[ti[63^b]];
   if(!e)q[i]=d/2;
   else q[i]=d==0?int(b&1):int(d>=1)+int(d==3)-int(d==-3);
  }
  for(int i=0;i<20;i++){
   int b=0;for(int j:T[i])b|=1<<(5-j);
   q2[i]=e-q[ti[b]];
  }
  ans.insert(q);ans.insert(q2);
 }
 return vector<Vec>(ans.begin(),ans.end());
}
ll Cn(int n,int k){
 if(n<k||k<0)return 0;
 ll z=1;for(int j=1;j<=k;j++)z=z*(n-j+1)/j;
 return z;
}
ll bounded(int s,int n,const int* H){
 if(s<0)return 0;
 for(int j=0;j<n;j++)if(H[j]<0)return 0;
 if(n==0)return s==0;
 if(n==1)return s<=H[0];
 if(n==2)return max(0,min({s+1,H[0]+1,H[1]+1,H[0]+H[1]-s+1}));
 int b[5],k=0;for(int i=0;i<n;i++)if(H[i]<s)b[k++]=H[i]+1;
 ll z=0;
 for(int j=0;j<(1<<k);j++){
  int rem=s;for(int i=0;i<k;i++)if((j>>i)&1)rem-=b[i];
  ll x=Cn(rem+n-1,n-1);if(__builtin_popcount((unsigned)j)&1)z-=x;else z+=x;
 }
 return z;
}
struct D{
 int e,a,b,A[6],B[15],G[20],U,W,C,CR,qa;
 int R0;
 void set(int e_,const Vec& F,const Vec& H,int k,int a_,int b_){
  e=e_;a=a_;b=b_; U=k>0; W=*max_element(F.begin(),F.end());qa=*min_element(H.begin(),H.end());
  R0=0; C=CR=0;
  for(int i=0;i<6;i++){
   A[i]=a+(i<k);R0=max({R0,-A[i],A[i]-e});
   int s=0,ss=0;for(int j=0;j<6;j++)if(i!=j){s+=F[ei[i][j]];ss+=W-F[ei[i][j]];}
   C=max(C,s-3*(i<k));CR=max(CR,ss-3*(U-(i<k)));
  }
  for(int i=0;i<15;i++){B[i]=b+F[i];R0=max({R0,-B[i],B[i]-e});}
  for(int i=0;i<20;i++){G[i]=H[i];R0=max({R0,-G[i],G[i]-e});}
 }
 bool aeligible(){
  int x=2*b-e;
  int ai6=max({6*b+6*W+6,6*e+6-6*b,3*e+15,10*b-2*e+2*C});
  int bb=e-b-W,aa=e-a-U;
  int bi6=max({6*bb+6*W+6,6*e+6-6*bb,3*e+15,10*bb-2*e+2*CR});
  return 6*a<ai6&&6*aa<bi6;
 }
};
#include <limits>
#include <cstdint>
struct Sign {int P,N,Z,p,n;};
vector<Sign> signs;
ll table[512][6],trueM[2][250];
void init_shell(){
 for(int P=1;P<64;P++)for(int N=1;N<64;N++)if(!(P&N))
  signs.push_back(Sign{P,N,63^(P|N),__builtin_popcount((unsigned)P),__builtin_popcount((unsigned)N)});
 for(int i=0;i<512;i++)for(int j=0;j<6;j++)table[i][j]=Cn(i,j);
 for(int e=0;e<2;e++)for(int r=0;r<250;r++){
  for(int j=0;j<=5;j++)trueM[e][r]+=Cn(5,j)*Cn(r,j)*Cn(r+e+5-j,5-j);
 }
}
const int G=256, D2=G*G; 
int stamp[36*D2],coef[36*D2],epoch;
struct Term{int p,n,A,B,k;};
vector<Term> terms;
int bounds[64][64];
array<int,64> gamma_vec(D& p){
 array<int,64> h;
 h[0]=h[63]=64;
 for(int i=0;i<6;i++){h[1<<i]=p.A[i];h[63^(1<<i)]=p.e-p.A[i];}
 for(int i=0;i<15;i++){int j=bit(E[i]);h[j]=p.B[i];h[63^j]=p.e-p.B[i];}
 for(int i=0;i<20;i++)h[bit(T[i])]=p.G[i];
 return h;
}
bool canon(D& p){
 auto h=gamma_vec(p);
 for(int branch=0;branch<(p.e?2:1);branch++){
  bool ok=true;
  for(int S=1;S<63;S++){
   int z=p.e?(branch==0?int(bool(S&1)):int(!(S&32))):0;
   if(h[S]!=z){ok=false;break;}
  }
  if(ok)return true;
 }
 return false;
}
int build(D& p){
 auto h=gamma_vec(p);
 int m=*min_element(h.begin()+1,h.begin()+63);
 for(int base=0;base<64;base++)bounds[base][0]=h[base];
 for(int Z=1;Z<64;Z++){
  int q=Z&-Z;
  for(int base=63^Z;;base=(base-1)&(63^Z)){
   bounds[base][Z]=min(bounds[base][Z^q],bounds[base|q][Z^q]);
   if(!base)break;
  }
 }
 epoch++;terms.clear();
 for(auto info:signs){
  int P=info.P,N=info.N,Z=info.Z,np=info.p,nn=info.n, x0=bounds[P][Z];
  if(x0<=m)continue;
  int U[5],V[5],x=0,y=0;
  if(np>1)for(int i=P;i;i&=i-1)U[x++]=bounds[P^(i&-i)][Z];
  if(nn>1)for(int i=N;i;i&=i-1)V[y++]=bounds[P|(i&-i)][Z];
  for(int k=m+1;k<=x0;k++){
   int A=k-1,B=k-1;
   for(int j=0;j<x;j++)A-=max(0,k-U[j]-1);
   for(int j=0;j<y;j++)B-=max(0,k-V[j]-1);
   // No contributing shell term can ever have r+A or r+B negative.
   // With our finite offsets, both A and B lie in [-128,127].
   assert(-128<=A&&A<=127&&-128<=B&&B<=127);
   int key=(np*6+nn)*D2+(A+128)*G+B+128;
   if(stamp[key]!=epoch){stamp[key]=epoch;coef[key]=1;terms.push_back({np-1,nn-1,A,B,key});}
   else coef[key]++;
  }
 }
 return m;
}
ll up(int r,int m){
 assert(0<=r+m&&r+m<250);
 ll z=trueM[0][r+m];
 for(const auto& t:terms){
  if(r+t.A<t.p||r+t.B<t.n)continue;
  assert(r+t.A<512&&r+t.B<512);
  z+=coef[t.k]*table[r+t.A][t.p]*table[r+t.B][t.n];
 }
 return z;
}

int main(){
 init(); init_shell(); PP=labels(E,2); TT=labels(T,3);
 assert(PP.size()==48&&TT.size()==130&&signs.size()==602);
 D p;
 int hits[2]={0,0}, canonicals[2]={0,0}, max_tail=0;
 ll min_small=std::numeric_limits<ll>::max();
 array<ll,6> min_coeff; min_coeff.fill(std::numeric_limits<ll>::max());
 for(int e=0;e<=1;e++){
  const auto Q=trips(e); assert(Q.size()==7);
  for(const auto& h:Q) for(const auto& F:PP)
  for(int k=0;k<=5;k++) for(int b=-14;b<=12;b++) for(int a=-18;a<=18;a++){
   p.set(e,F,h,k,a,b);
   if(!p.aeligible()||abs(2*b-e+p.W)>16+p.W)continue;
   ++hits[e];
   if(canon(p)){++canonicals[e];continue;}
   const int r0=p.R0, m=build(p);
   int tail=r0; for(const auto& t:terms)tail=max({tail,t.p-t.A,t.n-t.B});
   max_tail=max(max_tail,tail); assert(tail+5<250);
   vector<ll> P;
   for(int r=r0;r<=tail+5;r++){
    const ll d=trueM[e][r]-up(r,m);
    if(d<=0){
     cerr<<"nonpositive deficit at "<<e<<" "<<k<<" "<<a<<" "<<b<<" "<<r<<" "<<d<<"\n";
     return 1;
    }
    min_small=min(min_small,d);
    if(r>=tail)P.push_back(d);
   }
   for(int j=0;j<=5;j++){
    min_coeff[j]=min(min_coeff[j],P[0]);
    if(P[0]<0){cerr<<"negative Newton coefficient at "<<e<<" "<<k<<" "<<a<<" "<<b<<" degree "<<j<<"\n";return 1;}
    for(int i=0;i+1<(int)P.size();i++)P[i]=P[i+1]-P[i];
    P.pop_back();
   }
  }
 }
 assert(hits[0]==534100 && hits[1]==477988 && canonicals[0]==1 && canonicals[1]==2);
 cout<<"profiles "<<hits[0]<<" even, "<<hits[1]<<" odd; "<<canonicals[0]+canonicals[1]<<" canonical\n";
 cout<<"largest polynomial start "<<max_tail<<"; smallest checked noncanonical deficit "<<min_small<<"\n";
 cout<<"minimum Newton coefficients"; for(ll a:min_coeff)cout<<" "<<a;cout<<"\n";
}
