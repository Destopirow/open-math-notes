#include "coverlib.hpp"
#undef main
using Arr=array<int,36>;const int BAD=-999;
map<M,int>rcap,clean_cap;map<M,Q0> clean_witness;
int edges(M m){int z=0;for(auto[x,y]:E)if((m>>x&1)&&(m>>y&1))z++;return z;}
int wt(M m){int v=0;while(m){int n=D[G[first(m)]].t.size();int f=1;for(int j=2;j<=9-n;j++)f*=j;v+=f;m&=m-1;}return v;}
Arr seq(Arr a,Arr b){Arr c;c.fill(BAD);for(int i=0;i<=35;i++)if(a[i]>=0)for(int j=0;i+j<=35;j++)if(b[j]>=0)c[i+j]=max(c[i+j],a[i]+b[j]);return c;}
Arr single(int i,int n){Arr a;a.fill(BAD);if(i<=35)a[i]=n;return a;}
void join(Arr&a,const Arr&b){for(int i=0;i<=35;i++)a[i]=max(a[i],b[i]);}
bool splitall(const Q0&a,M m){for(auto s:a.p)if(edges(s&m))return false;return true;}
int ar3(M m,int w,bool hi){auto v=calc(m,w);return hi?(rcap.count(m)?min(v.hi,max(v.lo,rcap[m])):v.hi):v.lo;}
map<tuple<M,int,bool>,Arr>d2,d3;
Arr two(M m,int f,bool hi){
 if(!edges(m))return single(0,last(m,f).first);
 auto key=make_tuple(m,f,hi);if(d2.count(key))return d2[key];int n=wt(m);Arr out=single(36,0);
 if(n<=35){for(auto&q:A[f]){
 int k=0,c=n;bool done=true;
 for(auto s:q.p)if(s&m){if(edges(s&m)){done=false;c+=wt(s&m);}else k++;}
 if(c<=35 && (done||hi))out[c]=max(out[c],k);
 }
 // Paid with no coins left: all cases may be distinguishable; upper only.
 if(2*n<=35&&hi)out[2*n]=max(out[2*n],0);
 }
 return d2[key]=out;
}
Arr three(M m,int w,bool hi){
 if(!edges(m))return single(0,ar3(m,w,hi));
 auto key=make_tuple(m,w,hi);if(d3.count(key))return d3[key];
 int n=wt(m);Arr out=single(36,0);
 if(n<=35)for(int v=1;v<=3;v++)if(v!=w)for(auto&q:A[v]){
 Arr a=single(n,0);for(auto s:q.p)if(s&m)a=seq(a,two(s&m,6-w-v,hi));join(out,a);}
 if(n*2<=35){
 auto scan=[&](const Q0&q){int price=2*n,k=0;bool ok=true;for(auto s:q.p)if(s&m){if(edges(s&m)){price+=wt(s&m);if(price>35)return;if(!hi){bool fnd=false;for(int u=1;u<=3&&!fnd;u++)if(u!=w)for(auto&t:A[u])if(splitall(t,s&m)){fnd=true;break;}if(!fnd){ok=false;break;}}}else k++;}
 if(ok&&price<=35)out[price]=max(out[price],k);};
 for(auto&q:paid)scan(q);for(auto&q:A[w])scan(q);
 if(clean_witness.count(m)) scan(clean_witness.at(m));
 if(hi){int q=min(cnt(m),12);if(clean_cap.count(m))q=min(q,clean_cap[m]);out[2*n]=max(out[2*n],q);}}
 return d3[key]=out;
}
int main(){initialize();ifstream f("cert/refine.tsv");string l;while(getline(f,l)){istringstream s(l);M m;int t,b;s>>m>>t>>b;rcap[m]=b;}
 ifstream c("work/clean.tsv");while(getline(c,l)){istringstream row(l);M m;int n,raw,edgesFound,cap;string kq;row>>m>>n>>raw>>edgesFound>>cap>>kq;assert(edgesFound==edges(m));clean_cap[m]=cap;int j=kq.find(':');clean_witness[m]=project(stoi(kq.substr(0,j)),kq.substr(j+1));}assert(clean_cap.size()==2);
 for(int w=1;w<=3;w++)for(auto&q:A[w]){int t=0;for(auto m:q.p)if(edges(m))t+=wt(m);if(t>35)continue;
 cout<<w<<" "<<repr(q)<<" "<<t;for(bool hi:{false,true}){auto a=single(0,0);for(auto m:q.p)a=seq(a,three(m,w,hi));for(int i=1;i<=35;i++)a[i]=max(a[i],a[i-1]);for(int i:a)cout<<" "<<i;}cout<<"\n";}
}
