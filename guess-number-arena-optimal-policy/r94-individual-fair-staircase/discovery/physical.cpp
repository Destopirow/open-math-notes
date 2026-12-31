#include "coverfake.hpp"
#undef main
#ifdef DISCOVERY
using Nw=double;
const double EPS=1.e-11;
#else
using Nw=long long;
const int EPS=0;
#endif
Nw W[45]; bool dirty(M m){for(auto [i,j]:E)if((m>>i&1)&&(m>>j&1))return true;return false;}
int mass(M m){int n=0;for(;m;m&=m-1)n+=D[G[first(m)]].t.size()==7?2:1;return n;}
struct Part{string cmd;vector<M>p;};
set<string>chosen; vector<Q0>root;map<pair<M,int>,vector<Part>>lastbank,bank;map<M,vector<Part>>pb;
vector<M>proj(const vector<M>&x,M m){vector<M>v;for(auto i:x)if(i&m)v.push_back(m&i);sort(v.begin(),v.end());return v;}
void fillparts(M m,int f,vector<Part>&b){set<vector<M>>ss;bool d=dirty(m);for(auto &q:A[f]){auto v=proj(q.p,m);if(d&&any_of(v.begin(),v.end(),dirty))continue;if(ss.insert(v).second)b.push_back({repr(q),v});}}
struct Alt {int cost;Part p;int last;};
map<pair<M,int>,vector<Alt>> alts;
void init(){
 initialize();
 set<pair<int,string>>extra;
 for(string f:{"c585a","cap071","cap357"}){ifstream s("p91/cert/"+f+".tsv");M m;int k;string w;while(s>>m>>k>>w)extra.insert({k,w});}
 {ifstream f("inputs/extra-words.tsv");int k;string q;while(f>>k>>q)extra.insert({k,q});}
 for(auto [k,q]:extra)paid.push_back(project(k,q));
 ifstream f("inputs/roots.txt");string k;while(f>>k)chosen.insert(k);
 for(int w=1;w<=3;w++)for(auto&r:A[w])if(chosen.count(repr(r))){root.push_back(r);for(auto m:r.p){
 auto key=make_pair(m,w);if(alts.count(key))continue;auto &alts0=alts[key];bool d=dirty(m);int n=mass(m);
 if(!d||2*n<=25){if(!pb.count(m)){auto &b=pb[m];set<vector<M>>seen;for(auto&q:paid){auto v=proj(q.p,m);if(d&&any_of(v.begin(),v.end(),dirty))continue;if(seen.insert(v).second){b.push_back({repr(q),v});if(v.size()==cnt(m)){auto a=b.back();b={a};break;}}}}
 for(auto&q:pb[m])alts0.push_back({d?2*n:0,q,0});
 for(auto&q:A[w]){auto v=proj(q.p,m);if(!any_of(v.begin(),v.end(),dirty))alts0.push_back({d?2*n:0,{repr(q),v},0});}
 }
 for(int a=1;a<=3;a++)if(a!=w){int z=6-a-w;set<vector<M>>seen;for(auto &q:A[a]){auto v=proj(q.p,m);if(!seen.insert(v).second)continue;int cost=d?n:0;bool yes=true;for(auto Y:v){if(dirty(Y))cost+=mass(Y);if(cost>25){yes=false;break;}if(!lastbank.count({Y,z}))fillparts(Y,z,lastbank[{Y,z}]);if(lastbank[{Y,z}].empty()){yes=false;break;}}
 if(yes)alts0.push_back({cost,{repr(q),v},z});}}
 }}assert(root.size()==chosen.size());
}
struct Sol{Nw val=-1; M mask=0; int e=0;string tr;};
Sol pick(const Part&q){Sol s;s.val=0;for(M v:q.p){int j=first(v);for(M u=v&(v-1);u;u&=u-1)if(W[first(u)]>W[j]+EPS)j=first(u);s.mask|=M(1)<<j;s.val+=W[j];}return s;}
int MAXE=25; void solve(){
 map<pair<M,int>,Sol> lasts;map<pair<M,int>,map<int,Sol>>cells;
 auto last=[&](M Y,int z){auto &best=lasts[{Y,z}];if(best.val<0)for(auto&q:lastbank[{Y,z}]){Sol s=pick(q);if(s.val>best.val+EPS){best=s;best.tr=q.cmd;}}return best;};
 for(auto&q:root){map<int,Sol>dp;dp[0].val=0;int w=q.q.size();for(auto m:q.p){auto key=make_pair(m,w);if(!cells.count(key)){
 auto&loc=cells[key];for(auto&a:alts[key]){Sol s;if(!a.last){s=pick(a.p);if(s.val<=loc[a.cost].val+EPS)continue;s.tr=a.p.cmd;}
 else{s.val=0;for(M Y:a.p.p){auto one=last(Y,a.last);s.val+=one.val;s.mask|=one.mask;}if(s.val<=loc[a.cost].val+EPS)continue;s.tr=a.p.cmd;for(M Y:a.p.p)s.tr+=","+to_string(first(Y))+"="+last(Y,a.last).tr;}
 assert(s.val>=0);s.e=a.cost;loc[a.cost]=s;}}
 map<int,Sol>nxt;for(auto&[e,s]:dp)for(auto&[v,z]:cells[key])if(e+v<=MAXE&&z.val>=0&&s.val+z.val>nxt[e+v].val+EPS)nxt[e+v]={s.val+z.val,s.mask|z.mask,e+v,s.tr+" "+to_string(m)+"/"+z.tr+"/"+to_string(z.mask)};dp=move(nxt);}
 Sol best;for(auto&[e,v]:dp)if(v.val>best.val+EPS){best=v;}
 cout<<repr(q)<<" "<<best.mask<<" "<<best.e+585<<" "<<setprecision(16)<<best.val<<best.tr<<"\n";}
 cout<<"end"<<endl;
}
int main(int ac,char**av){if(ac>1)MAXE=stoi(av[1]);init();cout<<"ready "<<root.size()<<endl;while(cin>>W[0]){for(int i=1;i<45;i++)cin>>W[i];solve();}}
