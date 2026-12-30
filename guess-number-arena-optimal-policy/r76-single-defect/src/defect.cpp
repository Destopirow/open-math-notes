#include "bank.hpp"
#include "cover.hpp"
using U=uint64_t;struct S{int v=-100000;string p="null";};B heavy;
string node(int k,const string&q,const string&c=""){return "["+to_string(k)+",\""+q+"\",["+c+"]]";}
void kids(string&c,int i,string p){if(p=="null")return;if(c.size())c+=",";c+="[\""+T[i]+"\","+p+"]";}
int W(B g){return nn(g)+nn(meet(heavy,g));}
struct Near{int a=-1,block=-1,cost=100000;};map<pair<B,int>,Near>mem;
Near near(B g,int F){auto k=make_pair(g,F);if(auto it=mem.find(k);it!=mem.end())return it->second;V ids=list_ids(g);int n=ids.size();Near best;
 for(int w:{1,2,3,5})if(F&bit(w))for(int a:cheap[w]){auto&o=D[a];if(o.h<n-1)break;int first[8];fill(first,first+8,-1);int c=0,rep=-1;bool fail=false;for(int i:ids){int j=o.l[i];if(first[j]<0)first[j]=i;else if(c){fail=true;break;}else{rep=i;c=2+(T[i].size()==7)+(T[first[j]].size()==7);}}if(!fail&&c&&c<best.cost){best={a,rep,c};if(c==2)return mem[k]=best;}}
 return mem[k]=best;}
struct Board{V ids;int bsc,F;B c{};S best;int k0=-1;string q0;
 void process(int k,const string&q,Lab const& l,int h){int maxh=0;for(int w:{1,2,3,5})if(F&bit(w))maxh=max(maxh,H[w]);B groups[32]{};int count[32]{},w1[32]{};int sc=W(c);for(int i:ids){int j=l[i];if(!count[j])sc+=w1[j]=1+(T[i].size()==7);else if(count[j]==1)sc-=w1[j];if(++count[j]>maxh+1)return;groups[j][i/64]|=1ull<<(i%64);}if(sc-2<=max(best.v,bsc))return;int bad=0;string ch;
 for(int j=0;j<h;j++){if(count[j]<2)continue;B g=groups[j];int a=one(g,F);string deep;
 if(a<0){if(bad)return;auto s=near(g,F);if(s.a<0)return;bad++;sc-=s.cost;if(sc<=max(bsc,best.v))return;a=s.a;int spare=0;for(int w:{1,2,3,5})if((F&bit(w))&&(w!=D[a].q.size())){spare=w;break;}assert(spare);int nop=137;string qw(spare,'0');kids(deep,s.block,node(nop,qw));}
 kids(ch,list_ids(g)[0],node(D[a].k,D[a].q,deep));}
 if(!bad)return;if(sc>best.v){best={sc,node(k,q,ch)};k0=k;q0=q;}}
};
int main(){init();bank();for(int i:all)if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);int k,h;string q;vector<Board>boards;map<int,int>best;for(auto [a,s,f]:vector<tuple<int,string,int>>{{129,"04",23^bit(2)},{129,"14",23^bit(2)},{129,"040",23^bit(3)},{129,"140",23^bit(3)},{138,"261",23^bit(3)}}){map<int,V>g;for(int i:all)g[reply(a,s,i)].push_back(i);for(auto [lab,v]:g){Board z;z.ids=v;z.F=f;for(int x:v)z.c[x/64]|=1ull<<(x%64);z.bsc=-100000;
  // Known strict child scores determine the threshold for this project.
 int n=v.size();if(s=="04")z.bsc=map<int,int>{{45,51},{39,46},{27,40},{18,37}}[n];
 else if(s=="14")z.bsc=map<int,int>{{47,50},{42,48},{25,35},{15,32}}[n];
 else if(s=="040")z.bsc=map<int,int>{{45,51},{39,46},{27,40},{18,33}}[n];
 else if(s=="140")z.bsc=map<int,int>{{47,50},{42,48},{25,35},{15,26}}[n];
 else z.bsc=map<int,int>{{53,58},{41,51},{35,51}}[n];
 boards.push_back(z);}}
 ifstream f("work/high.tsv");while(f>>k>>q>>h){Lab v;int cnt[128]{},z=0;for(int i:all){int l=reply(k,q,i);if(!cnt[l])cnt[l]=++z;v[i]=cnt[l]-1;}assert(z==h);for(auto&b:boards)b.process(k,q,v,h);}
 for(int j=0;j<boards.size();j++){auto&b=boards[j];cout<<"four-row "<<j<<" n "<<b.ids.size()<<" strict "<<b.bsc<<" hole "<<b.best.v<<" paid "<<b.k0<<":"<<b.q0<<endl;if(b.best.v>0)ofstream("work/d-"+to_string(j)+".json")<<b.best.p<<"\n";}}
