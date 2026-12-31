#include "coverfake.hpp"
#undef main
using W=long long;
const int K=35;
using Tab=array<W,K+1>;
W wgt[45];
bool bad(M m){for(auto [u,v]:E)if((m>>u&1)&&(m>>v&1))return true;return false;}
int mass(M m){int r=0;for(;m;m&=m-1)r+=1+(D[G[first(m)]].t.size()==7);return r;}
W top(M m,int n){vector<W>a;for(;m;m&=m-1)a.push_back(wgt[first(m)]);sort(a.rbegin(),a.rend());return accumulate(a.begin(),a.begin()+min(n,(int)a.size()),0ll);}
Tab unit(int x=0,W val=0){Tab a;a.fill(-1);if(x<=K)a[x]=val;return a;}
void join(Tab&a,const Tab&b){for(int j=0;j<=K;j++)a[j]=max(a[j],b[j]);}
Tab conv(const Tab&a,const Tab&b){Tab d=unit(K+1);for(int i=0;i<=K;i++)if(a[i]>=0)for(int j=0;j+i<=K;j++)if(b[j]>=0)d[i+j]=max(d[i+j],a[i]+b[j]);return d;}
set<string>roots;

map<pair<M,int>,Tab>twoMemo,threeMemo;
Tab two(M m,int f){
 auto key=make_pair(m,f);if(twoMemo.count(key))return twoMemo[key];
 int n=mass(m),d=bad(m);Tab a=unit(d?2*n:0,d?0:top(m,1)); // stop when clean, or grant zero-balance diagnostic if paid
 for(auto&q:A[f]){int e=d*n;W y=0;for(M u:q.p)if(M z=u&m){if(bad(z))e+=mass(z);else y+=top(z,1);}if(e<=K)a[e]=max(a[e],y);}
 return twoMemo[key]=a;
}
map<M,vector<vector<M>>>localbank;
map<M,int>cutrank;
void loadbanks(){
 ifstream cfg("work/banks.tsv");M m;int cutoff;while(cfg>>m>>cutoff){
 cutrank[m]=cutoff;ifstream in("work/bank-"+to_string(m)+".tsv");assert(in);vector<int>ids;for(M u=m;u;u&=u-1)ids.push_back(first(u));
 int k,rank;string q;set<vector<M>> uniq;
 while(in>>k>>q>>rank){vector<M>g;M cover=0;for(int j=0;j<rank;j++){int x;in>>x;M y=0;for(int i=0;i<(int)ids.size();i++)if(x>>i&1)y|=1ull<<ids[i];assert(y&&!(y&cover));cover|=y;g.push_back(y);}assert(cover==m&&rank>=cutoff);sort(g.begin(),g.end());assert(uniq.insert(g).second);auto z=project(k,q);vector<M>check;for(M y:z.p)if(y&m)check.push_back(y&m);sort(check.begin(),check.end());assert(check==g);localbank[m].push_back(g);}
 }
}
Tab three(M m,int f){
 auto key=make_pair(m,f);if(threeMemo.count(key))return threeMemo[key];
 int n=mass(m),d=bad(m);Tab a=unit(K+1);
 if(!d)a[0]=top(m,1);
 if(2*n*d<=K){
 auto one=[&](const vector<M>&p){W s=0;int c=2*n*d;for(M u:p)if(M z=u&m){if(bad(z))c+=mass(z);else s+=top(z,1);}if(c<=K)a[c]=max(a[c],s);};
 // At arity <= 12 the optimistic tail already dominates even a fully clean partition.
 if(localbank.count(m)){for(const auto&p:localbank.at(m))one(p);}else for(auto&q:paid){if(q.p.size()<=12)break;one(q.p);}
 for(auto&q:A[f])if(q.p.size()>12)one(q.p);
 W tail=top(m,localbank.count(m)?cutrank[m]-1:12);
 a[2*n*d]=max(a[2*n*d],tail);
 }
 for(int v=1;v<=3;v++)if(v!=f)for(auto&q:A[v]){Tab h=unit(d*n);for(M u:q.p)if(M z=u&m)h=conv(h,two(z,6-f-v));join(a,h);}
 return threeMemo[key]=a;
}
int main(int ac,char**av){assert(ac>1);for(int i=1;i<ac;i++)roots.insert(av[i]);initialize();loadbanks();
 int label;while(cin>>label>>wgt[0]){cout<<"direction "<<label<<endl;twoMemo.clear();threeMemo.clear();for(int i=1;i<45;i++)cin>>wgt[i];
 assert(*min_element(wgt,wgt+45)>=0);
 for(int j:G)assert(D[j].t.size()>=7 && D[j].t.size()<=9);
 assert(mass((1ull<<45)-1)==47);
 for(int f=1;f<=3;f++)for(auto&q:A[f])if(roots.count(repr(q))){Tab a=unit();for(M m:q.p){auto g=three(m,f);a=conv(a,g);cout<<"cell "<<repr(q)<<" "<<m;for(auto n:g)cout<<" "<<n;cout<<"\n";}cout<<"root "<<repr(q);W ma=-1;for(auto n:a){ma=max(ma,n);cout<<" "<<ma;}cout<<endl;}
 }
}
