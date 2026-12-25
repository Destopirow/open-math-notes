#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using LL=long long;
int p(int a){return __builtin_parity((unsigned)a);}
int cnt(U a){return __builtin_popcountll(a);}
bool addbasis(array<int,9>& B,int x){for(int i=8;i>=0;i--)if(x>>i&1){if(B[i])x^=B[i];else{B[i]=x;return true;}}return false;}
int coset(int k,int a,int b){return p(k&a)+2*p(k&b);}
struct Plane{vector<int> freq,T;array<U,256> neg{};}; // quotient physical representatives determined from cosets of span(a,b)
map<pair<int,int>,Plane> cache;
Plane& plane(int a,int b){
 auto key=make_pair(a,b);auto iter=cache.find(key);if(iter!=cache.end())return iter->second;
 assert(a&&b&&a!=b&&a<256&&b<256);Plane q;
 for(int k=0;k<256;k++)if(!coset(k,a,b))q.freq.push_back(k);
 for(int x=0;x<256;x++)if(x==min({x,x^a,x^b,x^a^b}))q.T.push_back(x);
 assert(q.freq.size()==64&&q.T.size()==64);
 for(int k=0;k<256;k++)for(int i=0;i<64;i++)if(p(k&q.T[i]))q.neg[k]|=U(1)<<i;
 return cache.emplace(key,move(q)).first->second;
}
struct Trit{U one=0,two=0;void plus(U pos,U neg){U zero=~(one|two);U a=(zero&pos)|(two&neg),b=(zero&neg)|(one&pos);one=a;two=b;}};
struct Stat{LL charts=0,phases=0,small=0,fit=0;map<int,LL> mn;};
Stat ST[3];int mincheck(const array<int,256>& F,const array<int,256>& W,int id,int root,int type){
 int a=id&255,b=id>>8&255,c=id>>16;assert(c<4);
 auto& Q=plane(a,b);vector<int>Z,free;array<int,9>B{};int offset=-1;
 // Actual frequency labels, descending order by a different row convention; quotient shifts never fabricated.
 for(int k=255;k>=0;k--)if(coset(k,a,b)==c && (F[k]%3==0||k==root)){if(offset<0)offset=k;Z.push_back(k);}
 assert(offset>=0);
 // Move the whole support by one actual offset. Character modulation leaves occupancy invariant.
 for(int k:Z)if(!addbasis(B,256|(k^offset)))free.push_back(k^offset);
 Trit t;for(int k:Z){U m=Q.neg[k^offset];t.plus(~m,m);}
 int mn=64;LL np=1LL<<free.size();assert(free.size()<30);
 auto& s=ST[type];s.charts++;s.phases+=np;
 for(LL j=0;j<np;j++){
   if(j){int k=__builtin_ctzll(j);U m=Q.neg[free[k]];
     // flipping + to - adds +1 (mod3), flipping - to + adds -1.
     if(((j^(j>>1))>>k)&1)t.plus(~m,m);else t.plus(m,~m);}
   U occ=t.one|t.two;int n=cnt(occ);mn=min(mn,n);
   if(n<=27){s.small++;assert(type==1);bool fail=false;for(int k:Q.freq)if(k){int w=n-2*cnt(occ&Q.neg[k]);if(abs(w)+abs(W[k])>40-n){fail=true;break;}}if(!fail)s.fit++;assert(fail);}
 }
 s.mn[mn]++;return mn;
}
int main(){int G;cin>>G;assert(G==582);LL roots=0,after1=0,after2=0,surv1=0,synd=0,patched=0;
for(int i=0;i<G;i++){vector<int>v(14),free;array<int,9>B{};for(auto&x:v)cin>>x;assert(set<int>(v.begin(),v.end()).size()==14);for(int j=0;j<14;j++)if(!addbasis(B,256|v[j]))free.push_back(j);assert(free.size()==5);
 for(int j=0;j<14;j++){array<int,9>b{};int r=0;for(int k=0;k<14;k++)if(k!=j)r+=addbasis(b,256|v[k]);assert(r==9);}
 array<int,256>W{};for(int k=0;k<256;k++)for(int x:v)W[k]+=1-2*p(k&x);
 for(int s=0;s<32;s++){array<int,256>F=W;for(int j=0;j<5;j++)if(s>>j&1)for(int k=0;k<256;k++)F[k]-=2*(1-2*p(k&v[free[j]]));
  vector<int>h;for(int k=0;k<256;k++)if(F[k]%3)h.push_back(k);roots+=h.size();synd++;
  int n;cin>>n;for(int j=0;j<n;j++){int id;cin>>id;assert(mincheck(F,W,id,-1,0)>=28);vector<int>u;for(int k:h)if(coset(k,id&255,id>>8&255)==id>>16)u.push_back(k);h=u;}
  after1+=h.size();surv1+=!h.empty();cin>>n;assert((n>0)==!h.empty());
  for(int j=0;j<n;j++){int id;cin>>id;mincheck(F,W,id,-1,1);vector<int>u;for(int k:h)if(coset(k,id&255,id>>8&255)==id>>16)u.push_back(k);h=u;}
  after2+=h.size();cin>>n;assert(n==(int)h.size());for(int j=0;j<n;j++){int k,id;cin>>k>>id;assert(k==h[j]&&coset(k,id&255,id>>8&255)==id>>16);int m=mincheck(F,W,id,k,2);assert(m==30);cout<<"patched "<<i<<" "<<s<<" "<<k<<" "<<m<<endl;patched++;}
 }
}
cout<<"synd "<<synd<<" roots "<<roots<<" surviving pairs "<<surv1<<" first "<<after1<<" second "<<after2<<" eliminated "<<patched<<endl;
for(auto&s:ST){cout<<s.charts<<" "<<s.phases<<" "<<s.small<<" "<<s.fit<<" minima ";for(auto [m,n]:s.mn)cout<<m<<":"<<n<<" ";cout<<endl;}
assert(roots==3178302&&surv1==69&&after1==2904&&after2==9&&patched==9&&ST[0].charts==93944&&ST[0].phases==5588143&&ST[1].charts==165&&ST[1].phases==376968&&ST[1].small==270&&ST[2].charts==9&&ST[2].phases==147456);
}
