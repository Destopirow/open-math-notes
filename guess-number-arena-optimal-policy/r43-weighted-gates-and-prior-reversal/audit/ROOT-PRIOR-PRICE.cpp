#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;constexpr int N=18;string t[N];U FULL=(1<<N)-1,BONUS;
int den,H,R[5],weight[N],pow10[10];
using Part=vector<U>;
vector<Part>bank[10],wide;
int pc(U u){return __builtin_popcount(u);}
int mass(U u){return den*pc(u)+pc(u&BONUS);}
int hold(int b,U u){return u?max(0,(b+1)*(den+int((u&BONUS)!=0))-mass(u)):0;}
int lcs(string a,string b){int v[10]{};for(char c:a){int p=0;for(int j=1;j<=int(b.size());j++){int old=v[j];v[j]=max({v[j],v[j-1],p+(c==b[j-1])});p=old;}}return v[b.size()];}
Part part(int w,int q,int m){string s=to_string(q);s=string(w-s.size(),'0')+s;map<int,U>g;for(int i=0;i<N;i++){int v=0;if(m==0){for(char c:s)v+=t[i].find(c)!=string::npos;}else if(m==1)v=lcs(s,t[i]);else if(m==2){int f=1;for(int l=2;l<=w;l++){for(int j=0;j+l<=w;j++)v+=f*(t[i].find(s.substr(j,l))!=string::npos);f*=10;}}else{int c=w==1?0:m-2;for(int j=0;j<w;j++)v+=(t[i][j]==s[j])*(j<c?10:1);}g[v]|=1<<i;}Part a;for(auto&[i,z]:g)a.push_back(z);sort(a.begin(),a.end());return a;}
using Tab=array<array<int,3>,N+1>;
map<tuple<int,int,int>,Tab>m;
Tab& V(int b,int F,int r=0){
 if(r==1)return V(b,F);auto key=make_tuple(b,F,r);if(m.count(key))return m[key];Tab z{};
 if(r>1){auto&A=V(b,F,r/2);auto&B=V(b,F,r-r/2);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int a=0;a<=n;a++)for(int k=max(0,h-n+a);k<=min(a,h);k++)z[n][h]=max(z[n][h],A[a][k]+B[n-a][h-k]);}
 else{for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max({0,(b+1)*(den+(h>0))-n*den-h,(b-2)*(n*den+h)});if(b>=2)for(int w=1;w<=4;w++)if(F>>w&1){auto&A=V(b-1,F^(1<<w),R[w]);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}}
 return m.emplace(key,z).first->second;
}
int get(Tab&a,U s){return a[pc(s)][pc(s&BONUS)];}
map<tuple<U,int,int,int>,int>cache;
int solve(U s,int b,int F,int only=0,int lower=0){
 if(pc(s)<=1||b<=1)return hold(b,s);auto key=make_tuple(s,b,F,only);if(cache.count(key))return cache[key];
 int best=max(lower,hold(b,s)),cap=get(V(b,F),s);if(best>=cap)return cap;
 if(only!=1&&b>=3)best=max(best,get(V(b-2,F,8),s));
 struct A{int u,f,fee;Part p;};vector<A>tries;
 for(int w=1;w<=5;w++){
  int fee=(w<=4&&(F>>w&1))?1:2;if((only&&fee!=only)||b<=fee)continue;
  int f=w==5?F:F&~(1<<w);auto&T=V(b-fee,f);const auto&bank1=w==5?wide:bank[w];int maxr=0;for(auto&x:bank1)maxr=max(maxr,int(x.size()));
  vector<int>rank(maxr+1);for(int k=1;k<=maxr;k++)rank[k]=get(V(b-fee,f,k),s);
  if(rank.back()<=best)continue;
  for(auto&p:bank1){if(rank[p.size()]<=best)break;int u=0,lo=0;Part g;for(U z:p)if(z&s){z&=s;u+=get(T,z);lo+=hold(b-fee,z);g.push_back(z);}if(g.size()<2)continue;best=max(best,lo);if(best==cap)return cap;if(u>best){sort(g.begin(),g.end());tries.push_back({u,f,fee,g});}}
 }
 sort(tries.begin(),tries.end(),[](auto&a,auto&b){return a.u>b.u;});set<tuple<int,int,Part>>seen;
 for(auto&a:tries){if(a.u<=best)break;if(!seen.emplace(a.f,a.fee,a.p).second)continue;int u=a.u;auto&T=V(b-a.fee,a.f);
  for(U z:a.p){u+=solve(z,b-a.fee,a.f)-get(T,z);if(u<=best)break;}best=max(best,u);if(best==cap)break;
 }
 return cache[key]=best;
}
int main(int ac,char**av){
 int i=0,z;while(i<N&&cin>>t[i]>>z)i++;assert(i==N);pow10[0]=1;for(int j=1;j<10;j++)pow10[j]=pow10[j-1]*10;
 set<string>ys;int D=0;for(auto&a:t){auto s=a;sort(s.begin(),s.end());ys.insert(s);for(auto&b:t)D=max(D,9-lcs(a,b));}assert(ys.size()==1&&D==4);
 for(int w=1;w<=4;w++){R[w]=1;set<Part>p;for(int q=0;q<pow10[w];q++)for(int m=0;m<max(4,w+2);m++)p.insert(part(w,q,m));for(auto&a:p)if(a.size()>1){bank[w].push_back(a);R[w]=max(R[w],int(a.size()));}}
 ifstream in("prior-bank-combined.bin",ios::binary);assert(in);unsigned char buf[N];while(in.read((char*)buf,N)){U g[N]{};for(int i=0;i<N;i++)g[buf[i]]|=1<<i;Part p;for(U x:g)if(x)p.push_back(x);sort(p.begin(),p.end());wide.push_back(p);}assert(wide.size()==18552);
 auto cmp=[](auto&a,auto&b){return a.size()>b.size();};for(int i=1;i<=4;i++)sort(bank[i].begin(),bank[i].end(),cmp);sort(wide.begin(),wide.end(),cmp);
 cout<<"physical short ranks";for(int i=1;i<=4;i++)cout<<" "<<R[i];cout<<" paid high "<<wide.size()<<endl;
 ifstream tests("prior-tests.txt");string tag;int a,b,c,d,w;
 while(tests>>tag>>den>>a>>b>>c>>d){BONUS=0;if(a)BONUS|=1<<(a-1);if(b)BONUS|=1<<(b-1);H=pc(BONUS);m.clear();cache.clear();int f=solve(FULL,5,30,1,c);int p=solve(FULL,5,30,2,d);cout<<tag<<" "<<f<<" "<<p<<" expected "<<c<<" "<<d<<" cache "<<cache.size()<<endl;assert(f==c&&p==d);}
}
