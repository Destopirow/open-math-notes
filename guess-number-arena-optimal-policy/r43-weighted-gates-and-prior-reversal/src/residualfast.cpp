#define R41_EMBED
#include "../up/multi.cpp"
// Named full-parent rank >=12 red/green; the other two lanes are globally low rank.
struct Hrow{int off,len;};vector<Hrow>hr;vector<Mask> bm;map<tuple<Mask,int,int>,int>tightmemo;
int patch(Mask s,int b,int F){auto k=make_tuple(s,b,F);if(auto it=tightmemo.find(k);it!=tightmemo.end())return it->second;
 int n=s.count(),hh=(s&hd).count(),d=stop(s,b),cap=rt(b,F)[n][hh];if(n<=1||b<=1||d==cap)return d;
 int best=d;if(b>=3){auto&t=rt(b-2,F);int u=split(b-2,F,30)[n][hh],v=split(b-2,F,11)[n][hh];if(v<u){
 int boundr[64]{};for(int rr=12;rr<=hr[0].len;rr++)boundr[rr]=split(b-2,F,rr)[n][hh];for(auto e:hr){if(boundr[e.len]<=v)break;int a=0;for(int j=e.off;j<e.off+e.len;j++){Mask z=bm[j]&s;a+=t[z.count()][(z&hd).count()];}v=max(v,a);if(v>=u)break;}}
 best=max(best,v);}
 if(best<cap){struct E{int u,w;const BR*p;};vector<E>ls;for(int w:{1,2,3,4})if(F>>w&1){int f=F^(1<<w);auto&t=rt(b-1,f);int mx=split(b-1,f,rankCap[w])[n][hh];if(mx<=best)continue;for(auto&r:small[w]){int a=0,l=0,v=0;for(auto m:r.g){auto z=m&s;if(z.nz()){auto h=feature(z);a+=t[h.n][h.h];l+=hold(h.n,h.h,b-1);v++;}}if(v<=1)continue;best=max(best,l);if(a>best)ls.push_back({a,w,&r});}}
 sort(ls.begin(),ls.end(),[](auto&a,auto&b){return a.u>b.u;});set<pair<int,vector<Mask>>>un;for(auto e:ls){if(e.u<=best)break;int f=F^(1<<e.w);const auto&t=rt(b-1,f);vector<Mask>g;for(auto m:e.p->g)if((m=m&s).nz())g.push_back(m);sort(g.begin(),g.end());if(!un.emplace(e.w,g).second)continue;int u=e.u;for(auto z:g){u+=patch(z,b-1,f)-t[z.count()][(z&hd).count()];if(u<=best)break;}best=max(best,u);}}
 return tightmemo[k]=best;}
int main(int ac,char**av){init();safeRanks();loadrank(av[1]);int y=atoi(av[2]),T0=atoi(av[3]);makeSmall();for(int w:{5,6,7,8,9})for(string fam:{"b","z"}){ifstream f("work/"+fam+to_string(y)+"-"+to_string(w)+".bin",ios::binary);assert(f);int h[2];vector<uint8_t>vv(N);while(f.read((char*)h,8)){assert(f.read((char*)vv.data(),N));int r=1+*max_element(vv.begin(),vv.end());assert(r>=12);int off=bm.size();bm.resize(off+r);for(int i=0;i<N;i++)bm[off+vv[i]].put(i);hr.push_back({off,r});}}
 stable_sort(hr.begin(),hr.end(),[](auto a,auto b){return a.len>b.len;});cerr<<"high "<<hr.size()<<" masks "<<bm.size()<<endl;ifstream in("work/fresh"+to_string(y)+".out");assert(in);string line;int cnt=0,best=T0-1;while(getline(in,line)){istringstream is(line);string tag;int w,q,m,old,u;is>>tag;if(tag!="survivor")continue;is>>w>>q>>m>>old>>u;if(u<T0)continue;if(w!=7){best=max(best,u);continue;}int z=0;for(Mask g:partition(7,q,m))z+=patch(g,5,30);assert(z<=u);cnt++;best=max(best,z);cout<<"repriced "<<w<<" "<<q<<" "<<m<<" "<<u<<" "<<z<<"\n";}cout<<"final "<<T0<<" rows "<<cnt<<" upper "<<best<<" memo "<<tightmemo.size()<<endl;}
