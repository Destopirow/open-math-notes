#include "paidlib.hpp"
int p10(int n){int s=1;while(n--)s*=10;return s;}
struct Run{int a,b;};using Byte=uint8_t;
int main(int ac,char**av){start();int w=atoi(av[1]),maxv=p10(w);vector<U>seen((maxv+63LL)/64);long long all=0;int pw[10];for(int j=0;j<=w;j++)pw[j]=p10(j);for(int mask=0;mask<1<<(w-1);mask++)if(__builtin_popcount(mask)==5||mask==15||mask==30||mask==60||mask==120||mask==240){
 vector<Run>v;for(int i=0;i<w;){int j=i;while(mask>>j&1)j++;v.push_back({i,j});i=j+1;}
 for(auto&t:T){vector<vector<int>>opts;for(auto[a,b]:v){vector<int>x;if(a==b){for(int j=0;j<10;j++)x.push_back(j*pw[w-1-a]);}else for(int z=0;z+b-a<t.n;z++){int n=0;for(int j=z;j<=z+b-a;j++)n=10*n+(t.t[j]-48);x.push_back(n*pw[w-1-b]);}opts.push_back(x);}
 auto rec=[&](auto&&self,int i,int k)->void{if(i==opts.size()){U bit=1ULL<<(k%64);if(!(seen[k/64]&bit))all++;seen[k/64]|=bit;return;}for(int q:opts[i])self(self,i+1,k+q);};rec(rec,0,0);}}
 cerr<<w<<" candidates "<<all<<endl;
 int left=(w+1)/2,right=w+1-left;int rc[256]{};map<vector<int>,int> type;for(int e=0;e<256;e++){int run=0;vector<int>v;for(int j=0;j<9;j++){if(e>>j&1)run++;else if(run)v.push_back(run),run=0;}sort(v.begin(),v.end());rc[e]=type.emplace(v,type.size()).first->second;}
 auto build=[&](int z){vector<array<Byte,276>>m(p10(z));for(int a=0;a<m.size();a++){int v=a,d[6];for(int j=z;j--;)d[j]=v%10,v/=10;for(int i=0;i<276;i++){int y=0,*p=T[i].p;for(int k=0;k<z-1;k++)y|=(p[d[k]]>=0&&p[d[k+1]]==p[d[k]]+1)<<k;m[a][i]=y;}}return m;};auto L=build(left),R=build(right);
 long long survivors=0,high=0,others=0;int hist[1481]{},best=-1,arg=-1,mu=0;for(int j=0;j<seen.size();j++)for(U b=seen[j];b;b&=b-1){int q=64*j+__builtin_ctzll(b);auto&l=L[q/p10(right-1)],&r=R[q%p10(right)];int h[2][32]{};uint32_t had=0;for(int i=0;i<276;i++){int y=rc[l[i]|(r[i]<<(left-1))];had|=1u<<y;h[0][y]++;h[1][y]+=T[i].w==2;}int ar=__builtin_popcount(had);if(ar<=11){others++;continue;}high++;mu=max(mu,ar);int ub=0;for(auto x=had;x;x&=x-1){int y=__builtin_ctz(x);for(int t=0;t<2;t++)ub+=Ucap[t][5][126][h[t][y]];}hist[ub]++;if(ub>best)best=ub,arg=q;if(ub>=1071)survivors++;}
 cout<<"w "<<w<<" physical "<<maxv<<" exceptions "<<all<<" arity-at-least-12 "<<high<<" below-12-in-scan "<<others<<" maxarity "<<mu<<" best-over-high "<<best<<" arg "<<arg<<" at-least-1071 "<<survivors<<" generic-11 1058\n";for(int i=0;i<=1480;i++)if(hist[i])cout<<"H "<<i<<" "<<hist[i]<<"\n";}
