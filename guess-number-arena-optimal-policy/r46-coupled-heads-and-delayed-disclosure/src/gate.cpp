#define main censusmain
#include "bank.cpp"
#undef main
// r[w]: exact maximum number of observed classes among fresh width w on whole parent.
int rk[7];
int holdcap(M s,int b){return pc(s)<=1?b*W(s):max(stop(s,b),(b-1)*W(s));}
int cap2(M s,int b,int F){if(pc(s)<=1||b<3)return holdcap(s,b);int r=0;for(int w=1;w<=6;w++)if(F>>w&1)r=max(r,rk[w]);int n=pc(s),m=W(s),sing=n<=r?m:min(r-1+min(pc(s&H),r-1),m);return max({stop(s,b),(b-2)*m,(b-2)*m+sing});}
struct V{int l,h;const Act*p;};map<tuple<M,int,int>,V>memo;
string show(const Act&a){ostringstream o;o<<'['<<(a.m<3?137+a.m:a.w==1?128:126+a.m)<<",\""<<setw(a.w)<<setfill('0')<<a.q<<"\"";return o.str();}
int proj(const Act&a,M s,int F,int b,int &l,bool tight){int h=0;l=0;for(int j=0;j<a.n;j++)if(M g=a.g[j]&s){l+=stop(g,b);h+=tight?cap2(g,b,F):holdcap(g,b);}return h;}
V solve(M s,int b,int F){int mass=W(s),lo=stop(s,b),hi=max(lo,(b-2)*mass);int bound=cap2(s,b,F);if(bound==lo||b<=1)return {lo,lo,nullptr};
 auto key=make_tuple(s,b,F);if(auto i=memo.find(key);i!=memo.end())return i->second;const Act*p=nullptr;
 struct Trial{int h,l,f;const Act*a;};vector<Trial>v;
 for(int w=1;w<=6;w++)if(F>>w&1)for(auto&a:bank[w]){int l=0,h=0;bool split=false;for(int j=0;j<a.n;j++)if(M g=a.g[j]&s){if(g==s)break;split=true;l+=stop(g,b-1);h+=cap2(g,b-1,F^(1<<w));}if(!split)continue;if(l>lo){lo=l;p=&a;if(lo==bound)return memo[key]={lo,lo,p};}if(h>lo)v.push_back({h,l,F^(1<<w),&a});}
 sort(v.begin(),v.end(),[](auto&a,auto&b){return tie(a.h,a.l)>tie(b.h,b.l);});set<pair<int,vector<M>>>seen;
 for(auto &e:v){if(e.h<=lo)break;vector<M>gs;for(int j=0;j<e.a->n;j++)if(M g=e.a->g[j]&s)gs.push_back(g);sort(gs.begin(),gs.end());if(!seen.emplace(e.f,gs).second)continue;sort(gs.begin(),gs.end(),[](auto u,auto v){return pc(u)>pc(v);});int u=e.h,l=0;for(M g:gs){auto c=solve(g,b-1,e.f);u+=c.h-cap2(g,b-1,e.f);l+=c.l;if(u<=lo)break;}if(u>lo){hi=max(hi,u);if(l>lo)lo=l,p=e.a;}}
 return memo[key]={lo,max(lo,hi),p};}
string plan(M s,int b,int F){auto v=solve(s,b,F);if(!v.p)return "null";auto&a=*v.p;string p=show(a)+",[";bool fst=true;for(int j=0;j<a.n;j++)if(M g=s&a.g[j]){auto z=plan(g,b-1,F^(1<<a.w));if(z!="null"){if(!fst)p+=",";fst=false;p+="[\""+t[__builtin_ctzll(g)]+"\","+z+"]";}}return p+"]]";}
struct T{int cap,l;const Act*a;};
int gate_main(int ac,char**av){init();load(av[1]);int floor=atoi(av[2]),total=0;for(int w=1;w<=6;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);vector<T>v;
 for(int w=1;w<=6;w++)for(auto&a:bank[w]){int l,h=proj(a,ALL,126^(1<<w),6,l,true);if(h>=floor)v.push_back({h,l,&a});total++;}
 cerr<<"candidates "<<v.size()<<" / "<<total<<endl;sort(v.begin(),v.end(),[](auto&a,auto&b){return tie(a.cap,a.l)>tie(b.cap,b.l);});int best=floor-1,ub=best,cnt=0;for(auto &e:v){if(e.cap<best)break;auto&a=*e.a;int hi=e.cap,lo=0;vector<M>g(a.g.begin(),a.g.begin()+a.n);sort(g.begin(),g.end(),[](M x,M y){return pc(x)>pc(y);});int F=126^(1<<a.w);for(auto z:g){auto val=solve(z,6,F);hi+=val.h-cap2(z,6,F);lo+=val.l;if(hi<best)break;}if(hi>=best){ub=max(ub,hi);if(lo>=best){best=lo;string p=show(a)+",[";bool first=true;for(auto z:g){auto sub=plan(z,6,F);if(sub!="null"){if(!first)p+=",";first=false;p+="[\""+t[__builtin_ctzll(z)]+"\","+sub+"]";}}cout<<"row "<<lo<<" "<<hi<<" "<<p+"]]"<<endl;}}if(++cnt%100==0)cerr<<"row "<<cnt<<" best "<<best<<" U "<<ub<<" memo "<<memo.size()<<endl;}
 cout<<"final "<<best<<" "<<max(best,ub)<<" "<<cnt<<endl;return 0;}

#ifndef R46_GATE_LIB
int main(int ac,char**av){if(ac==3)return gate_main(ac,av);if(ac==5){ifstream names(av[4]);assert(names);auto old=cin.rdbuf(names.rdbuf());init();cin.rdbuf(old);cin.clear();}else init();load(av[1]);for(int w=1;w<=6;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);
 bool server=string(av[2])=="server";
 if(!server){ofstream o(av[3]);for(int w=1;w<=6;w++){int f=126^(1<<w);o<<w<<" "<<-1<<" "<<cap2(ALL,6,f)<<" "<<0<<" "<<0<<"\n";int i=0;for(auto&a:bank[w]){int l,h=proj(a,ALL,f,6,l,true);o<<w<<" "<<i++<<" "<<h<<" "<<a.m<<" "<<a.q<<"\n";}}return 0;}
 ifstream cf;if(string(av[3])!="-")cf.open(av[3]);istream&cmd=string(av[3])=="-"?cin:static_cast<istream&>(cf);int w,i,th;while(cmd>>w>>i>>th){int F=126^(1<<w),l=0,h=0;vector<M>g;Act a;if(i<0){a.n=1;a.g[0]=ALL;a.w=w;a.m=0;a.q=0;}else a=bank[w][i];for(int j=0;j<a.n;j++){g.push_back(a.g[j]);h+=cap2(a.g[j],6,F);}sort(g.begin(),g.end(),[](M u,M v){return pc(u)>pc(v);});bool finished=true;for(auto z:g){if(h<th){finished=false;break;}auto c=solve(z,6,F);h+=c.h-cap2(z,6,F);l+=c.l;}if(!finished)l=0;
 string p="null";if(finished){p=show(a)+",[";bool fst=true;for(auto z:g){auto sub=plan(z,6,F);if(sub!="null"){if(!fst)p+=",";fst=false;p+="[\""+t[__builtin_ctzll(z)]+"\","+sub+"]";}}p+="]]";}cout<<w<<" "<<i<<" "<<l<<" "<<h<<" "<<p<<endl;}return 0;}

#endif
