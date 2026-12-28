#include "game.hpp"
#include <immintrin.h>
// Pure census of all charged LCS words on this equal-inventory cell. Response-equivalent
// deletion of 9 and contraction of adjacent equal digits leave 1+9*sum_{i=0}^8 8^i words.
// Cells, color error and a rank-position continuation upper: an upper, not a witness.
long long histL[48][200];string bestword[48];int bestUB[48],qval[48],mx;char wordbuf[10];U cm[7];long long nodes;
alignas(64) unsigned short pat[10][64]={};
inline void record(U*gs,int n,int len){int e=0,u=0;for(int j=0;j<n;j++){U g=gs[j];int n=pc(g),best=0;for(int c=0;c<7;c++)best=max(best,pc(g&cm[c]));e+=n-best;u+=qval[n];}histL[e][u]++;if(u>bestUB[e]){bestUB[e]=u;bestword[e]=string(wordbuf,len);}}
#ifdef __AVX512BITALG__
struct Vec{__m512i a,b;};Vec pv[10];inline __m512i update(__m512i s,__m512i m){auto x=_mm512_or_si512(s,m);return _mm512_andnot_si512(_mm512_sub_epi16(x,_mm512_add_epi16(_mm512_slli_epi16(s,1),_mm512_set1_epi16(1))),x);}
void walk(Vec s,int j,int last){auto ra=_mm512_cvtepi16_epi8(_mm512_popcnt_epi16(s.a)),rb=_mm512_cvtepi16_epi8(_mm512_popcnt_epi16(s.b));auto vv=_mm512_inserti64x4(_mm512_castsi256_si512(ra),rb,1);U gs[10];int n=0,left=N;for(int a=(j>0);left>0;a++){U m=_mm512_cmpeq_epi8_mask(vv,_mm512_set1_epi8(a))&all;if(m){gs[n++]=m;left-=pc(m);}}record(gs,n,j);nodes++;if(j==mx)return;for(int d=0;d<9;d++)if(d!=last){wordbuf[j]=48+d;walk({update(s.a,pv[d].a),update(s.b,pv[d].b)},j+1,d);}}
#else
using Vec=array<unsigned short,48>;
void walk(const Vec&s,int j,int last){U bins[10]={},gs[10];int n=0;for(int i=0;i<N;i++)bins[pc(s[i])]|=U(1)<<i;for(auto g:bins)if(g)gs[n++]=g;record(gs,n,j);nodes++;if(j==mx)return;for(int d=0;d<9;d++)if(d!=last){wordbuf[j]=48+d;Vec t;for(int i=0;i<N;i++){int x=s[i]|pat[d][i];t[i]=x&~(x-(2*s[i]+1));}walk(t,j+1,d);}}
#endif
int main(int argc,char**argv){string t;int w,c;while(cin>>t>>w>>c){assert(t.size()==9&&w==1&&c>=0&&c<7);auto p=t;sort(p.begin(),p.end());assert(p=="012345678");T.push_back(t);W.push_back(w);col.push_back(c);}N=T.size();assert(N==47);init();initcolor();fill(bestUB,bestUB+48,-1);mx=argc>1?stoi(argv[1]):9;for(int i=0;i<7;i++)cm[i]=colorMask[i];for(int i=0;i<N;i++)for(int d=0;d<9;d++)pat[d][i]=1<<(pos[i][d]-1);for(int i=0;i<=47;i++)qval[i]=rt((argc>2?stoi(argv[2]):5)-2,30)[i][0];
#ifdef __AVX512BITALG__
for(int d=0;d<9;d++)pv[d]={_mm512_load_si512(pat[d]),_mm512_load_si512(pat[d]+32)};walk({_mm512_setzero_si512(),_mm512_setzero_si512()},0,9);
#else
Vec v{};walk(v,0,9);
#endif
cout<<"words "<<nodes<<" maxLength "<<mx<<endl;for(int e=0;e<=33;e++){long long s=0;for(auto v:histL[e])s+=v;cout<<"L "<<e<<" "<<s<<" "<<bestUB[e]<<" "<<bestword[e]<<endl;}}
