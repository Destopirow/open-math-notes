from pathlib import Path as P
s=P('src/soft-renamed.hpp').read_text()
i=s.index('template<class F>');s=s[:i]+'''#include "last.hpp"
map<pair<B,int>,int> tags; vector<pair<B,int>> obligations;
S lazy(B g,int e){ if(auto v=lastCache.find({g,e});v!=lastCache.end())return v->second;
auto q=paidLast(g,e);if(q.c!=INF)return lastCache[{g,e}]=q;
if(nn(g)>12+e)return lastCache[{g,e}]={};
auto [it,fresh]=tags.emplace(make_pair(g,e),obligations.size());if(fresh)obligations.emplace_back(g,e);return {2*price(g),"~~~~"+to_string(it->second)+";"};}
'''+s[i:]
s=s.replace('auto s=paidLast(g,e);','auto s=lazy(g,e);')
# Entire four-coin solver with explicitly marked optimistic low-arity paid middle; no such grant on data-banned cells.
a=s.index('int softmain(')
s=s[:a]+'''
S decided(B b,int f,int e){while(true){auto q=s4(b,f,e);if(q.c==INF)return q;auto i=q.tr.find("~~~~");if(i==string::npos)return q;auto [g,u]=obligations.at(stoi(q.tr.substr(i+4)));exactLast(g,u);cacheS.clear();}}
'''
P('src/lazy.hpp').write_text(s)
