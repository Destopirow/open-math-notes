#include "hiindex.hpp"
#include "local.hpp"
using Action=pair<int,string>;string node(Action a,string ch=""){return "["+to_string(a.first)+",\""+a.second+"\",["+ch+"]]";}
void child(string&s,B g,const string&t){if(t=="null")return;if(s.size())s+=",";s+="[\""+T[list_ids(g)[0]]+"\","+t+"]";}
int hiOne(B g,int n){V ids=list_ids(g);V keys;for(int d=1;d<n;d++)for(int j=d;j<n;j++)keys.push_back(ids[j]*(ids[j]-1)/2+ids[j-d]);int mx=lim[n];for(int z=0;z*64<mx;z++){ll m=~0ull;if(mx-z*64<64)m=(1ull<<(mx-z*64))-1;for(int p:keys)if(!(m&=~bad[p][z]))break;if(m)return 64*z+__builtin_ctzll(m);}return -1;}
struct Sol{int sc=-999;string tr="";};B heavy{};
int mass(B b){return nn(b)+nn(meet(b,heavy));}map<pair<B,int>,Sol> memo3;
Sol threeBest(B g,int f){int n=nn(g),W=mass(g);if(n==1)return {3*W,"null"};if(n>24)return {};auto key=make_pair(g,f);if(auto it=memo3.find(key);it!=memo3.end())return it->second;
 int j=one(g,f);if(j>=0)return memo3[key]={2*W,node({D[j].k,D[j].q})};
 int htop=0;for(int w:{1,2,3,5})if(f&bit(w))htop=max(htop,H[w]);int ns=min(n-2,htop-1),maxSc=W+ns+min(W-n,ns);Sol best;for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),h=0;for(int u:{1,2,3,5})if(ff&bit(u))h=max(h,H[u]);if(n>H[w]*h)continue;for(int a:cheap[w]){if(D[a].h*h<n)break;bool ok=true;B gg[10];int ct=0,sc=W;for(auto p:parts[a]){B t=meet(g,p);int s=nn(t);if(s>h){ok=false;break;}if(s==1)sc+=mass(t);else if(s>1)gg[ct++]=t;}if(!ok||sc<=best.sc)continue;string ch;
 for(int j=0;j<ct;j++){int v=one(gg[j],ff);if(v<0){ok=false;break;}child(ch,gg[j],node({D[v].k,D[v].q}));}if(ok){best={sc,node({D[a].k,D[a].q},ch)};if(sc==maxSc)return memo3[key]=best;}}}
 if(best.sc<W&&n<=20){int a=hiOne(g,n);if(a>=0)best={W,node({hi[a].k,hi[a].q})};else if(n<=12)best={W,"?"};}
 return memo3[key]=best;}
vector<pair<B,int>> necessary;Sol cheapBest(B c,int f,Sol best){necessary.clear();int n=nn(c),W=mass(c);if(n==1)return {4*W,"null"};for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),cap=1;for(int k:{1,2,3,5})if(ff&bit(k))cap*=H[k];cap=max(20,min(24,cap));for(int a:cheap[w]){if(D[a].h*cap<n)break;bool ok=true;vector<B>v;int upp=2*W;for(auto p:parts[a]){B g=meet(p,c);int h=nn(g);if(h>cap){ok=false;break;}if(h==1)upp+=mass(g);else if(h>1)v.push_back(g);}if(!ok||upp<=best.sc)continue;sort(v.begin(),v.end(),[](auto a,auto b){return nn(a)>nn(b);});string ch;vector<pair<B,int>> needed;for(B g:v){auto s=threeBest(g,ff);if(s.sc<0){ok=false;break;}upp+=s.sc-2*mass(g);if(upp<=best.sc){ok=false;break;}if(s.tr=="?")needed.emplace_back(g,ff);child(ch,g,s.tr);}if(ok&&upp>best.sc){best={upp,node({D[a].k,D[a].q},ch)};necessary=needed;}}}return best;}
string paidFour(B c,int f,Action o){map<int,B>d;for(int i:list_ids(c))d[reply(o.first,o.second,i)][i/64]|=1ull<<(i%64);string ch;for(auto [_,g]:d){if(nn(g)<2)continue;int a=one(g,f);if(a<0)return "";child(ch,g,node({D[a].k,D[a].q}));}return node(o,ch);}

int main(){loadHi();for(int i:all)if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);
 vector<pair<pair<int,string>,vector<int>>> roots={{{129,"04"},{51,46,40,37}}};
 ofstream out("work/deletion.tsv"),allrows("work/deletion-bound.tsv");for(auto [op,scores]:roots){map<int,B>gr;for(int i:all){int v=reply(op.first,op.second,i);gr[v][i/64]|=1ull<<(i%64);}
 int row=0;for(auto [v,full]:gr){int F=23^bit(op.second.size()),target=scores[row++];for(int del:list_ids(full)){B c=full;c[del/64]^=1ull<<(del%64);int n=nn(c),W=mass(c);Sol best={target+1,""};for(auto&o:hi){int cnt[32]{},wm[32]{},sc=W;bool ok=true;for(int i:list_ids(c)){int l=o.l[i],m=1+(T[i].size()==7);if(!cnt[l]){sc+=m;wm[l]=m;}else if(cnt[l]==1)sc-=wm[l];if(++cnt[l]>7){ok=false;break;}}
 if(ok&&sc>best.sc){auto t=paidFour(c,F,{o.k,o.q});if(!t.empty())best={sc,t};}}
 Sol lo=best;assert(lo.tr.empty());while(true){best=cheapBest(c,F,lo);if(necessary.empty())break;for(auto [g,ff]:necessary){auto o=local(g);assert(o.first!=-2);memo3[{g,ff}]=o.first<0?Sol{}:Sol{mass(g),node(o)};}}
 int weight=1+(T[del].size()==7);assert(best.sc-weight<=target+1);allrows<<v<<" "<<T[del]<<" "<<weight<<" "<<target<<" "<<best.sc<<" "<<(!best.tr.empty())<<"\n";
 if(!best.tr.empty())out<<v<<" "<<T[del]<<" "<<target<<" "<<best.sc<<" "<<best.tr<<"\n";out.flush();
 }cout<<"subset row "<<v<<" n "<<nn(full)<<" done, local "<<exactCalls<<"\n"<<flush;}}
}