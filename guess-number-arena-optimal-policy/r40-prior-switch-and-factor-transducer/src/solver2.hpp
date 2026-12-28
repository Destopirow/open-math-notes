#pragma once
#include "rank.hpp"
array<array<vector<int>,64>,10> byrank;
void sortRows(){for(int w=1;w<=8;w++)for(int i=0;i<int(B[w].q.size());i++)byrank[w][B[w].q[i].n].push_back(i);}
struct Sol{int l,h,w,id;};struct Cc{int u,d,w,id;};
using Key=tuple<U,int,int>;map<Key,Sol>prices;int cnt=0;set<Key>nonsep;void loadcuts(){if(char const* p=getenv("R39_CUTS")){ifstream f(p);assert(f.good());U m;int b,F;while(f>>m>>b>>F){assert(m&&!(m&~ALL)&&pc(m)>1&&b>=3);nonsep.emplace(m,b,F);}}}
map<Key,int>payU,payL;map<Key,string>payP;
void addPaid(char const*fn){ifstream f(fn);assert(f.good());string line;while(getline(f,line)){istringstream is(line);string tag;if(!(is>>tag)||tag!="paid")continue;U m;int b,F,old,l,h,r,u,n,v,c;assert(is>>m>>b>>F>>old>>l>>h>>r>>u>>n>>v>>c);string p;is>>p;Key k{m,b,F};assert(!payU.count(k)&&h>=l);payU[k]=h;if(p!="null")payL[k]=l,payP[k]=p;}}
int paidFloor(U m,int b,int F){int x=(b-2)*wt(m)-2*int(nonsep.count({m,b,F}));Key k{m,b,F};if(payU.count(k))x=min(x,payU[k]);return max(stop(m,b),x);}
template<class FN>void scan(U m,int b,int F,int w,int &floor,FN fn){auto &t=rt(b-1,F^(1<<w));for(int r=ranks[w];r>=2;r--){if(val(al(b-1,F^(1<<w),r),m)<=floor)break;for(int i:byrank[w][r]){auto&q=B[w].q[i];int u=0;for(int j=0;j<q.n;j++){U g=B[w].bin[q.at+j]&m;u+=val(t,g);}if(u>floor&&fn(u,i))return;}}}
map<Key,int> capa;int cap1(U m,int b,int F){if(pc(m)==1||b<=1)return stop(m,b);Key key{m,b,F};auto it=capa.find(key);if(it!=capa.end())return it->second;int hi=paidFloor(m,b,F),limit=val(rt(b,F),m);
for(int w:{1,2,3,4,6,7})if((F>>w&1)&&hi<limit)scan(m,b,F,w,hi,[&](int u,int id){/* A constant is harmless in an upper-relaxation. */hi=max(hi,u);return hi==limit;});return capa[key]=hi;}
int sep(U m,int w){for(int r=ranks[w];r>=pc(m);r--)for(int i:byrank[w][r]){auto &q=B[w].q[i];bool ok=1;for(int j=0;j<q.n;j++){U g=B[w].bin[q.at+j]&m;if(g&(g-1)){ok=0;break;}}if(ok)return i;}return -1;}
Sol solve(U m,int b,int F){Key key{m,b,F};if(auto it=prices.find(key);it!=prices.end())return it->second;
int d=stop(m,b),l=d,h=paidFloor(m,b,F),cap=val(rt(b,F),m),bestW=0,bestId=-1;
if(pc(m)<=1||b<=1||d==cap)return {d,d,0,-1};
for(int fee:{1,2}){bool found=0;for(int w:{1,2,3,4,6,5,7,8})if(1+!(F>>w&1)==fee&&(b-fee)*wt(m)>l){int id=sep(m,w);if(id>=0){l=(b-fee)*wt(m);bestW=w;bestId=id;found=1;break;}}if(found)break;}
if(payL.count(key)&&payL[key]>l){l=payL[key];bestW=-2;bestId=-1;}if(l<cap){vector<Cc>pool;for(int w:{1,2,3,4,6,7})if(F>>w&1)scan(m,b,F,w,l,[&](int u,int id){auto gs=cells(m,w,id);if(gs.size()<2)return false;int v=0;for(U g:gs)v+=stop(g,b-1);if(v>l){l=v;bestW=w;bestId=id;}if(u>l)pool.push_back({u,v,w,id});return l==cap;});
sort(pool.begin(),pool.end(),[](Cc a,Cc b){return make_tuple(-a.u,-a.d,a.w,a.id)<make_tuple(-b.u,-b.d,b.w,b.id);});set<pair<int,vector<U>>> seen;
for(auto e:pool){if(e.u<=l)break;int f=F^(1<<e.w),u=e.u,v=0;auto gs=cells(m,e.w,e.id);sort(gs.begin(),gs.end());if(!seen.emplace(e.w,gs).second)continue;bool full=true;for(U g:gs){auto a=solve(g,b-1,f);u+=a.h-val(rt(b-1,f),g);v+=a.l;if(u<=l){full=false;break;}}if(full){h=max(h,u);if(v>l){l=v;bestW=e.w;bestId=e.id;}}}}
return prices[key]={l,max(l,h),bestW,bestId};}
string plan(U m,int b,int F){auto a=solve(m,b,F);if(a.w==0)return "null";if(a.w==-2)return payP.at({m,b,F});int w=a.w,z=B[w].q[a.id].code;string s="["+to_string(K(z%10,w))+",\""+word(w,z)+"\",[";bool first=true;if(F>>w&1)for(U g:cells(m,w,a.id)){auto p=plan(g,b-1,F^(1<<w));if(p!="null"){if(!first)s+=",";first=false;s+="[\""+T[ix(g)]+"\","+p+"]";}}return s+"]]";}
