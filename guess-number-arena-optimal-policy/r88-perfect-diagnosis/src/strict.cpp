#include "hiindex.hpp"
#include "local.hpp"
using A=pair<int,string>;
#ifndef ACOEF
#define ACOEF 1
#endif
#ifndef BCOEF
#define BCOEF 0
#endif
constexpr int INF=100000000;
struct S {int c=INF;string tr="";};
B heavy{};vector<B>colorClasses;vector<pair<int,int>>edge={{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}};
bool impure(B m){int seen=0;for(auto b:colorClasses)if(nn(meet(b,m))&&++seen>1)return true;for(auto [a,b]:edge)if((m[a/64]>>(a%64)&1)&&(m[b/64]>>(b%64)&1))return true;return false;}
int mass(B m){return nn(m)+nn(meet(m,heavy));}
int price(B g){return mass(g)*(ACOEF*impure(g)+BCOEF);}
string node(A a,string children=""){return "["+to_string(a.first)+",\""+a.second+"\",["+children+"]]";}
void child(string&s,B g,string tr){if(tr=="null")return;if(!s.empty())s+=",";s+="[\""+T[list_ids(g)[0]]+"\","+tr+"]";}
int hiOne2(B g,int n){auto ids=list_ids(g);V keys;for(int d=1;d<n;d++)for(int j=d;j<n;j++)keys.push_back(ids[j]*(ids[j]-1)/2+ids[j-d]);int mx=lim[n];for(int z=0;z*64<mx;z++){ll m=~0ull;if(mx-z*64<64)m=(1ull<<(mx-z*64))-1;for(int p:keys)if(!(m&=~bad[p][z]))break;if(m)return 64*z+__builtin_ctzll(m);}return -1;}
map<pair<B,int>,S>cache3;int lazycount=0;
S three(B g,int f){auto key=make_pair(g,f);if(cache3.count(key))return cache3[key];int n=nn(g),m=price(g);if(n==1)return {0,"null"};if(n>24)return {};int a=one(g,f);if(a>=0)return cache3[key]={m,node({D[a].k,D[a].q})};S best;
 for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),h=0;for(int u:{1,2,3,5})if(ff&bit(u))h=max(h,H[u]);if(n>H[w]*h)continue;
 for(int j:cheap[w]){if(D[j].h*h<n)break;int c=m;B rr[10];int u=0;for(auto b:parts[j]){auto s=meet(g,b);int z=nn(s);if(z>h){c=INF;break;}if(z>1){rr[u++]=s;c+=price(s);}}if(c>=best.c)continue;bool ok=true;string ch;for(int l=0;l<u;l++){int a=one(rr[l],ff);if(a<0){ok=false;break;}child(ch,rr[l],node({D[a].k,D[a].q}));}
 if(ok){best={c,node({D[j].k,D[j].q},ch)};if(c==m)return cache3[key]=best;}}}
 if(n<=20&&2*m<best.c){int h=hiOne2(g,n);if(h>=0)best={2*m,node({hi[h].k,hi[h].q})};else if(n<=12){auto it=paidMemo.find(g);if(it==paidMemo.end())best={2*m,"?"};else if(it->second.first>=0)best={2*m,node(it->second)};}}return cache3[key]=best;}
vector<pair<B,int>> need;
S fourcheap(B g,int f,S best){need.clear();int m=price(g);int n=nn(g);
 for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),cap=1;for(int u:{1,2,3,5})if(ff&bit(u))cap*=H[u];cap=max(20,min(cap,24));
 for(int a:cheap[w]){if(D[a].h*cap<n)break;int c=m;vector<B>gg;for(auto b:parts[a]){B h=meet(b,g);int z=nn(h);if(z>cap){c=INF;break;}if(z>1){gg.push_back(h);c+=price(h);}}if(c>=best.c)continue;bool ok=true;string ch;vector<pair<B,int>> needed;sort(gg.begin(),gg.end(),[](auto a,auto b){return nn(a)>nn(b);});for(auto h:gg){auto s=three(h,ff);if(s.c==INF){ok=false;break;}c+=s.c-price(h);if(c>=best.c){ok=false;break;}if(s.tr=="?")needed.emplace_back(h,ff);child(ch,h,s.tr);}if(ok){best={c,node({D[a].k,D[a].q},ch)};need=needed;if(c==m)return best;}}}return best;}
S paid4(B g,int f,const Op&o,S best){int m=mass(g),c=2*price(g);if(c>=best.c)return best;int h=0;for(int w:{1,2,3,5})if(f&bit(w))h=max(h,H[w]);array<B,32>gs{};for(int i:list_ids(g))gs[o.l[i]][i/64]|=1ull<<(i%64);for(int j=0;j<o.h;j++){int n=nn(gs[j]);if(n>h)return best;if(n>1)c+=price(gs[j]);}if(c>=best.c)return best;string ch;for(int j=0;j<o.h;j++)if(nn(gs[j])>1){int a=one(gs[j],f);if(a<0)return best;child(ch,gs[j],node({D[a].k,D[a].q}));}return {c,node({o.k,o.q},ch)};}
int main(int ac,char**av){loadHi();map<int,B>signals;for(int i:all){if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);signals[reply(139,"25046",i)][i/64]|=1ull<<(i%64);}for(auto p:signals)colorClasses.push_back(p.second);ofstream f("work/strict.tsv"),trees("work/strict.jsonl");int ix=0;
 for(auto [k,q]:vector<A>{{129,"04"},{129,"14"},{129,"040"},{129,"140"},{138,"261"}}){if(ac>1&&all_of(av+1,av+ac,[&](char*s){return q!=s;}))continue;int w=q.size(),F=23^bit(w);auto p=find_if(D.begin(),D.end(),[&](auto&o){return o.k==k&&o.q==q;});assert(p!=D.end());int a=p-D.begin();string ch;int tot=138*(ACOEF+BCOEF);for(B g:parts[a]){S best;
 for(auto&o:hi)best=paid4(g,F,o,best);
 {int kk;string ww;ifstream in("work/extra-paid.txt");while(in>>kk>>ww){Lab l;int mp[128]{},h=0;for(int i:all){int r=reply(kk,ww,i);if(!mp[r])mp[r]=++h;l[i]=mp[r]-1;}best=paid4(g,F,{kk,ww,l,h},best);}}
 int paidhi=best.c;while(true){auto t=fourcheap(g,F,best);if(need.empty()){best=t;break;}for(auto [x,y]:need){auto t=local(x);assert(t.first!=-2);cache3.erase({x,y});}}
 f<<ix++<<" "<<F<<" "<<nn(g)<<" "<<mass(g)<<" "<<paidhi<<" "<<best.c;for(auto u:g)f<<" "<<hex<<u;f<<dec<<endl;
 cout<<"root "<<q<<" cell "<<nn(g)<<" paid-high "<<paidhi<<" actual "<<best.c<<" local "<<exactCalls<<endl;child(ch,g,best.tr);tot+=best.c;
 }trees<<q<<" "<<tot<<" "<<node({k,q},ch)<<endl;}}
