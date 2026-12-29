#include "catalog.cpp"
using U32=uint32_t;using G=vector<U32>;int pcx(U32 x){return __builtin_popcount(x);}struct Sm:S{using S::S;using key=tuple<U32,int,int>;using Vp=pair<int,P>;map<key,Vp>mem;struct A1{int k,w;string s;G g;};vector<A1>freshq[10],pd[10];U32 H0,full0;int cnt=0;map<key,int>perfect;
P mk(int v,A1 const*q=nullptr,vector<pair<string,P>>ch={}){return make_shared<Plan>(Plan{v,q?q->k:-1,q?q->s:"",ch});}int W(U32 z){return pcx(z)+pcx(z&H0);}int Hh(U32 z,int b){return z?max(0,(b+1)*(1+!!(z&H0))-W(z)):0;}
void init(string tag){assert(n<=30);fresh();H0=H.a[0];full0=full.a[0];for(int w=1;w<=9;w++)for(auto&a:AQ[w]){G g;for(auto z:a.g)g.push_back(z.a[0]);freshq[w].push_back({a.k,w,a.s,g});}
Solver sol;sol.n=n;sol.T=T;sol.rng.seed(62199);ifstream in("work/"+tag+".bank");int k;string s;while(in>>k>>s)sol.add(k,s);for(int w=1;w<=9;w++){if(w<4)continue;sol.randoms(w,1300);for(auto&t:T){string q=t.t;while(q.size()<w)q+=q;q.resize(w);for(int c=1;c<w;c++)sol.add(128+c,q);sol.add(139,q);sol.add(138,q);}}
vector<set<G>> seen(10);for(int w=1;w<=9;w++){pd[w]=freshq[w];for(auto&a:pd[w])seen[w].insert(a.g);}for(auto&q:sol.a){map<int,U32>c;for(int j=0;j<n;j++)c[obs(q,T[j])]|=1u<<j;G a;for(auto&[_,z]:c)a.push_back(z);sort(a.begin(),a.end());if(a.size()>1&&seen[q.n].insert(a).second)pd[q.n].push_back({q.k,q.n,q.s,a});}
for(int w=1;w<=9;w++){auto cmp=[](auto&a,auto&b){return a.g.size()>b.g.size();};stable_sort(freshq[w].begin(),freshq[w].end(),cmp);stable_sort(pd[w].begin(),pd[w].end(),cmp);}}
Vp dp(U32 z,int b,int mm){key K{z,b,mm};if(auto it=mem.find(K);it!=mem.end())return it->second;int W0=W(z),C=(b-1)*W0;P best=mk(Hh(z,b));if(best->v>=C)return {best->v,best};int nz=pcx(z);
for(int w=9;w>=1;w--)if(!(mm>>w&1))for(auto&a:freshq[w]){if(a.g.size()<nz)break;bool ok=true;for(U32 g:a.g){U32 y=g&z;if(y&(y-1)){ok=false;break;}}if(ok)return mem[K]={C,mk(C,&a)};}
if(b>=3&&(b-2)*W0>best->v)for(int w=9;w>=1;w--)if(mm>>w&1){for(auto&a:pd[w]){if(a.g.size()<nz)break;bool ok=true;for(U32 g:a.g){U32 y=g&z;if(y&(y-1)){ok=false;break;}}if(ok){best=mk((b-2)*W0,&a);break;}}if(best->v==(b-2)*W0)break;}
int top=best->v;
for(int w=1;w<=9;w++)if(!(mm>>w&1)){for(auto&a:freshq[w]){int hv=0,up=0;G g;for(auto x:a.g)if(U32 y=x&z){g.push_back(y);int h=Hh(y,b-1);hv+=h;up+=max(h,(b-2)*W(y));}
if(hv>best->v)best=mk(hv,&a);if(best->v==C)return mem[K]={C,best};if(up<=best->v||g.size()<2)continue;
int u=0,v=0;vector<pair<string,P>>ch;for(auto y:g){auto[hi,p]=dp(y,b-1,mm|1<<w);u+=hi;v+=p->v;if(p->k>=0)ch.emplace_back(T[__builtin_ctz(y)].t,p);}top=max(top,u);if(v>best->v)best=mk(v,&a,ch);
}}int oracle=(b-2)*W0;if(oracle>best->v){for(int w=1;w<=9&&best->v<oracle;w++)if(mm>>w&1){int count=0;for(auto&a:pd[w]){int hv=0,actual=0;G g;for(auto x:a.g)if(U32 y=x&z){hv+=Hh(y,b-2);actual++;g.push_back(y);}
if(hv>best->v)best=mk(hv,&a);if(best->v==oracle)break;if(count++<100&&g.size()>1&&b>=4){int v=0;vector<pair<string,P>>ch;for(auto y:g){auto[hi,p]=dp(y,b-2,mm);v+=p->v;if(p->k>=0)ch.emplace_back(T[__builtin_ctz(y)].t,p);}if(v>best->v)best=mk(v,&a,ch);}
}}}
return mem[K]={max({top,best->v,oracle}),best};}
};
int main(int ac,char**av){string tag=av[1],fn="work/"+tag+".txt";Sm s(fn.data());s.init(tag);auto[u,p]=s.dp(s.full0,5,s.m);cout<<tag<<" "<<s.n<<" "<<p->v<<" "<<u<<" "<<s.mem.size()<<" ";emit(cout,p);cout<<endl;}
