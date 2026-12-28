// Complete coverage with a threshold. Never confuse the starting comparison
// floor with an attained value in the tested L or Y class.
#define main inherited_main
#include "game4.cpp"
#undef main
#include "lanes.hpp"
int F=14, floorv,ub2h[48][8],capL,capY,knd=138,mx=9,best;
unsigned long long ct[10],histPhys[10][160],passed;vector<int>D;bool missing;char qw[11];string qp;vector<U> gp;alignas(64) uint16_t loc[10][64]{};
void price(U*g,int n,int j,int cap){ct[j]++;histPhys[j][cap]++;if(cap<=best)return;passed++;int v=0;for(int i=0;i<n;i++){int z=go(g[i],2,F).v;cap+=z-ub2h[pc(g[i])][pc(g[i]&heavy)];if(cap<=best)return;v+=z;}if(v>best){best=v;qp=string(qw,j);if(qp.empty())qp=string(4,'0'+int(find_if(loc,loc+10,[&](auto&p){for(int i=0;i<N;i++)if(p[i])return false;return true;})-loc));if(qp.size()<4)qp+=string(4-qp.size(),qp.back());gp.assign(g,g+n);}}
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
struct Vec{__m512i a,b;};Vec pv[10];inline __m512i update(__m512i s,__m512i m){auto x=_mm512_or_si512(s,m);return _mm512_andnot_si512(_mm512_sub_epi16(x,_mm512_add_epi16(_mm512_slli_epi16(s,1),_mm512_set1_epi16(1))),x);}
void walk(Vec s,int j,int last){if(j||missing){auto ra=_mm512_cvtepi16_epi8(_mm512_popcnt_epi16(s.a)),rb=_mm512_cvtepi16_epi8(_mm512_popcnt_epi16(s.b));auto v=_mm512_inserti64x4(_mm512_castsi256_si512(ra),rb,1);U gs[10],rem=all;int z=0,n=0;for(int a=0;rem;a++){U m=_mm512_cmpeq_epi8_mask(v,_mm512_set1_epi8(a))&all;if(m){gs[n++]=m;z+=ub2h[pc(m)][pc(m&heavy)];rem^=m;}}price(gs,n,j,z);}if(j==mx)return;for(int d:D)if(d!=last){qw[j]=48+d;walk({update(s.a,pv[d].a),update(s.b,pv[d].b)},j+1,d);}}
#else
using Vec=array<uint16_t,48>;void walk(Vec s,int j,int last){if(j||missing){U cells[10]{},gs[10];for(int i=0;i<N;i++)cells[pc(s[i])]|=U(1)<<i;int n=0,z=0;for(U m:cells)if(m){gs[n++]=m;z+=ub2h[pc(m)][pc(m&heavy)];}price(gs,n,j,z);}if(j==mx)return;for(int d:D)if(d!=last){auto a=s;for(int i=0;i<N;i++){unsigned x=s[i]|loc[d][i];a[i]=x&~(x-2*s[i]-1);}qw[j]=48+d;walk(a,j+1,d);}}
#endif
void yellow(int w,int j,int last,array<unsigned char,48> res){if(j==w){U gs[10]{},ss[10];for(int i=0;i<N;i++)gs[res[i]]|=U(1)<<i;int v=0,n=0;for(auto m:gs)if(m){ss[n++]=m;v+=ub2h[pc(m)][pc(m&heavy)];}price(ss,n,j,v);return;}for(int d=last;d<10;d++){auto t=res;for(int i=0;i<N;i++)t[i]+=!!pos[i][d];qw[j]=48+d;yellow(w,j+1,d,t);}}
void report(int k){int maxcap=0;for(int j=0;j<=9;j++)if(ct[j]){int c=0;for(int i=0;i<160;i++)if(histPhys[j][i])c=i;maxcap=max(maxcap,c);cerr<<k<<" len "<<j<<" count "<<ct[j]<<" rankcap "<<c<<endl;}string p="null";if(best>floorv){p="["+to_string(k)+",\""+qp+"\",[";bool first=true;for(U g:gp){auto t=plan(g,2,F);if(t!="null"){if(!first)p+=",";first=false;p+="[\""+T[ix(g)]+"\","+t+"]";}}p+="]]";}cout<<k<<" "<<floorv<<" "<<min(best,maxcap)<<" "<<passed<<" "<<p<<endl;}
int main(int argc,char**argv){string s;int w,c;while(cin>>s>>w>>c){T.push_back(s);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();init();floorv=stoi(argv[1]);if(argc>2)mx=stoi(argv[2]);for(int n=0;n<=N;n++)for(int h=0;h<=min(H,n);h++)ub2h[n][h]=rt(2,F)[n][h];for(int d=0;d<=9;d++){bool yes=false;for(int i=0;i<N;i++)if(pos[i][d]){loc[d][i]=1<<(pos[i][d]-1);yes=true;}if(yes)D.push_back(d);else missing=true;}best=floorv;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
for(auto d:D)pv[d]={_mm512_load_si512(loc[d]),_mm512_load_si512(loc[d]+32)};walk({_mm512_setzero_si512(),_mm512_setzero_si512()},0,10);
#else
walk({},0,10);
#endif
report(138);best=floorv;passed=0;memset(ct,0,sizeof(ct));memset(histPhys,0,sizeof(histPhys));for(int w=4;w<=9;w++)yellow(w,0,0,{});report(137);}
