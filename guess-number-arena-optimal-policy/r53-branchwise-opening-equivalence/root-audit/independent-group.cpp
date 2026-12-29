#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
struct Name{string s;array<int8_t,10> p;unsigned w;};
vector<Name> root;
int f[]={1,1,2,6,24,120,720,5040,40320,362880};
void rec(int l,string &s,int m){if((int)s.size()==l){Name x;x.s=s;x.p.fill(-1);for(int i=0;i<l;i++)x.p[s[i]-'0']=i;x.w=f[9-l];root.push_back(x);return;}for(int j=0;j<10;j++)if(!(m>>j&1)){s.push_back('0'+j);rec(l,s,m|1<<j);s.pop_back();}}
struct P{string x;int k;};
U h(U x){x+=0x9e3779b97f4a7c15ULL; x=(x^(x>>30))*0xbf58476d1ce4e5b9ULL; x=(x^(x>>27))*0x94d049bb133111ebULL;return x^(x>>31);}
vector<P> bank(const vector<int>& ids,int& distinct){unordered_map<string,int> seen; vector<P> all;int n=ids.size();for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(int op=0;op<4;op++){int map[4];fill(map,map+4,-1);int k=0;string x(n,0);for(int i=0;i<n;i++){auto&p=root[ids[i]].p;int j=p[a],z=p[b],v;switch(op){case 0:v=(j>=0)+(z>=0);break;case 1:v=(j>=0||z>=0)+(j>=0&&z>j);break;case 2:v=(j>=0&&z-j==1);break;default:v=(j==0)+2*(z==1);}if(map[v]<0)map[v]=k++;x[i]=map[v];}if(seen.emplace(x,1).second)all.push_back({move(x),k});}
distinct=all.size();seen.clear();seen.rehash(0);sort(all.begin(),all.end(),[](auto&a,auto&b){return a.k>b.k;});vector<P> out;
for(auto &p:all){bool covered=false;for(auto&q:out){if(q.k<=p.k)continue;int map[4];fill(map,map+4,-1);auto ok=[&](int i){int a=q.x[i],b=p.x[i];if(map[a]<0)map[a]=b;return map[a]==b;};bool yes=true;for(int i=0;i<n&&yes;i+=max(1,n/211))yes=ok(i);for(int i=0;i<n&&yes;i++)yes=ok(i);if(yes){covered=true;break;}}if(!covered)out.push_back(move(p));}return out;}
vector<int> colors(const vector<int>& ids,const vector<P>& ps,vector<int> marks){int n=ids.size();vector<int> c(n);map<unsigned,int> ini;for(int i=0;i<n;i++)c[i]=ini.try_emplace(root[ids[i]].w,ini.size()).first->second;int nc=ini.size();for(int i:marks)c[i]=nc++;
for(int round=0;round<15;round++){vector<U> a(n),b(n),r(nc),s(nc);for(int i=0;i<nc;i++){r[i]=h(i+300199);s[i]=h(i+8719894);}
for(auto &p:ps){U m[4]={},v[4]={};for(int i=0;i<n;i++){int k=p.x[i];m[k]+=r[c[i]];v[k]+=s[c[i]];}array<pair<U,U>,4> cells{};for(int k=0;k<p.k;k++)cells[k]={m[k],v[k]};sort(cells.begin(),cells.begin()+p.k);U t=23019+p.k,u=84927+p.k;for(int j=0;j<p.k;j++){t=h(t^cells[j].first);u=h(u^cells[j].second);}U x[4],y[4];for(int j=0;j<p.k;j++){x[j]=h(t^m[j]^h(v[j]));y[j]=h(u^v[j]^h(m[j]));}for(int i=0;i<n;i++){a[i]+=x[p.x[i]];b[i]+=y[p.x[i]];}}
vector<int> order(n);iota(order.begin(),order.end(),0);auto key=[&](int i){return tuple(c[i],a[i],b[i]);};sort(order.begin(),order.end(),[&](int i,int j){return key(i)<key(j);});vector<int> d(n);int nn=0;for(int k=0;k<n;k++){if(k==0||key(order[k])!=key(order[k-1]))nn++;d[order[k]]=nn-1;}c.swap(d);if(nn==n||nn==nc)break;nc=nn;}return c;}
int main(){string s;for(int l=0;l<10;l++)rec(l,s,1<<l);sort(root.begin(),root.end(),[](auto&a,auto&b){return a.s<b.s;});vector<int> all,par;map<pair<int,int>, vector<int>> g;unsigned mass=0;for(int i=0;i<(int)root.size();i++){all.push_back(i);mass+=root[i].w;auto &p=root[i].p;bool hit=true;for(char d:string("034568"))if(p[d-'0']<0)hit=false;if(!hit)continue;par.push_back(i);int a=0,b=0;string q="80655437";for(int j=0;j<8;j++)if(p[q[j]-'0']==j){if(j<4)a++;else b++;}g[{a,b}].push_back(i);}
assert(root.size()==986410&&mass==3628800&&par.size()==378000&&g.size()==24);
auto solve=[&](string label, vector<int>&ids,bool parent){int d;auto pp=bank(ids,d);auto c=colors(ids,pp,{});int n=ids.size(),nc=*max_element(c.begin(),c.end())+1;vector<int> sz(nc);for(int i:c)sz[i]++;if(nc==n){cout<<label<<" n="<<n<<" distinct="<<d<<" maximal="<<pp.size()<<" group<=1"<<endl;return;}
int anchor=-1;if(parent){for(int i=0;i<n;i++)if(root[ids[i]].s=="012345678")anchor=i;}else{for(int i=0;i<n;i++)if(sz[c[i]]==2){anchor=i;break;}}assert(anchor>=0);int bound=sz[c[anchor]];assert(bound==(parent?1440:2));auto z=colors(ids,pp,{anchor});int zz=*max_element(z.begin(),z.end())+1;assert(zz==n);cout<<label<<" n="<<n<<" distinct="<<d<<" maximal="<<pp.size()<<" group<="<<bound<<" anchor="<<root[ids[anchor]].s<<endl;};
solve("root",all,false);solve("Y9",par,true);for(auto &[k,v]:g)solve("G"+to_string(k.first)+to_string(k.second),v,false);
}
