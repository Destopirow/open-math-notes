#define R46_GATE_LIB
#include "gate.cpp"
map<tuple<M,int,int>,pair<int,const Act*>> mem; int effort=6;
pair<int,const Act*> fast(M s,int b,int F){int lo=stop(s,b),ub=cap2(s,b,F);
 if(lo==ub||b<=1)return{lo,nullptr};auto key=make_tuple(s,b,F);if(auto it=mem.find(key);it!=mem.end())return it->second;
 struct Cand{double sc;int h,st;const Act*p;};vector<Cand>top;
 const Act*chosen=nullptr;int ns=pc(s),K=ns>19?effort*3:effort,jobs=0;double cut=-1e12;
 const double penal[]={0,0,0,0,0,.05,.1,.3,.55,.65,.8,.92,1.1,1.25,1.4,1.65,1.85,2.1,2.3,2.5,2.8,3.1};
 for(int w=1;w<=5;w++)if(F>>w&1)for(auto&a:bank[w]){int h=0,v=0;double sc=0;bool split=false;for(int j=0;j<a.n;j++)if(M c=s&a.g[j]){
 if(c==s)break;split=true;int m=W(c),n=pc(c),term=stop(c,b-1);v+=term;h+=cap2(c,b-1,F^(1<<w));
 sc+=n==1?term:(b-2)*m-(n>21?3.1+.28*(n-21):penal[n])*m/3.0;}
 if(!split)continue;if(v>lo){lo=v;chosen=&a;if(lo==ub)return mem[key]={lo,chosen};}if(h<=lo)continue;
 sc+=.04*v+.04*h-.0001*w;
 if(sc>=cut){top.push_back({sc,h,v,&a});if(int(top.size())>900){stable_sort(top.begin(),top.end(),[](auto&a,auto&b){return a.sc>b.sc;});top.resize(400);cut=top.back().sc;}}}
 stable_sort(top.begin(),top.end(),[](auto&a,auto&b){return a.sc>b.sc;});set<pair<int,vector<M>>>seen;
 for(auto&e:top){if(e.h<=lo)continue;auto&a=*e.p;vector<M>gs;for(int j=0;j<a.n;j++)if(M c=s&a.g[j])gs.push_back(c);sort(gs.begin(),gs.end());
 if(!seen.emplace(a.w,gs).second)continue;int v=0;for(M c:gs)v+=fast(c,b-1,F^(1<<a.w)).first;
 if(v>lo){lo=v;chosen=&a;}if(lo==ub||++jobs>=K)break;}
 return mem[key]={lo,chosen};}
string witness(M s,int b,int F){auto [v,p]=fast(s,b,F);if(!p)return "null";string q=show(*p)+",[";bool fst=true;for(int j=0;j<p->n;j++)if(M c=p->g[j]&s){auto z=witness(c,b-1,F^(1<<p->w));if(z!="null"){if(!fst)q+=",";fst=false;q+="[\""+t[__builtin_ctzll(c)]+"\","+z+"]";}}return q+"]]";}
int main(int ac,char**av){init();load(av[1]);for(int w=1;w<=5;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);int b=6,F=62;auto z=fast(ALL,b,F);cout<<z.first<<" "<<cap2(ALL,b,F)<<" 0 0 0 "<<witness(ALL,b,F)<<endl;}
