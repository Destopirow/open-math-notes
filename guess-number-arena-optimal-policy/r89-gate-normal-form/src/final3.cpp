#define SECOND_LIBRARY
#include "second.cpp"
#undef main
map<pair<int,V>,pair<int,int>> mem;  // exact or proved lower
int last(const V&g,int e,int used,int cap){auto key=make_pair(used,g);auto it=mem.find(key);if(it!=mem.end()){auto [b,ex]=it->second;if(ex||b>=cap)return min(cap,b);}
 int b=min(cap,weight(g));for(int z:roots)if(!(used&(1<<tr[z].w))){b=walk(z,g,e,b,0);if(!b)break;}
 mem[key]={b,b<cap||b==weight(g)};return b;}
int mid(int a,const V&g,int e,int used,int best){const auto&t=tr[a];if(sizes[a]<g.size()||t.leaf>=0){int v=exactamb(a,g,e,best);if(v>=best)return best;if(t.leaf>=0){if(!v)return 0;const auto&q=bank[t.leaf];vector<V>ls(q.h);for(int i:g)ls[q.L[i]].push_back(i);uint32_t u=used|(1<<q.q.size());for(auto&s:ls){if(s.empty())continue;int f=edges(s,e);if(!mixed(s,f))continue;v+=last(s,f,u,best-v);if(v>=best)break;}return min(v,best);}}
 for(int z:t.children){best=mid(z,g,e,used,best);if(!best)break;}return best;}
int main(){setup();map<pair<int,int>,V>classQ;for(int a=0;a<bank.size();a++)classQ[{bank[a].q.size(),bank[a].k}].push_back(a);for(auto&[k,v]:classQ)roots.push_back(build(v,k.first));Ref.resize(tr.size());sizes.resize(tr.size());for(int z:roots)calc(z);
 string l;ifstream f("generated/second.log");while(getline(f,l)){istringstream in(l);string nm,s;int w,k,d,d2,D;in>>nm;if(nm!="surv")continue;in>>w>>k>>s>>d>>d2>>D;if(s!="48645"&&s!="48685")continue;auto it=find_if(bank.begin(),bank.end(),[&](const Q&q){return q.k==k&&q.q==s;});assert(it!=bank.end());auto ls=part(*it,WI);vector<tuple<V,int,int>>todo;int total=400+d;for(auto&g:ls){if(g.empty())continue;int e=edges(g,127);if(!mixed(g,e))continue;int v=last(g,e,1<<w,weight(g));todo.emplace_back(g,e,v);total+=v;}assert(total==D);
 for(auto&[g,e,v]:todo){int b=(g.size()>100?813-(total-v):weight(g));for(int z:roots)if(tr[z].w!=w){b=mid(z,g,e,1<<w,b);if(b==v)break;}cout<<"  "<<g.size()<<" mass "<<weight(g)<<" dirty2 "<<v<<" dirty3 "<<b<<" left "<<813-(total-v)<<endl;assert(b>=v);total+=b-v;if(total>=813)break;}cout<<w<<" "<<k<<" "<<s<<" second "<<D<<" third-cut "<<total<<endl;}cerr<<"cell memo "<<mem.size()<<endl;}
