#include <iostream>
#include <vector>
#include <map>
#include <set>
#include <algorithm>
#include <array>
#include <sstream>
#include <string>
#include <cstdlib>
#include <cassert>
using namespace std;int fac[10]={1,1,2,6,24,120,720,5040,40320,362880},red[256];
struct Flag{int t;string q;}; struct Word{int t,k;string q;vector<int>p;};struct Value{int l,u,k,i;};struct S{int n,a[10],p[10],e[100],w;};
int type(int a,int k){return a<3?137+a:k==1?128:129+(a-3);}
struct Game{vector<S>C;int n,W[64]{},h[64]{},U;array<vector<Word>,5>B;vector<map<int,int>> seen=vector<map<int,int>>(5);unsigned long long raw[5]{};Value memo[6][16][64];unsigned long long states=0,exact=0;Game(){for(auto &lev:memo)for(auto&ms:lev)for(auto&v:ms)v={-1,-1,-1,-1};}
void add(string t){S z{};z.n=t.size();fill(z.p,z.p+10,-1);for(int i=0;i<z.n;i++){int d=t[i]-48;z.a[i]=d;z.p[d]=i;if(i)z.e[z.a[i-1]*10+d]=1;}z.w=fac[9-z.n];C.push_back(z);}
void init(){n=C.size();U=(1<<n)-1;for(int i=1;i<=U;i++){int y=i&(i-1),j=__builtin_ctz(i);W[i]=W[y]+C[j].w;h[i]=max(h[y],C[j].w);}}
int H(int b,int s){return max(0,(b+1)*h[s]-W[s]);}int cheaproof(int b,int s){return max(H(b,s),max(0,b-1)*W[s]);}
void labels(int k,const int*d,int V[][6]){int g=k==1?1:k-1;for(int i=0;i<n;i++){auto&t=C[i];int y=0,ell=0,tail[10],v=0,gr=0;for(int j=0;j<k;j++){int a=d[j],p=t.p[a];if(p>=0){y++;int z=0;while(z<ell&&tail[z]<p)z++;tail[z]=p;if(z==ell)ell++;}if(j&&t.e[10*d[j-1]+a])v|=1<<(j-1);if(j<t.n&&t.a[j]==a)gr|=1<<j;}V[0][i]=y;V[1][i]=ell;V[2][i]=red[v];int ones=__builtin_popcount((unsigned)gr);for(int j=0;j<g;j++){int c=k==1?0:1+j,z=__builtin_popcount((unsigned)(gr&((1<<c)-1)));V[j+3][i]=10*z+ones-z;}}}
pair<int,vector<int>> part(const int*a){int lab[6],groups[6]{},nr=0,key=0;for(int i=0;i<n;i++){int r=0;while(r<nr&&lab[r]!=a[i])r++;if(r==nr)lab[nr++]=a[i];key=8*key+r;groups[r]|=1<<i;}return {key,vector<int>(groups,groups+nr)};}
Word row(string q,int t){int d[10],k=q.size(),V[13][6];for(int a=0;a<k;a++)d[a]=q[a]-48;labels(k,d,V);int op=t>=137?t-137:t==128?3:3+(t-129);return {t,k,q,part(V[op]).second};}
void bank(){for(int k=1,mx=10;k<=4;k++,mx*=10){int a[10],V[13][6],m=3+max(1,k-1);for(int x=0;x<mx;x++){int w=x;for(int i=k-1;i>=0;i--){a[i]=w%10;w/=10;}labels(k,a,V);for(int j=0;j<m;j++){int lab[6],nx=0,key=0;for(int i=0;i<n;i++){int e=V[j][i],r=0;while(r<nx&&lab[r]!=e)r++;if(r==nx)lab[nx++]=e;key=key*8+r;}raw[k]++;if(!seen[k].count(key)){string q;for(int i=0;i<k;i++)q+=char(48+a[i]);seen[k][key]=B[k].size();B[k].push_back({type(j,k),k,q,part(V[j]).second});}}}}}
Value solve(int b,int m,int s){auto &v=memo[b][m][s];if(v.l>=0)return v;states++;int l=H(b,s),u=max(l,max(0,b-2)*W[s]),ch=-1,ci=-1,bound=cheaproof(b,s);if(b>=2&&l<bound){for(int k=1;k<=4;k++)if(m>>(k-1)&1){for(int i=0;i<B[k].size();i++){int L=0,R=0;for(int part:B[k][i].p){int y=part&s;if(!y)continue;auto sub=solve(b-1,m^(1<<(k-1)),y);L+=sub.l;R+=sub.u;}u=max(u,R);if(L>l){l=L;ch=k;ci=i;}if(l==bound)break;}if(l==bound)break;}}u=min(bound,max(l,u));v={l,u,ch,ci};exact+=(u==l);return v;}
string plan(int b,int m,int s){auto v=solve(b,m,s);if(v.k==-1)return "null";auto &p=B[v.k][v.i];string a="["+to_string(p.t)+",\""+p.q+"\",[";bool comma=false;for(int y:p.p)if(y&s){if(comma)a+=",";comma=true;a+="["+to_string(y&s)+","+plan(b-1,m^(1<<(v.k-1)),y&s)+"]";}return a+"]]";}
};
int main(int argc,char**argv){int idx=argc>1?atoi(argv[1]):0,lanes=argc>2?atoi(argv[2]):1;map<vector<int>,int>M;for(int k=0;k<256;k++){vector<int>v;for(int s=1;s<=8;s++){int z=0;for(int i=0;i+s<=8;i++)z+=((k>>i)&((1<<s)-1))==((1<<s)-1);v.push_back(z);}red[k]=M.emplace(v,M.size()).first->second;}
int j,n;ios::sync_with_stdio(false);while(cin>>j>>n){Game g;for(int i=0;i<n;i++){string w;cin>>w;g.add(w);}g.init();int nr;cin>>nr;vector<Word>P;vector<int>ids;bool trivial=true;for(int i=0;i<nr;i++){int id,t;string q;cin>>id>>q>>t;if(j%lanes!=idx)continue;auto p=g.row(q,t);ids.push_back(id);P.push_back(p);if(p.k>4||p.p.size()!=n)trivial=false;}if(j%lanes!=idx)continue;
int hb=g.H(5,g.U),ff=4*g.W[g.U],lo,hi;string pl;
if(!trivial){g.bank();auto a=g.solve(5,15,g.U);lo=a.l;hi=a.u;pl=g.plan(5,15,g.U);}
else{lo=hi=max(hb,ff);pl=hb>=ff?"null":"["+to_string(P[0].t)+",\""+P[0].q+"\",[]]";}
cout<<"["<<j<<","<<trivial<<","<<lo<<","<<hi<<","<<pl<<",[";for(int k=1;k<=4;k++){if(k>1)cout<<",";cout<<"["<<g.B[k].size()<<","<<g.raw[k]<<"]";}cout<<"],["<<g.states<<","<<g.exact<<"],[";for(int i=0;i<P.size();i++){auto&p=P[i];int b=p.k>4?3:4,m=p.k>4?15:15^(1<<(p.k-1)),L=0,R=0;for(int s:p.p){if(trivial){L+=4*g.W[s];R+=4*g.W[s];}else{auto y=g.solve(b,m,s);L+=y.l;R+=y.u;}}if(i)cout<<",";cout<<"["<<ids[i]<<","<<L<<","<<R<<"]";}cout<<"]]\n";
}}
