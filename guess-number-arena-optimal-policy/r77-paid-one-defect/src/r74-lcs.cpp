#include <bits/stdc++.h>
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
#include <immintrin.h>
#endif
using namespace std;alignas(64) uint16_t masks[9][128]{},col[10][128]{};long long visits[10]{},survives[10]{};
void visit(int n,int prev){visits[n]++;bool bad=false;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 __m512i sc[4];for(int j=0;j<4;j++)sc[j]=_mm512_popcnt_epi16(_mm512_load_si512(col[n]+32*j));for(int x:{3,4,2,5,1,6,0,7,8,9}){auto v=_mm512_set1_epi16(x);int count=0;for(int j=0;j<4;j++){auto m=_mm512_cmpeq_epi16_mask(v,sc[j]);if(j==3)m&=0x00ffffffu;count+=__builtin_popcount(m);}if(count>24){bad=true;break;}}
#else
 int hist[10]{};for(int i=0;i<120;i++)if(++hist[__builtin_popcount(col[n][i])]>24){bad=true;break;}
#endif
 if(!bad)survives[n]++;if(n==9)return;for(int d=0;d<9;d++)if(d!=prev){
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 for(int j=0;j<4;j++){auto z=_mm512_load_si512(col[n]+32*j),u=_mm512_or_si512(z,_mm512_load_si512(masks[d]+32*j)),y=_mm512_or_si512(_mm512_slli_epi16(z,1),_mm512_set1_epi16(1));_mm512_store_si512(col[n+1]+32*j,_mm512_andnot_si512(_mm512_sub_epi16(u,y),u));}
#else
 for(int i=0;i<120;i++){unsigned z=col[n][i],u=z|masks[d][i];col[n+1][i]=u&~(u-(2*z+1));}
#endif
 visit(n+1,d);}}
int main(){ifstream f("work/parent4");int b,F,n=0,v;string t;f>>b>>F;while(f>>t>>v)if(t.size()==9){assert(t.find('9')==string::npos);for(int j=0;j<9;j++)masks[t[j]-48][n]=1<<j;n++;}assert(n==120);visit(0,-1);long long all=0;for(int j=0;j<=9;j++){assert(!survives[j]);all+=visits[j];cout<<"LCS reduced length "<<j<<" examined "<<visits[j]<<" maxcell<=24 "<<survives[j]<<endl;}assert(all==172565650);}


