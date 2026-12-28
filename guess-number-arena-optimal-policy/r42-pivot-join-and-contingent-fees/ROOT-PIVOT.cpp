#include <bits/stdc++.h>
using namespace std;
// Independent 4+6 shared-digit pivot; keys use direct contiguous link-mask window sums.
constexpr int N=68;
struct Half {array<int,N> v; array<unsigned char,N> edge; uint64_t mul;};
bool E[10][10][N];int pow10[10], val[256], lead[256],trail[256],crossv[9][9];
vector<Half> H[2][10];
int dig[10];
void half(int z,int w) {
 for(int pivot=0;pivot<10;pivot++){
  map<array<int,N>,size_t> index;
  int W=pow10[w-1];
  for(int q=0;q<W;q++){
   int v=q;
   if(z==0){dig[w-1]=pivot;for(int i=w-2;i>=0;i--){dig[i]=v%10;v/=10;}}
   else {dig[0]=pivot;for(int i=w-1;i>=1;i--){dig[i]=v%10;v/=10;}}
   Half a{}; array<int,N> key{};
   for(int j=0;j<N;j++){
    unsigned m=0;for(int i=0;i<w-1;i++) m|=unsigned(E[dig[i]][dig[i+1]][j])<<i;
    a.v[j]=val[m];
    if(z==1) a.edge[j]=lead[m];
    else {unsigned k=m;int n=0;for(int i=w-2;i>=0 && (k>>i&1);i--)n++;a.edge[j]=n;}
   }
   int base=a.v[0];for(int j=0;j<N;j++){a.v[j]-=base;key[j]=a.v[j]*16+a.edge[j];}a.mul=1;
   auto [it,ins]=index.emplace(key,H[z][pivot].size());
   if(ins)H[z][pivot].push_back(a);else H[z][pivot][it->second].mul++;
  }
 }
}
int main(int argc,char**argv){
 string t[N];int wt;for(int i=0;i<N;i++){cin>>t[i]>>wt;assert(wt==1);}
 for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(int i=0;i<N;i++)E[a][b][i]=t[i].find(string{char('0'+a),char('0'+b)})!=string::npos;
 pow10[0]=1;for(int i=1;i<10;i++)pow10[i]=10*pow10[i-1];
 for(unsigned m=0;m<256;m++){for(int n=1;n<=8;n++)for(int k=0;k<=8-n;k++)if(((m>>k)&((1u<<n)-1))==((1u<<n)-1))val[m]+=pow10[n-1];while(lead[m]<8&&(m>>lead[m]&1))lead[m]++;}
 for(int a=0;a<=8;a++)for(int b=0;b<=8-a;b++)crossv[a][b]=10LL*(pow10[a]-1)*(pow10[b]-1)/81;
 int w=argc>1?atoi(argv[1]):9; int l=argc>2?atoi(argv[2]):4;int r=w+1-l;assert(l>=1&&r>=1&&w<=9);
 half(0,l);half(1,r);
 uint64_t hist[69]{},pairs=0,mass=0;
 map<string,uint64_t> high;
 // Exact rank via small linear dictionary; canonical labels in target order.
 for(int d=0;d<10;d++)for(const auto &x:H[0][d])for(const auto &y:H[1][d]){
  int keys[N],rank=0;unsigned char labels[N];
  for(int j=0;j<N;j++){
   int value=x.v[j]+y.v[j]+crossv[x.edge[j]][y.edge[j]],k=0;
   for(;k<rank&&keys[k]!=value;k++);if(k==rank)keys[rank++]=value;labels[j]=k;
  }
  auto mult=x.mul*y.mul;mass+=mult;hist[rank]+=mult;pairs++;
  if(rank>=12)high[string((char*)labels,N)]+=mult;
 }
 cout<<"width "<<w<<" split "<<l<<"+"<<r<<" pairs "<<pairs<<" words "<<mass<<" high "<<high.size()<<"\n";
 assert(mass==uint64_t(pow10[w]));
 for(int j=0;j<=68;j++)if(hist[j])cout<<"rank "<<j<<" "<<hist[j]<<"\n";
 // A byte-independent canonical check of all compressed high-rank partition multiplicities.
 if(argc>3){
  ifstream f(argv[3],ios::binary);assert(f);
  map<string,uint64_t> check;int32_t repr,n;string key(N,'\0');
  while(f.read((char*)&repr,4)){assert(f.read((char*)&n,4));assert(f.read(key.data(),N));assert(n>0);check[key]+=n;}
  assert(check==high);cout<<"all high partition multiplicities identical "<<high.size()<<"\n";
 }
}
