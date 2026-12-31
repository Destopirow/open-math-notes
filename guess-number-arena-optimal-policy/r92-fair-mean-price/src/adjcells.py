from pathlib import Path as P
s=P('p87/src/price.cpp').read_text().replace("cert/refine.tsv","p86/cert/refine.tsv").replace('#include "coverlib.hpp"','#include "coverfake.hpp"');a=s.index(' for(int w=1;w<=3;w++)for(auto&q:A[w]){int t=0;',s.index('int main(){initialize();'));P('work/joint.cpp').write_text(s[:a]+'''
 map<pair<M,int>,int>cache;int k=0;
 for(int w=1;w<=3;w++)for(auto&q:A[w]){int t=0;for(auto m:q.p)if(edges(m))t+=wt(m);if(t>35)continue;
 vector<int>ids;
 for(M m:q.p){auto key=make_pair(m,w);if(!cache.count(key)){cache[key]=++k;auto a=three(m,w,true);int v=-1;cout<<"cell "<<k<<" "<<m<<" "<<w;for(int e=0;e<=35;e++)if(a[e]>v){v=a[e];cout<<" "<<e<<":"<<v;}cout<<"\\n";}ids.push_back(cache[key]);}
 cout<<"root "<<repr(q);for(int i:ids)cout<<" "<<i;cout<<"\\n";}
}
''')
