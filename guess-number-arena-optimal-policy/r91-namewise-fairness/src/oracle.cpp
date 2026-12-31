#define main oldmain
#include "coverfake.hpp"
#undef main
#ifdef DISCOVERY
using W=double;
#else
using W=long long;
#endif
struct Sol{M hit=0; W v=-1; string tr;};
W wt[45];int midx(M m){int j=first(m);for(M t=m&(m-1);t;t&=t-1){int i=first(t);if(wt[i]>wt[j])j=i;}return j;}
Sol choose(M x,Q0 const&q){Sol r;r.v=0;for(M m:q.p)if(M a=m&x){int i=midx(a);r.v+=wt[i];r.hit|=M(1)<<i;}return r;}
bool better(const Sol&a,const Sol&b){
#ifdef DISCOVERY
return a.v>b.v+1e-11;
#else
return a.v>b.v;
#endif
}
struct Row{int k;string q;vector<M> p;};struct Result{string q;map<M,pair<string,M>>st;M hit=0;W s=0,upper=0;};
vector<Q0> roots;
vector<pair<int,int>>mpaid;
int main(){initialize();for(auto&a:A[3]){bool ok=1;for(auto [i,j]:E)for(auto m:a.p)if((m>>i&1)&&(m>>j&1))ok=0;if(ok)roots.push_back(a);}assert(roots.size()==4);
 // restrict identical paid partitions on a cell, not across two distinct inventories.
 map<M,int>caps;{ifstream f("work/packed-extra.tsv");M m;int r,k;string q;while(f>>m>>r>>k>>q){caps[m]=r-1;paid.push_back(project(k,q));}} map<M,vector<int>>pbank;map<M,vector<M>>cuts;
 for(auto&r:roots)for(auto X:r.p)if(!pbank.count(X)){set<vector<M>>seen;for(int j=0;j<paid.size();j++){vector<M>g;for(M m:paid[j].p)if(m&X)g.push_back(m&X);sort(g.begin(),g.end());if(seen.insert(g).second)pbank[X].push_back(j);} }
 cout<<"ready";for(int j:G)cout<<" "<<D[j].t;cout<<endl;
 while(cin>>wt[0]){for(int j=1;j<45;j++)cin>>wt[j];map<M,Sol> memo[4];auto lastw=[&](M Y,int f){Sol&z=memo[f][Y];if(z.v>=0)return z;for(auto&q:A[f]){auto t=choose(Y,q);if(better(t,z)){z=t;z.tr=repr(q);}}return z;};
 vector<Result>out;map<M,pair<Sol,W>>cache;
 for(auto&r:roots){Result z;z.q=repr(r);for(auto X:r.p){Sol b;W up=0;if(!cache.count(X)){for(int j:pbank[X]){auto&q=paid[j];auto t=choose(X,q);if(better(t,b)){b=t;b.tr=repr(q);}}
 for(int a:{1,2})for(auto&q:A[a]){Sol t;t.v=0;string s=repr(q);for(M x:q.p)if(M Y=x&X){auto y=lastw(Y,3-a);t.v+=y.v;t.hit|=y.hit;s+=","+to_string(first(Y))+"="+y.tr;}if(better(t,b)){b=t;b.tr=s;}}
 vector<W>ww;for(int i=0;i<45;i++)if(X>>i&1)ww.push_back(wt[i]);sort(ww.rbegin(),ww.rend());for(int j=0;j<min(caps.count(X)?caps[X]:12,(int)ww.size());j++)up+=ww[j];cache[X]={b,max(b.v,up)};}else b=cache[X].first;
 z.hit|=b.hit;z.s+=b.v;z.upper+=cache[X].second;z.st[X]={b.tr,b.hit};}out.push_back(z);}
 for(auto&z:out){cout<<z.q<<" "<<z.hit<<" "<<setprecision(15)<<z.s<<" "<<z.upper;for(auto&[g,x]:z.st)cout<<" "<<g<<"/"<<x.first<<"/"<<x.second;cout<<endl;}
 }}
