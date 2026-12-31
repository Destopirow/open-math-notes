# Mechanical derivation from the pinned R75 physical partition scanner:
# retain its family enumerators; replace signed-score bound with pure-edge charge.
from pathlib import Path as P
s=P('p75/src/finalpaid.cpp').read_text()
a=s.index(' int m(U x)')
s=s[:a]+'''
#ifndef ACOEF
#define ACOEF 1
#endif
#ifndef BCOEF
#define BCOEF 0
#endif
 U color[32]{};vector<U>edge;
 bool dirty(U x)const{if(!x||!(x&(x-1)))return false;int j=__builtin_ctzll(x);if(x&~classof[j])return true;for(auto e:edge)if((x&e)==e)return true;return false;}
 U classof[64]{};
 void mkcolor(){for(int i=0;i<n;i++)color[reply(139,"25046",ids[i])]|=1ull<<i;for(int i=0;i<n;i++)classof[i]=color[reply(139,"25046",ids[i])];for(auto [u,v]:vector<pair<int,int>>{{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}}){U m=0;for(int j=0;j<n;j++)if(ids[j]==u||ids[j]==v)m|=1ull<<j;if(pc(m)==2)edge.push_back(m);}}
'''+s[a:]
a=s.index(' int minarity()');b=s.index(' void evaluate(',a)
s=s[:a]+''' int minarity(){return (n+h-1)/h;}
 int toll(U x){return (x&(x-1))?m(x)*(BCOEF+ACOEF*dirty(x)):0;}
 void check(const U*ps,int tot,int k,const string&word){int sc=2*(ACOEF+BCOEF)*W;for(int j=0;j<tot;j++){U a=ps[j];if(pc(a)>h)return;sc+=toll(a);if(sc>=best)return;}
 for(int j=0;j<tot;j++){U x=ps[j];if(!(x&(x-1)))continue;B mask{};while(x){int i=__builtin_ctzll(x),t=ids[i];mask[t/64]|=1ull<<(t%64);x&=x-1;}if(one(mask,F)<0)return;}best=sc;opt={k,word};}
'''+s[b:]
a=s.index('U no=0;');b=s.index(' alignas',a)
s=s[:a]+'''if(2*(ACOEF+BCOEF)*W+toll(a)+toll(b)+toll(c)+toll(e)>=best)continue;
 U ps[32]{};for(int i=0;i<n;i++)ps[runs[p.raw[i]|(s.raw[i]<<4)]]|=1ull<<i;check(ps,32,139,p.q+s.q.substr(1));}}}
'''+s[b:]
a=s.index('int main(')
s=s[:a]+'''int main(int ac,char**av){init();bank();int x,F,n,W,hi,lo;B c;ifstream in("work/strict.tsv");set<int> select;for(int j=1;j<ac;j++)select.insert(atoi(av[j]));while(in>>x>>F>>n>>W>>hi>>lo>>hex>>c[0]>>c[1]>>c[2]>>dec){if(!select.count(x))continue;Ctx s;s.idx=x;s.F=F;s.n=n;s.W=W;s.best=lo;s.set0=c;s.init0();s.mkcolor();assert(s.dirty(s.full));if(2*(ACOEF+BCOEF)*W<s.best){s.green();if(2*(ACOEF+BCOEF)*W<s.best)s.red();if(2*(ACOEF+BCOEF)*W<s.best)s.yellow();if(2*(ACOEF+BCOEF)*W<s.best)s.lcs();}cout<<x<<" "<<F<<" "<<n<<" "<<W<<" in "<<lo<<" out "<<s.best<<" newaction "<<s.opt.first<<":"<<s.opt.second<<" redjoins "<<s.rjoins<<" lcs-evals "<<s.lc<<endl;}}
'''
P('work/lowpaid.cpp').write_text(s)
