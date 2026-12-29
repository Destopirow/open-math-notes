#include <bits/stdc++.h>
#include <emmintrin.h>
using namespace std;
struct H{__m128i v;}; inline __m128i zero(){return _mm_setzero_si128();}
struct N{int d[10],h;};vector<N>names; int pw[10];const int NN=7026,HH=303;
int width,p,q,D,mode;string filter; int label;vector<int>K,G;struct F{int a,x,y,d;}; vector<F> forms;int ix(int n,int h){return n*(HH+1)+h;}
void init(){pw[0]=1;for(int j=1;j<=9;j++)pw[j]=10*pw[j-1];ifstream in("work/world.txt");string s;int z,y;while(in>>s>>z>>y){N n{};for(int i=0;i<9;i++)n.d[i]=i<s.size()?s[i]-'0':-1;n.h=z-1;if(!filter.empty()){int m=0;for(int j=0;j<(1<<filter.size());j++){int pos=-1;bool ok=true;for(int k=0;k<filter.size();k++)if(j>>k&1){pos=s.find(filter[k],pos+1);if(pos<0){ok=false;break;}}if(ok)m=max(m,__builtin_popcount((unsigned)j));} if(m!=label)continue;}names.push_back(n);}ifstream g("work/form"+to_string(width));F f;while(g>>f.a>>f.x>>f.y>>f.d)forms.push_back(f);K.resize((NN+1)*(HH+1));G.resize(K.size());
 for(int n=0;n<=NN;n++)for(int h=0;h<=HH;h++){int j=ix(n,h),v=10000000;for(auto [a,x,y,d]:forms)v=min(v,int((a+1LL*n*x+1LL*h*y)/d));K[j]=v;int u=(v*D-p*n-q*h);if(n)u=max(u,G[ix(n-1,h)]);if(h)u=max(u,G[ix(n,h-1)]);G[j]=max(0,u);}}
void transform(vector<H>& v,int R){int m=pw[R];for(int k=0;k<R;k++){int stride=pw[k];for(int f=0;f<m;f+=10*stride)for(int t=0;t<stride;t++){ auto a=zero();for(int h=0;h<10;h++)a=_mm_add_epi16(a,v[f+t+h*stride].v);
 for(int h=0;h<10;h++){auto& z=v[f+t+h*stride].v;z=_mm_add_epi16(_mm_sub_epi16(a,z),_mm_slli_si128(z,2));}}}}
void test(int c){int l=min(c,width-c),r=width-l;bool left=(l==c);int l0=left?0:r,r0=left?l:0;int nl=pw[l],nr=pw[r];vector<int> ld(names.size()),rd(ld.size());vector<unsigned char> eq(1000000);for(int i=0;i<names.size();i++){for(int j=0;j<l;j++)ld[i]=ld[i]*10+names[i].d[l0+j];for(int j=0;j<r;j++)rd[i]=rd[i]*10+names[i].d[r0+j];}vector<H> a(nr),b(nr);int best=-1,word=-1;for(int x=0;x<nl;x++){for(int t=0;t<nl;t++){int i=x,j=t,h=0;for(int k=0;k<l;k++){h+=(i%10==j%10);i/=10;j/=10;}eq[t]=h;}
 vector<int> price(nr);for(int t=0;t<=l;t++){memset(a.data(),0,16*nr);memset(b.data(),0,16*nr);for(int i=0;i<names.size();i++)if(eq[ld[i]]==t){auto& z=names[i].h?b[rd[i]]:a[rd[i]];z.v=_mm_add_epi16(z.v,_mm_set_epi64x(0,1));}transform(a,r);transform(b,r);
 for(int y=0;y<nr;y++){uint16_t n[8],h[8];_mm_storeu_si128((__m128i*)n,a[y].v);_mm_storeu_si128((__m128i*)h,b[y].v);int z=0;for(int j=0;j<=r;j++)z+=(filter.empty()?G:K)[ix(n[j],h[j])];price[y]+=z;}}
 for(int y=0;y<nr;y++){int wv=left?x*nr+y:y*nl+x;if(price[y]>best||(price[y]==best&&wv<word)){best=price[y];word=wv;}}}
 cout<<width<<" "<<c<<" "<<word<<" "<<best<<endl;}
int main(int ac,char**av){width=atoi(av[1]);p=atoi(av[2]);q=atoi(av[3]);D=atoi(av[4]);if(ac>5){filter=av[5];label=atoi(av[6]);} init();if(width==1){test(0);return 0;}for(int c=1;c<width;c++)test(c);}
