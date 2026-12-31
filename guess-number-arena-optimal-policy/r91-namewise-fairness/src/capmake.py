from pathlib import Path as P
s=P('p87/src/price.cpp').read_text();s=s.replace("cert/refine.tsv","p86/cert/refine.tsv");s=s.replace('#include "coverlib.hpp"','#include "coverfake.hpp"');a=s.index(' for(int w=1;w<=3;w++)for(auto&q:A[w]){int t=0;',s.index('int main(){initialize();'));P('work/capcells.cpp').write_text(s[:a]+'''
 for(int w=1;w<=3;w++)for(auto&q:A[w]){int t=0;for(auto m:q.p)if(edges(m))t+=wt(m);if(t>25)continue;cout<<repr(q);
 for(auto m:q.p){int extra=(edges(m)?wt(m):0),lim=25-t+extra;auto vals=three(m,w,true);int b=-999;for(int e=0;e<=lim;e++)b=max(b,vals[e]);cout<<" "<<m<<":"<<b;}cout<<endl;}
}
''')
