#include "catalog.cpp"
#include "weighted.h"
#include <immintrin.h>
struct Set2{uint64_t a,b;auto operator<=>(const Set2&)const=default;int n()const{return __builtin_popcountll(a)+__builtin_popcountll(b);}Set2 operator&(Set2 z)const{return {a&z.a,b&z.b};}int first(){return a?__builtin_ctzll(a):64+__builtin_ctzll(b);}}; 
using M=Set2; M cv(Z z){return {z.a[0],z.a[1]};}struct A{int k,w;string s;vector<M>g;};M fr{~0ull,8191};struct Node{int val;P p;};struct DD:S{
 using S::S;
 bool withoutPaidCap=false;vector<::A> F[10],Pbank;int up[64][78]{};map<pair<M,int>,P>mc2,mc3;map<pair<M,int>,int>mb3;map<M,P>pc3;
 ::A mkact(int k,string s){Q q(k,s);map<int,Z>h;for(int i=0;i<n;i++)h[obs(q,T[i])].put(i);vector<M>g;for(auto&[_,z]:h)g.push_back(cv(z));return{k,(int)s.size(),s,g};}
 void setup(){fresh();WE we(*this);for(int m0=0;m0<64;m0++)if(!(m0&~46))for(int j=0;j<=77;j++)up[m0][j]=we.dp(3,m0)[j][0];assert(n==77&&H.sz()==0);for(int w:{1,2,3,5})for(auto&a:AQ[w]){vector<M>g;for(auto z:a.g)g.push_back(cv(z));F[w].push_back({a.k,w,a.s,g});}for(auto&v:F)stable_sort(v.begin(),v.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});}
 P plan(int v,::A const*q=nullptr,vector<pair<string,P>>const&kids={}){return make_shared<Plan>(Plan{v,q?q->k:-1,q?q->s:"",kids});}
 void preparebank(){Solver g;g.T=T;g.n=n;g.rng.seed(63077);for(int w:{4,6,7,8,9})g.randoms(w,w>=7?1300:300);ifstream old("inputs/started.bank");string s;int k;while(old>>k>>s)g.add(k,s);if(old.bad())abort();for(auto&q:g.a)if((m>>q.n)&1)Pbank.push_back(mkact(q.k,q.s));stable_sort(Pbank.begin(),Pbank.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});}
 int stop(M z,int b){int n=z.n();return n?max(0,b+1-n):0;}
 P e2(M z,int fm){auto key=make_pair(z,fm);if(auto it=mc2.find(key);it!=mc2.end())return it->second;int n=z.n();P best=plan(stop(z,2));if(best->v<n){for(int w:{1,2,3,5})if(fm>>w&1)for(auto&q:F[w]){int v=0;if((int)q.g.size()-(n>(int)q.g.size())<=best->v)break;for(M a:q.g)v+=(a&z).n()==1;if(v>best->v)best=plan(v,&q);if(v==n)return mc2[key]=best;}}return mc2[key]=best;}
 P p3(M z){if(auto it=pc3.find(z);it!=pc3.end())return it->second;int n=z.n();P best=plan(stop(z,3));if(best->v<n){for(auto&q:Pbank){if((int)q.g.size()-(n>(int)q.g.size())<=best->v)break;int v=0;for(M a:q.g)v+=(a&z).n()==1;if(v>best->v)best=plan(v,&q);if(v==n)break;}}return pc3[z]=best;}
 int ub2(M z){int n=z.n();return !n?0:n==1?2:n;}
 P e3(M z,int fm){auto key=make_pair(z,fm);if(auto it=mc3.find(key);it!=mc3.end())return it->second;int n=z.n();P best=plan(stop(z,3));int cap=up[fm][n];for(int w:{1,2,3,5})if(fm>>w&1)for(auto&q:F[w]){if(best->v==cap)goto finish;int u=0;for(M g:q.g)u+=ub2(g&z);if(u<=best->v)continue;u=0;vector<pair<string,P>>kids;for(M g:q.g){M y=g&z;if(!y.n())continue;auto t=e2(y,fm^(1<<w));u+=t->v;if(t->k>=0)kids.emplace_back(T[y.first()].t,t);}if(u>best->v)best=plan(u,&q,kids);}
 finish:if(best->v<n){auto t=p3(z);if(t->v>best->v)best=t;}return mc3[key]=best;}
 int bound3(M z,int fm){auto t=e3(z,fm);return max(t->v,z.n());}
 pair<int,P>four(M z,int fm){int n=z.n();P best=plan(stop(z,4));int upper=best->v;
 // rank-sorted physical alternatives; only recurse on actions whose cheap preliminary bound can beat best.
 struct Job{int ub;::A const*q;};vector<Job>jobs;for(int w:{1,2,3,5})if(fm>>w&1)for(auto&q:F[w]){int u=0;for(M g:q.g)u+=up[fm^(1<<w)][(g&z).n()];if(u>best->v)jobs.push_back({u,&q});}stable_sort(jobs.begin(),jobs.end(),[](auto&a,auto&b){return a.ub>b.ub;});
 for(auto j:jobs){if(j.ub<=best->v)break;auto&q=*j.q;int uv=0,v=0;vector<pair<string,P>>kids;for(M g:q.g){M y=g&z;if(!y.n())continue;auto t=e3(y,fm^(1<<q.w));v+=t->v;uv+=max(t->v,y.n());if(t->k>=0)kids.emplace_back(T[y.first()].t,t);}upper=max(upper,uv);if(v>best->v)best=plan(v,&q,kids);}
 // all used widths, including now-used initially fresh ones. Anonymous upper 2*n except singleton hold=4.
 auto test=[&](::A const&q){int u=0;for(M g:q.g)u+=ub2(g&z);if(u<=best->v)return;int v=0;vector<pair<string,P>>kids;for(M g:q.g){M y=g&z;if(!y.n())continue;auto t=e2(y,fm);v+=t->v;if(t->k>=0)kids.emplace_back(T[y.first()].t,t);}if(v>best->v)best=plan(v,&q,kids);}; if(best->v<2*n){for(auto&q:Pbank){if(n+(int)q.g.size()-(n>(int)q.g.size())<=best->v)break;test(q);}for(int w:{1,2,3,5})if(!(fm>>w&1))for(auto&q:F[w]){if(n+(int)q.g.size()-(n>(int)q.g.size())<=best->v)break;test(q);}}
 return {max({best->v,upper,withoutPaidCap?0:2*n}),best};}
};
#ifndef STAGE_LIBRARY
int main(int ac,char**av){DD s(av[1]);s.setup();s.preparebank();ifstream f(av[2]);string q;int k;map<pair<M,int>,pair<int,P>>memo;while(f>>k>>q){auto a=s.mkact(k,q);vector<pair<string,P>>kids;int v=0,u=0,fm=46^(1<<a.w);for(M z:a.g){auto key=make_pair(z,fm);auto it=memo.find(key);if(it==memo.end())it=memo.emplace(key,s.four(z,fm)).first;auto [up,p]=it->second;u+=up;v+=p->v;if(p->k>=0)kids.emplace_back(s.T[z.first()].t,p);cout<<"C "<<k<<" "<<q<<" "<<s.T[z.first()].t<<" "<<z.n()<<" "<<p->v<<" "<<up<<"\n";}auto t=s.plan(v,&a,kids);cout<<"T "<<k<<" "<<q<<" "<<v<<" "<<u<<" ";emit(cout,t);cout<<endl;cerr<<k<<" "<<q<<" ["<<v<<","<<u<<"] caches "<<s.mc2.size()<<" "<<s.mc3.size()<<" "<<memo.size()<<endl;if(s.mc2.size()>700000)s.mc2.clear();if(s.mc3.size()>200000)s.mc3.clear();}}

#endif
