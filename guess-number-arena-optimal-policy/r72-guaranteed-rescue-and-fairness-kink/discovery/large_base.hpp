#include <bits/stdc++.h>
using namespace std;
using C=vector<unsigned short>;
struct Q{int k,w;string q;C l;int div=0;};
struct H{int v=-1,i=-1;};
struct S{
vector<string>T;vector<int>wt; vector<array<int,10>>pos;vector<Q>Qb;vector<int>I[10];mt19937 rng{721319};int F=23;map<pair<int,C>,int>injMemo;map<pair<int,C>,H>goodMemo; int limit=2600;
S(){ifstream f("work/parent6");int b;f>>b>>F;assert(b==6&&F==31);string t;int v;while(f>>t>>v){T.push_back(t);wt.push_back(t.size()==7?2:1);array<int,10>p;p.fill(-2);for(int i=0;i<t.size();i++)p[t[i]-48]=i;pos.push_back(p);}}
int val(int k,string_view q,const array<int,10>&p){if(k<=136){int x=0,y=0;for(int i=0;i<q.size();i++)if(p[q[i]-48]==i)(i<k-128?x:y)++;return 10*x+y;}if(k==137){int x=0;for(char c:q)x+=p[c-48]>=0;return x;}if(k==138){unsigned z=0;for(char c:q){int j=p[c-48];auto v=z|(j<0?0u:1u<<j);z=v&~(v-((z<<1)|1));}return __builtin_popcount(z);}int m=0,pr=-20,sc=0;for(char c:q){int j=p[c-48];if(j>=0&&j==pr+1)m++;else{if(m)sc+=1<<(3*(m-1));m=0;}pr=j;}return sc+(m?1<<(3*(m-1)):0);}
set<pair<int,string>>seen;unordered_set<string> shapes[10];
Q make(int k,string q){Q z{k,int(q.size()),q};unordered_map<int,int>rel;int cnt[256]{};for(auto&p:pos){auto [it,_]=rel.try_emplace(val(k,q,p),rel.size());z.l.push_back(it->second);cnt[it->second]++;}for(int v:cnt)z.div-=v*v;return z;}
void add(int k,string q){if(!seen.emplace(k,q).second)return;auto z=make(k,q);if(shapes[z.w].insert(string(z.l.begin(),z.l.end())).second){I[z.w].push_back(Qb.size());Qb.push_back(move(z));}}
void word(string q){for(int j=q.size()==1?0:1;j<q.size();j++)add(128+j,q);for(int k=137;k<=139;k++)add(k,q);}
void init(){int k;string q;ifstream f("work/witnesses");while(f>>k>>q)add(k,q);for(int w:{1,2,3})for(int n=pow(10,w),i=0;i<n;i++){auto q=to_string(i);word(string(w-q.size(),'0')+q);}
for(auto&t:T)for(int w=2;w<=t.size();w++)for(int i=0;i+w<=t.size();i++)word(t.substr(i,w));
for(int w:{4,5,6,7,8,9})for(int i=0;i<(w==5?12000:2300);i++){string q;while(q.size()<w){auto&t=T[rng()%T.size()];int j=rng()%t.size();switch(i%5){case 0:q+=t.substr(j,1+rng()%4);break;case 1:q+=t[q.size()%t.size()];break;case 2:q+=char(48+rng()%10);break;case 3:q+=t[j];break;default:q+=t.substr(j,2);}}q.resize(w);if(w==5)word(q);else for(int k:{138,139,128+1+int(rng()%(w-1))})add(k,q);}
for(int w=1;w<=9;w++)stable_sort(I[w].begin(),I[w].end(),[&](int i,int j){return Qb[i].div>Qb[j].div;});
// More diverse lookup order than pure collision rank (positional and overlap actions).
for(int w=1;w<=9;w++){vector<int>a=I[w],b=a;shuffle(b.begin(),b.end(),rng);int p=0,z=0;I[w].clear();unordered_set<int>u;while(I[w].size()<a.size()){int i=(p<a.size()&&(z%3!=1||z-p>=b.size()))?a[p++]:b[z-p];z++;if(u.insert(i).second)I[w].push_back(i);}}
}
int mass(const C&c){int s=0;for(auto t:c)s+=wt[t];return s;}
vector<C> groups(const C&c,const Q&q){vector<C>g;int ix[256];memset(ix,-1,sizeof ix);for(auto t:c){int l=q.l[t];if(ix[l]<0){ix[l]=g.size();g.emplace_back();}g[ix[l]].push_back(t);}return g;}
int inject(const C&c,int f){if(c.size()<=1)return -1;auto key=make_pair(f,c);if(auto it=injMemo.find(key);it!=injMemo.end())return it->second;int best=-2;
for(int w:{5,3,2,1,9,8,7,6,4})if(f&(1<<(w-1))){for(int it=0;it<min((int)I[w].size(),limit);it++){auto i=I[w][it];auto&l=Qb[i].l;unsigned long long m=0;bool ok=true;for(auto t:c){auto v=1ull<<(l[t]%64);if(m&v){ok=false;break;}m|=v;}if(ok){best=i;break;}}if(best>=0)break;}return injMemo[key]=best;}
H three(const C&c,int f){if(c.size()==1)return {3*mass(c),-1};auto key=make_pair(f,c);if(auto it=goodMemo.find(key);it!=goodMemo.end())return it->second;
int m=mass(c);H res;int raw=inject(c,f);if(raw>=0)return goodMemo[key]={2*m,raw};
for(int w:{5,4,3,2,1})if(f&(1<<(w-1)))for(int it=0;it<min(limit,int(I[w].size()));it++){
 int i=I[w][it]; auto g=groups(c,Qb[i]);if(g.size()<=1)continue;int s=m;for(auto&v:g)if(v.size()==1)s+=mass(v);if(s<=res.v)continue;
 sort(g.begin(),g.end(),[](auto&a,auto&b){return a.size()>b.size();});bool ok=true;for(auto&v:g)if(v.size()>1&&inject(v,f&~(1<<(w-1)))<0){ok=false;break;}
 if(ok){res={s,i};if(s>=2*m-2)break;}
 }
if(res.v<0){int i=inject(c,511^f);if(i>=0)res={m,i};}return goodMemo[key]=res;}
string jQ(const Q&q,vector<pair<int,string>>cs){string s="["+to_string(q.k)+",\""+q.q+"\",[";bool first=true;for(auto&[t,sub]:cs){if(sub=="null")continue;if(!first)s+=",";first=false;s+="[\""+T[t]+"\","+sub+"]";}return s+"]]";}
string tr(const C&c,int f,H h){if(h.i<0)return "null";auto&q=Qb[h.i];int w=q.w;vector<pair<int,string>>cs;for(auto&g:groups(c,q))if(g.size()>1){assert(f&(1<<(w-1)));int id=inject(g,f&~(1<<(w-1)));assert(id>=0);cs.push_back({g[0],jQ(Qb[id],{})});}return jQ(q,cs);}
};
