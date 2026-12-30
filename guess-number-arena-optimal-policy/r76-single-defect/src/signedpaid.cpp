#include "bank.hpp"
#include "cover.hpp"
#include "half.hpp"
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
#include <immintrin.h>
#endif
using U=unsigned long long;struct Hlf{U zero,one,two,near,front,back;string q;array<uint8_t,64>raw;};
struct Ctx{
 int idx,F,n,W,best,h=8;V ids;B set0;U full,heavy=0;pair<int,string> opt={-1,""};string q;U pos[9][10]{};long long rjoins=0,lc=0;
 int m(U x){return pc(x)+pc(x&heavy);}
 void init0(){ids=list_ids(set0);assert(ids.size()==n&&n<64);full=(1ull<<n)-1;for(int i=0;i<n;i++){if(T[ids[i]].size()==7)heavy|=1ull<<i;for(char c='0';c<='9';c++){int j=P[ids[i]][c-48];if(j>=0)pos[j][c-48]|=1ull<<i;}}assert(W==m(full));}
 int minarity(){int s=0;while(s<=n&&s+min(s,pc(heavy))<=best-W)s++;if(s>n)return 999;return s+(n-s+h-1)/h;}
 long long rawpass=0,strict=0,onebad=0;int signedBest=-99999;
 void check(const U*ps,int tot,int k,const string&word){int raw=W;for(int j=0;j<tot;j++){U x=ps[j];if(pc(x)>h)return;if(x&&!(x&(x-1)))raw+=m(x);}if(raw<=best)return;rawpass++;int holes=0,cost=0;
 for(int j=0;j<tot;j++){U x=ps[j];if(!(x&(x-1)))continue;B g{};for(U y=x;y;y&=y-1){int t=ids[__builtin_ctzll(y)];g[t/64]|=1ull<<(t%64);}if(one(g,F)>=0)continue;if(++holes>1)return;assert(pc(x)>=3);cost=99;for(int t:list_ids(g)){B v=g;v[t/64]^=1ull<<(t%64);if(one(v,F)>=0)cost=min(cost,2+2*(T[t].size()==7));}if(cost==99)return;}
 if(!holes){strict++;assert(raw<=best-2);return;}onebad++;signedBest=max(signedBest,raw-cost);assert(raw-cost<=best-2);
 }
 void evaluate(const string&w,int k){U a[100]{};for(int j=0;j<n;j++)a[reply(k,w,ids[j])]|=1ull<<j;check(a,100,k,w);}
 void green(){vector<vector<pair<char,U>>>opts(9);for(int j=0;j<9;j++){map<U,char> mp;for(int c=0;c<10;c++)mp.emplace(pos[j][c],48+c);assert(mp.count(0));for(auto [ma,c]:mp)opts[j].push_back({c,ma});}q=string(9,'0');
 for(int cut=1;cut<9;cut++){array<array<uint8_t,64>,10>v{};auto rec=[&](auto&&go,int j)->void{if(j==9){U p[100]{};for(int i=0;i<n;i++)p[v[9][i]]|=1ull<<i;check(p,100,128+cut,q);return;}for(auto [d,b]:opts[j]){q[j]=d;for(int i=0;i<n;i++)v[j+1][i]=v[j][i]+((b>>i)&1)*(j<cut?10:1);go(go,j+1);}};rec(rec,0);}}
 vector<Hlf> halvesLocal(int d,bool left){unordered_set<string>seen;vector<Hlf>out;for(int z=0;z<10000;z++){string a=to_string(z);a=string(4-a.size(),'0')+a;string w=left?a+char(48+d):char(48+d)+a;string raw(n,0);for(int j=0;j<4;j++){int edge=(w[j]-48)*10+w[j+1]-48;for(int i=0;i<n;i++)raw[i]|=adj[ids[i]][edge]<<j;}if(!seen.insert(raw).second)continue;Hlf y{};y.q=w;for(int i=0;i<n;i++){int r=y.raw[i]=raw[i];U b=1ull<<i;int s=pc(r);if(!s)y.zero|=b;else if(s==1){y.one|=b;if(r&1)y.front|=b;if(r&8)y.back|=b;}else if(s==2){y.two|=b;if(r&(r>>1))y.near|=b;}}out.push_back(y);}return out;}
 void red(){for(int d=0;d<10;d++){auto L=halvesLocal(d,true),R=halvesLocal(d,false);rjoins+=(long long)L.size()*R.size();for(auto&p:L)for(auto&s:R){U a=p.zero&s.zero,b=(p.one&s.zero)|(p.zero&s.one);if(pc(a)>h||pc(b)>h)continue;auto both=(p.two&s.zero)|(p.zero&s.two)|(p.one&s.one),c=(p.near&s.zero)|(p.zero&s.near)|(p.back&s.front),e=both&~c;if(pc(c)>h||pc(e)>h)continue;U no=0;for(U x:{a,b,c,e})if(x&(x-1))no|=x;if(2*W-m(no)<=best)continue;
 U ps[32]{};for(int i=0;i<n;i++)ps[runs[p.raw[i]|(s.raw[i]<<4)]]|=1ull<<i;int score=W;bool ok=true;for(U x:ps){if(pc(x)>h){ok=false;break;}if(x&&!(x&(x-1)))score+=m(x);}if(ok&&score>best)check(ps,32,139,p.q+s.q.substr(1));}}}
 alignas(64) uint16_t M[10][64]{},col[10][64]{};int maskD=0;
 void allL(int dep,int ex){lc++;U masks[10]{};bool ok=true;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 __m512i sc[2];for(int j=0;j<2;j++)sc[j]=_mm512_popcnt_epi16(_mm512_load_si512(col[dep]+32*j));
 for(int a:{3,4,2,5,1,6,0,7,8,9}){auto b=_mm512_set1_epi16(a);U x=_mm512_cmpeq_epi16_mask(b,sc[0])|(U(_mm512_cmpeq_epi16_mask(b,sc[1]))<<32);x&=full;if(pc(x)>h){ok=false;break;}masks[a]=x;}
#else
 for(int i=0;i<n;i++){auto &x=masks[pc(col[dep][i])];x|=1ull<<i;if(pc(x)>h){ok=false;break;}}
#endif
 if(ok&&dep){string w=q.substr(0,dep);w.resize(9,w.back());check(masks,10,138,w);}if(dep==9)return;
 for(int d=0;d<10;d++)if((maskD>>d&1)&&d!=ex){q[dep]=48+d;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 for(int j=0;j<2;j++){auto z=_mm512_load_si512(col[dep]+32*j),u=_mm512_or_si512(z,_mm512_load_si512(M[d]+32*j)),v=_mm512_or_si512(_mm512_slli_epi16(z,1),_mm512_set1_epi16(1));_mm512_store_si512(col[dep+1]+32*j,_mm512_andnot_si512(_mm512_sub_epi16(u,v),u));}
#else
 for(int i=0;i<n;i++){unsigned z=col[dep][i],u=z|M[d][i];col[dep+1][i]=u&~(u-(2*z+1));}
#endif
 allL(dep+1,d);}}
 void lcs(){int r=minarity();if(r>9)return;q=string(9,'0');if(r>=7){set<string>sub;for(int i:ids){auto&t=T[i];for(int m=0;m<1<<t.size();m++)if(pc(m)==r){string s;for(int j=0;j<t.size();j++)if(m>>j&1)s+=t[j];sub.insert(s);}}for(auto&s:sub)for(int m=0;m<512;m++)if(pc(m)==r){auto go=[&](auto&&self,int j,int i)->void{if(j==9){lc++;evaluate(q,138);return;}if(m>>j&1){q[j]=s[i];self(self,j+1,i+1);}else for(char d='0';d<='9';d++){q[j]=d;self(self,j+1,i);}};go(go,0,0);}}else{for(int i=0;i<n;i++)for(int d=0;d<10;d++){int t=P[ids[i]][d];if(t>=0)M[d][i]=1u<<t,maskD|=1u<<d;}allL(0,-1);}}
 void yellow(){map<string,int>histo;int v=0;for(int i:ids){string t=T[i];sort(t.begin(),t.end());v=max(v,++histo[t]);}if(v>h)return;q=string(9,'0');auto rec=[&](auto&&go,int j,int lo)->void{if(j==9){evaluate(q,137);return;}for(int i=lo;i<10;i++){q[j]=48+i;go(go,j+1,i);}};rec(rec,0,0);}
};
int main(){init();bank();map<int,B>groups;for(int i:all){int v=reply(129,"04",i);groups[v][i/64]|=1ull<<(i%64);}int targets[]={51,46,40,37},row=0;
 for(auto [v,c]:groups){Ctx s;s.F=21;s.set0=c;s.n=nn(c);s.W=s.n;for(int i:list_ids(c))s.W+=T[i].size()==7;int base=targets[row++];s.best=base+2;s.init0();
 auto ids=list_ids(c);for(int j:ids)for(int i:ids)if(i<j){B pair{};pair[j/64]|=1ull<<(j%64);pair[i/64]|=1ull<<(i%64);assert(one(pair,21)>=0);}
 int ar=s.minarity();if(ar<=12){s.green();s.red();s.yellow();s.lcs();}cout<<"G04 reply "<<v<<" n "<<s.n<<" W "<<s.W<<" strict "<<base<<" raw-floor "<<s.best+1<<" arity "<<ar<<" lower-global-arity scan "<<(ar<=12)<<" RED-joins "<<s.rjoins<<" LCS-evals "<<s.lc<<" rawpost "<<s.rawpass<<" feasible branches "<<s.onebad<<" best among post-filter "<<s.signedBest<<" bound "<<base<<endl;}}
