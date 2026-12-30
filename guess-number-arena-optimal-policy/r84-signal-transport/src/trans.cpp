#include "bank.hpp"
// Fixed target signal. Class-count and exact stopping oracles for adaptive extra widths.
// Masks always local to one of the three first replies; every cell fits in uint64_t.
using M=uint64_t;int ct(M b){return __builtin_popcountll(b);}int fst(M b){return __builtin_ctzll(b);}
struct Q{int w,id;vector<M>p;};string desc(const Q&q){auto&z=D[q.id];return to_string(z.k)+":"+z.q;}
struct Cell{
 V ids;M cls[4]{},heavy=0,full;vector<Q> qs;vector<int> ws[6];map<pair<M,int>,int> memo;
 int wt(M b,int m){return ct(b)+(m?ct(b&heavy):0);}
 void init0(V g,string target){ids=g;full=(1ULL<<g.size())-1;assert(g.size()<64);
 for(int j=0;j<g.size();j++){auto i=g[j];int v=reply(138,target,i);assert(v>=1&&v<=3);cls[v]|=1ULL<<j;if(T[i].size()==7)heavy|=1ULL<<j;else assert(T[i].size()==8||T[i].size()==9);}
 for(int w:{1,2,5}){set<vector<M>>seen;for(int a:cheap[w]){map<int,M>mp;for(int j=0;j<g.size();j++)mp[D[a].l[g[j]]]|=1ULL<<j;vector<M>ps;for(auto [_,t]:mp)ps.push_back(t);sort(ps.begin(),ps.end());if(ps.size()<2||!seen.insert(ps).second)continue;ws[w].push_back(qs.size());qs.push_back({w,a,ps});}}
 }
 int pure(M b){for(int i:{1,2,3})if(!(b&~cls[i]))return i;return 0;}
 int best2(M b,int avail){if(pure(b))return -2;pair<M,int>key={b,avail};if(auto it=memo.find(key);it!=memo.end())return it->second;
 for(int w:{1,2,5})if(bit(w)&avail)for(auto a:ws[w]){bool ok=true;for(M p:qs[a].p)if(!pure(p&b)){ok=false;break;}if(ok)return memo[key]=a;}return memo[key]=-1;}
 // Unconstrained best one-fresh read success with modal decoding versus pure-bin certification.
 void solve(string op,int lab,int inventory){for(int measure:{0,1}){
 int simple=0,one=-1,abst=-1,c1=-1,cz=-1,exact=-1,ce=-1,early=-1,cs=-1;array<int,3>N{};vector<int>audit;
 for(auto& q:qs){int a=&q-qs.data();if(!(bit(q.w)&inventory))continue;int right=0,known=0;for(M p:q.p){int mx=0;for(int i:{1,2,3})mx=max(mx,wt(p&cls[i],measure));right+=mx;if(pure(p))known+=wt(p,measure);}if(right>one){one=right;c1=a;}if(known>abst){abst=known;cz=a;}
 if(known==wt(full,measure)&&exact<0){exact=known;ce=a;}if(known>early){vector<int>d;bool ok=true;for(M p:q.p){int b=best2(p,inventory^bit(q.w));if(b==-1){ok=false;break;}d.push_back(b);}if(ok){early=known;cs=a;audit=d;}}
 }
 for(int i:{1,2,3})simple=max(simple,wt(cls[i],measure));auto act=[&](int id){return id<0?string("-"):desc(qs[id]);};
 cout<<"row "<<op<<" "<<lab<<" "<<inventory<<" "<<measure<<" "<<wt(full,measure)<<" "<<simple<<" "<<one<<" "<<act(c1)<<" "<<abst<<" "<<act(cz)<<" "<<exact<<" "<<act(ce)<<" "<<early<<" "<<act(cs)<<"\n";
 if(cs>=0){auto &q=qs[cs];cout<<"plan "<<op<<" "<<lab<<" "<<inventory<<" "<<measure<<" "<<act(cs);for(int j=0;j<(int)q.p.size();j++)cout<<" "<<T[ids[fst(q.p[j])]]<<":"<<(audit[j]==-2?string("stop"):act(audit[j]));cout<<"\n";}
 }}
};
int main(){init();bank();for(string a:{"162","758"}){auto b=a=="162"?"758":"162";for(int l:{1,2,3}){V g;for(int i:all)if(reply(138,a,i)==l)g.push_back(i);Cell c;c.init0(g,b);cout<<"cell "<<a<<" "<<l<<" "<<g.size()<<" "<<ct(c.cls[1])<<" "<<ct(c.cls[2])<<" "<<ct(c.cls[3])<<endl;for(int f:{1,2,16,3,17,18,19})c.solve(a,l,f);}}return 0;}
