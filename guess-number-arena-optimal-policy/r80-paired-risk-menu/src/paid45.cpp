#define main unused_oracle_main
#include "oracle.cpp"
#undef main
struct Menu{map<V,string> v[3];};
int main(){init();bank();V ids;for(int i:all)if(reply(129,"04",i)==0)ids.push_back(i);assert(ids.size()==45);Ctx c;c.setup(ids);map<M,Menu>cache;map<V,string>result[3];long long viable[3]{},candidates=0;
 auto two=[&](M g)->Menu& {auto[tt,nw]=cache.try_emplace(g);auto&z=tt->second;if(!nw)return z;V local;for(M m=g;m;m&=m-1)local.push_back(first(m));int n=local.size();if(n==1){z.v[0][{2}]="null";return z;}
 if(n==2){z.v[1][{0,0}]="[\"pass\"]";for(int j:{0,1}){V v(2,-1);v[j]=2;z.v[2][v]=c.sg(1ull<<local[j]);}}
 for(int w:{1,3,5})for(int a:c.fresh[w]){auto&ps=c.bank[a].p;if(ps.size()<n-1)break;M pair=0;int bad=0;for(auto p:ps){auto l=g&p;if(l&(l-1)){if(pair||cnt(l)!=2){bad=2;break;}pair=l;}}if(bad)continue;if(!pair){z.v[0][V(n,1)]=c.node(a,"");z.v[1].clear();if(n>2)z.v[2].clear();return z;}V v(n,1);for(int j=0;j<n;j++)if(pair>>local[j]&1)v[j]=0;z.v[1].try_emplace(v,c.node(a,c.edge(pair,"[\"pass\"]")));for(M m=pair;m;m&=m-1){M lost=m&-m;V v(n,1);v[find(local.begin(),local.end(),first(lost))-local.begin()]=-1;z.v[2].try_emplace(v,c.node(a,c.edge(pair,c.sg(pair^lost))));}}
 return z;};
 for(int a:c.paid){auto&ps=c.bank[a].p;int de=0;for(auto b:ps)de+=max(0,cnt(b)-7);if(de>1)continue;candidates++;int bad=0,hard=-1;vector<Menu*> ms;for(int j=0;j<ps.size();j++){auto&z=two(ps[j]);ms.push_back(&z);if(z.v[0].empty()){hard=j;if(++bad>1||z.v[1].empty()&&z.v[2].empty()){bad=2;break;}}}if(bad>1)continue;
 for(int mode:{0,1,2}){bool feasible=false;
 for(int def=-1;def<(int)ps.size();def++){if(hard>=0&&def!=hard||mode==0&&def>=0||def>=0&&ms[def]->v[mode].empty())continue;
 auto put=[&](V hv,string ht){V vv(45);string ch;for(int j=0;j<ps.size();j++){auto f=ps[j];auto z=j==def?make_pair(hv,ht):make_pair(ms[j]->v[0].begin()->first,ms[j]->v[0].begin()->second);int k=0;for(M m=f;m;m&=m-1)vv[first(m)]=z.first.at(k++);auto e=c.edge(f,z.second);if(e.size())ch+=(ch.empty()?"":",")+e;}result[mode].try_emplace(vv,c.node(a,ch));feasible=true;};
 if(def<0)put({},"");else for(auto&[v,t]:ms[def]->v[mode])put(v,t);
 }viable[mode]+=feasible;}}
 ofstream os("work/paid45-menu.tsv");for(int m:{0,1,2}){int kept=0;for(auto&[v,t]:result[m]){bool dom=false;for(auto&[u,_]:result[m])if(v!=u&&equal(v.begin(),v.end(),u.begin(),less_equal<int>())){dom=true;break;}if(dom)continue;kept++;os<<m<<" ";for(int x:v)os<<char(49+x);os<<" "<<t<<"\n";}cout<<"mode "<<m<<" viable "<<viable[m]<<" raw normalized vectors "<<result[m].size()<<" Pareto "<<kept<<endl;}cout<<"all paid 45 middle upper-cap filtered partitions "<<candidates<<", final-state cache "<<cache.size()<<endl;}
