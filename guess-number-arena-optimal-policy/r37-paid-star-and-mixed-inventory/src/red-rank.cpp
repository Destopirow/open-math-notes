// Complete physical substring paid roots. Exact half-edge masks are joined at
// a common middle digit, then lookup of the run signature recovers its cells.
#define main inherited_main
#include "game4.cpp"
#undef main
#include "../up/kernel/halves.hpp"
#include "lanes.hpp"
struct GBest{int v=-1,k=139;string q;vector<U>gs;};struct BV{alignas(64) unsigned char d[64]{};string q;};__m512i maps[4];
inline __m512i lookup(__m512i i){auto lo=_mm512_permutex2var_epi8(maps[0],i,maps[1]), hi=_mm512_permutex2var_epi8(maps[2],i,maps[3]);return _mm512_mask_blend_epi8(_mm512_movepi8_mask(i),lo,hi);}
int rankcap[48][8];int rc(U m){return rankcap[pc(m)][pc(m&heavy)];}
int main(){string s;int w,c;while(cin>>s>>w>>c){T.push_back(s);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();assert(N<=47);init();int F=14;for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)rankcap[n][h]=rt(2,F)[n][h];GBest win;long long joins=0,ref=0;for(int w=4;w<=9;w++){int L=(w-1)/2,h=w-1-L;GBest bw;alignas(64) unsigned char A[256]{};for(int x=0;x<(1<<(w-1));x++)A[x]=lab[w][x];for(int j=0;j<4;j++)maps[j]=_mm512_load_si512(A+j*64);
for(int d=0;d<10;d++){auto ha=half(d,L,true),hb=half(d,h,false);vector<BV>a,b;for(int side=0;side<2;side++)for(auto &rec:side?hb:ha){BV z;z.q=rec.q;for(int i=0;i<N;i++)z.d[i]=(unsigned char)rec.l[i]<<(side?L:0);(side?b:a).push_back(z);}for(auto &x:a){auto av=_mm512_load_si512(x.d);for(auto &y:b){++joins;auto v=lookup(_mm512_or_si512(av,_mm512_load_si512(y.d)));alignas(64) unsigned char V[64];_mm512_store_si512(V,v);U groups[48],left=all;int n=0,u=0;while(left){auto i=ix(left);auto m=all&_mm512_cmpeq_epi8_mask(v,_mm512_set1_epi8(V[i]));groups[n++]=m;u+=rc(m);left^=m;}if(u<=bw.v)continue;ref++;int sc=0;for(int i=0;i<n&&u>bw.v;i++){auto m=groups[i];int val=go(m,2,F).v;sc+=val;u+=val-rc(m);}if(sc>bw.v)bw={sc,139,x.q+y.q.substr(1),vector<U>(groups,groups+n)};}}}
if(bw.v>win.v)win=bw;cerr<<"width "<<w<<" "<<bw.v<<" "<<bw.q<<" joins "<<joins<<" reprice "<<ref<<endl;}string p="[139,\""+win.q+"\",[";bool first=true;for(U a:win.gs){string s=plan(a,2,F);if(s!="null"){if(!first)p+=",";first=false;p+="[\""+T[ix(a)]+"\","+s+"]";}}cout<<win.v<<" "<<win.v<<" "<<p+"]]"<<endl;}
