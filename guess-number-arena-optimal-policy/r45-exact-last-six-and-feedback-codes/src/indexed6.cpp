#define R41_EMBED
#include "fastmulti.cpp"
#include "boot.hpp"
// Named full-parent rank >=12 red/green; the other two lanes are globally low rank.
struct Hrow{int off,len,w;};vector<Hrow>hr;vector<Mask> bm;map<tuple<Mask,int,int>,int>tightmemo;
// Transpose the labelled high bank once. A paid row whose *projected* rank is <=11
// is already covered by the omitted-rank relaxation, regardless of its global rank.
vector<vector<unsigned>> hit;map<Mask,vector<int>> good;vector<unsigned> current;size_t stored=0;
void transposeBank(){hit.assign(N,vector<unsigned>(hr.size()));for(int j=0;j<(int)hr.size();j++){auto e=hr[j];for(int v=0;v<e.len;v++){auto m=bm[e.off+v];for(int k=0;k<3;k++)for(u64 a=m.a[k];a;a&=a-1)hit[k*64+__builtin_ctzll(a)][j]=1u<<v;}}}
void hitlist(Mask s,vector<int>&v){current.assign(hr.size(),0u);for(int k=0;k<3;k++)for(u64 a=s.a[k];a;a&=a-1){auto*h=hit[64*k+__builtin_ctzll(a)].data();auto*t=current.data();for(int j=0;j<(int)hr.size();j++)t[j]|=h[j];}
 for(int j=0;j<(int)hr.size();j++){int r=__builtin_popcount(current[j]);if(r>=12)v.push_back(32*j+r);}}
int patch(Mask s,int b,int F){auto k=make_tuple(s,b,F);if(auto it=tightmemo.find(k);it!=tightmemo.end())return it->second;
 int n=s.count(),hh=(s&hd).count(),d=stop(s,b),cap=rt(b,F)[n][hh];if(n<=1||b<=1||d==cap)return d;
 int best=d;if(b>=3){auto&t=rt(b-2,F);int u=split(b-2,F,paidR)[n][hh],v=split(b-2,F,11)[n][hh];if(v<u){
 int boundr[64]{};for(int rr=12;rr<=hr[0].len;rr++)boundr[rr]=split(b-2,F,rr)[n][hh];vector<int>tmp;const vector<int>*list=&tmp;auto gi=good.find(s);if(gi!=good.end())list=&gi->second;else{hitlist(s,tmp);if(stored+tmp.size()<10000000){stored+=tmp.size();list=&good.emplace(s,move(tmp)).first->second;}}
 for(int key:*list){auto e=hr[key/32];if(boundr[e.len]<=v)break;if(boundr[key%32]<=v||(F>>e.w&1))continue;int a=0;for(int j=e.off;j<e.off+e.len;j++){Mask z=bm[j]&s;a+=t[z.count()][(z&hd).count()];}v=max(v,a);if(v>=u)break;}}
 best=max(best,v);}
 if(F>>7&1)best=max(best,split(b-1,F^(1<<7),lowR)[n][hh]);
 if(best<cap){struct E{int u,w;const BR*p;};vector<E>ls;for(int w:{1,2,3,4,7})if(F>>w&1){int f=F^(1<<w);auto&t=rt(b-1,f);int mx=split(b-1,f,rankCap[w])[n][hh];if(mx<=best)continue;auto evaluate=[&](const BR&r){int a=0,l=0,v=0;for(auto m:r.g){auto z=m&s;if(z.nz()){auto h=feature(z);a+=t[h.n][h.h];l+=hold(h.n,h.h,b-1);v++;}}if(v<=1)return;best=max(best,l);if(a>best)ls.push_back({a,w,&r});};if(w<7){for(auto&r:small[w])evaluate(r);}else{vector<int>tmp;auto&sel=sevenList(s,tmp);int lim[32]{};for(int r=7;r<=rankCap[7];r++)lim[r]=split(b-1,f,r)[n][hh];for(int code:sel){auto&r=large[code/32];if(lim[r.g.size()]<=best)break;if(lim[code%32]>best)evaluate(r);}}}
 sort(ls.begin(),ls.end(),[](auto&a,auto&b){return a.u>b.u;});set<pair<int,vector<Mask>>>un;for(auto e:ls){if(e.u<=best)break;int f=F^(1<<e.w);const auto&t=rt(b-1,f);vector<Mask>g;for(auto m:e.p->g)if((m=m&s).nz())g.push_back(m);sort(g.begin(),g.end());if(!un.emplace(e.w,g).second)continue;int u=e.u;for(auto z:g){u+=patch(z,b-1,f)-t[z.count()][(z&hd).count()];if(u<=best)break;}best=max(best,u);}}
 return tightmemo[k]=best;}
int main(int ac,char**av){init();safeRanks();loadrank(av[1]);int y=atoi(av[2]),T0=atoi(av[3]);paidR=boot(y);lowR=6;makeSmall();makeLarge();for(int w:{5,6,7,8,9})for(string fam:{"b","z"}){ifstream f("work/"+fam+to_string(y)+"-"+to_string(w)+".bin",ios::binary);assert(f);int h[2];vector<uint8_t>vv(N);while(f.read((char*)h,8)){assert(f.read((char*)vv.data(),N));int r=1+*max_element(vv.begin(),vv.end());assert(r>=12);int off=bm.size();bm.resize(off+r);for(int i=0;i<N;i++)bm[off+vv[i]].put(i);hr.push_back({off,r,w});}}
 stable_sort(hr.begin(),hr.end(),[](auto a,auto b){return a.len>b.len;});transposeBank();cerr<<"high "<<hr.size()<<" masks "<<bm.size()<<endl;ifstream in(av[4]);assert(in);string line;int cnt=0,best=T0-1;while(getline(in,line)){istringstream is(line);string tag;int w,q,m,old,u;is>>tag;if(tag!="survivor")continue;is>>w>>q>>m>>old>>u;if(u<T0)continue;int F=158^(1<<w),z=0;vector<pair<int,Mask>>gs;for(Mask g:partition(w,q,m)){int a=multi(g,5,F);gs.push_back({a,g});z+=a;}assert(z<=u);sort(gs.begin(),gs.end(),[](auto a,auto b){return a.first>b.first;});for(auto [v,g]:gs){if(z<T0)break;int n=patch(g,5,F);assert(n<=v);z+=n-v;}cnt++;best=max(best,z);cout<<"repriced "<<w<<" "<<q<<" "<<m<<" "<<u<<" "<<z<<"\n";}cout<<"final "<<T0<<" rows "<<cnt<<" upper "<<best<<" memo "<<tightmemo.size()<<endl;}
