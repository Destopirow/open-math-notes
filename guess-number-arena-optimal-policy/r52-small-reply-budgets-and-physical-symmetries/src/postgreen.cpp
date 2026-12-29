#include <bits/stdc++.h>
#include <emmintrin.h>
using namespace std;
struct H{__m128i v;}; inline __m128i zero(){return _mm_setzero_si128();}
struct N{int d[10],h;};vector<N>names; int pw[10];int NN,HH;
int selected,width,p,q,D,mode;string filter; int label;vector<int>K,G;struct F{int a,x,y,d;}; vector<F> forms;int ix(int n,int h){return n*(HH+1)+h;}
vector<unsigned char> line;void init(){int id=0;pw[0]=1;for(int j=1;j<=9;j++)pw[j]=10*pw[j-1];ifstream in("work/world.txt");string s;int z,y;while(in>>s>>z>>y){N n{};for(int i=0;i<9;i++)n.d[i]=i<s.size()?s[i]-'0':-1;n.h=z-1;int ni=id++; if(!line.empty()&&!(line[ni>>3]>>(7-(ni&7))&1))continue;names.push_back(n);}NN=HH=0;for(auto&t:names)(t.h?HH:NN)++;
 int ioffset;ifstream off("work/offset.bin",ios::binary);off.seekg(selected*4LL);off.read((char*)&ioffset,4);
 const int D=30,KP=181;ifstream f("work/sur",ios::binary);f.seekg(1LL*ioffset*4*(1+9*KP));int id2;f.read((char*)&id2,4);assert(id2==selected);f.seekg(4LL*(width-5)*3*KP,ios::cur);int C[3][KP];f.read((char*)C,sizeof C);assert(f.gcount()==sizeof C);
 ifstream zform("work/form"+to_string(width));F e;while(zform>>e.a>>e.x>>e.y>>e.d)forms.push_back(e);
 vector<vector<int>>env(3);for(int t=0;t<3;t++){int cap=t==0?NN+HH:t==1?HH:NN+2*HH;for(int n=0;n<=cap;n++){int v=INT_MAX;for(int p=0;p<KP;p++)v=min(v,p*n+C[t][p]);env[t].push_back(v);}}
 K.resize((NN+1)*(HH+1));for(int n=0;n<=NN;n++)for(int h=0;h<=HH;h++){int v=min(env[0][n+h]+env[1][h],env[2][n+2*h])/D;for(auto&a:forms)v=min(v,int((a.a+1LL*a.x*n+1LL*a.y*h)/a.d));K[ix(n,h)]=v;}}
void transform(vector<H>& v,int R){int m=pw[R];for(int k=0;k<R;k++){int stride=pw[k];for(int f=0;f<m;f+=10*stride)for(int t=0;t<stride;t++){ auto a=zero();for(int h=0;h<10;h++)a=_mm_add_epi16(a,v[f+t+h*stride].v);
 for(int h=0;h<10;h++){auto& z=v[f+t+h*stride].v;z=_mm_add_epi16(_mm_sub_epi16(a,z),_mm_slli_si128(z,2));}}}}
void test(int c){int l=min(c,width-c),r=width-l;bool left=(l==c);int l0=left?0:r,r0=left?l:0;int nl=pw[l],nr=pw[r];vector<int> ld(names.size()),rd(ld.size());vector<unsigned char> eq(1000000);for(int i=0;i<names.size();i++){for(int j=0;j<l;j++)ld[i]=ld[i]*10+names[i].d[l0+j];for(int j=0;j<r;j++)rd[i]=rd[i]*10+names[i].d[r0+j];}vector<H> a(nr),b(nr);int best=-1,word=-1;for(int x=0;x<nl;x++){for(int t=0;t<nl;t++){int i=x,j=t,h=0;for(int k=0;k<l;k++){h+=(i%10==j%10);i/=10;j/=10;}eq[t]=h;}
 vector<int> price(nr);for(int t=0;t<=l;t++){memset(a.data(),0,16*nr);memset(b.data(),0,16*nr);for(int i=0;i<names.size();i++)if(eq[ld[i]]==t){auto& z=names[i].h?b[rd[i]]:a[rd[i]];z.v=_mm_add_epi16(z.v,_mm_set_epi64x(0,1));}transform(a,r);transform(b,r);
 for(int y=0;y<nr;y++){uint16_t n[8],h[8];_mm_storeu_si128((__m128i*)n,a[y].v);_mm_storeu_si128((__m128i*)h,b[y].v);int z=0;for(int j=0;j<=r;j++)z+=K[ix(n[j],h[j])];price[y]+=z;}}
 for(int y=0;y<nr;y++){int wv=left?x*nr+y:y*nl+x;if(price[y]>best||(price[y]==best&&wv<word)){best=price[y];word=wv;}}}
 cout<<width<<" "<<c<<" "<<word<<" "<<best<<endl;}
int main(int ac,char**av){width=atoi(av[1]);int ix=selected=atoi(av[2]),c=atoi(av[3]);assert(width>=5&&width<=7);line.resize(917);ifstream z("cells.bin",ios::binary);z.seekg(917LL*ix);z.read((char*)line.data(),917);init();if(c>=0){test(c);return 0;}for(int c=width>1?1:0;c<width;c++)test(c);}
