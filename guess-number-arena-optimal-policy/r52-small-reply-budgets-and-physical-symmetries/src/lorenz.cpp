#include <bits/stdc++.h>
#include <emmintrin.h>
using namespace std;
struct H{__m128i v;}; inline __m128i zero(){return _mm_setzero_si128();}
struct N{int d[10],h;};vector<N>names; int pw[10];const int NN=7026,HH=303;
int width,p,q,D,mode;string filter; int label;vector<int>K,G;struct F{int a,x,y,d;}; vector<F> forms;int ix(int n,int h){return n*(HH+1)+h;}
void init(){pw[0]=1;for(int j=1;j<=9;j++)pw[j]=10*pw[j-1];ifstream in("work/world.txt");string s;int z,y;while(in>>s>>z>>y){N n{};for(int i=0;i<9;i++)n.d[i]=i<s.size()?s[i]-'0':-1;n.h=z-1;names.push_back(n);}assert(names.size()==7329);}
void transform(vector<H>& v,int R){int m=pw[R];for(int k=0;k<R;k++){int stride=pw[k];for(int f=0;f<m;f+=10*stride)for(int t=0;t<stride;t++){ auto a=zero();for(int h=0;h<10;h++)a=_mm_add_epi16(a,v[f+t+h*stride].v);
 for(int h=0;h<10;h++){auto& z=v[f+t+h*stride].v;z=_mm_add_epi16(_mm_sub_epi16(a,z),_mm_slli_si128(z,2));}}}}
void test(int c){int l=min(c,width-c),r=width-l;bool left=(l==c);int l0=left?0:r,r0=left?l:0;int nl=pw[l],nr=pw[r];vector<int> ld(names.size()),rd(ld.size());vector<unsigned char> eq(1000000);for(int i=0;i<names.size();i++){for(int j=0;j<l;j++)ld[i]=ld[i]*10+names[i].d[l0+j];for(int j=0;j<r;j++)rd[i]=rd[i]*10+names[i].d[r0+j];}vector<H> a(nr),b(nr);int best=-1,word=-1;for(int x=0;x<nl;x++){for(int t=0;t<nl;t++){int i=x,j=t,h=0;for(int k=0;k<l;k++){h+=(i%10==j%10);i/=10;j/=10;}eq[t]=h;}
 vector<array<short,36>> nh(nr),dh(nr);int K=(l+1)*(r+1);for(int t=0;t<=l;t++){memset(a.data(),0,16*nr);memset(b.data(),0,16*nr);for(int i=0;i<names.size();i++)if(eq[ld[i]]==t){auto& z=names[i].h?b[rd[i]]:a[rd[i]];z.v=_mm_add_epi16(z.v,_mm_set_epi64x(0,1));}transform(a,r);transform(b,r);for(int y=0;y<nr;y++){uint16_t n[8],h[8];_mm_storeu_si128((__m128i*)n,a[y].v);_mm_storeu_si128((__m128i*)h,b[y].v);for(int j=0;j<=r;j++){nh[y][t*(r+1)+j]=n[j];dh[y][t*(r+1)+j]=h[j];}}}
static vector<vector<int>>Z(3,vector<int>(K));for(int y=0;y<nr;y++)for(int s=0;s<3;s++){array<int,36>v;for(int j=0;j<K;j++)v[j]=s==1?dh[y][j]:nh[y][j]+(s==2?2:1)*dh[y][j];sort(v.begin(),v.begin()+K);int z=0;for(int j=0;j<K;j++){z+=v[j];Z[s][j]=max(Z[s][j],z);}}if(x==nl-1){cout<<width<<" "<<c<<" "<<K<<endl;for(auto&u:Z){for(int z:u)cout<<z<<" ";cout<<endl;}}}}
int main(int ac,char**av){width=atoi(av[1]);assert(1<=width&&width<=7);init();test(atoi(av[2]));}
