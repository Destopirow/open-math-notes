#include "catalog.cpp"
#include "weighted.h"
// Universal complete width-9 RED scan via matching 5-letter halves. All targets share length 9 and omit 9.
using Pat=array<unsigned char,80>;
using Mask=unsigned __int128;
int cnt(Mask a){return __builtin_popcountll((uint64_t)a)+__builtin_popcountll((uint64_t)(a>>64));}
struct Half{Pat edge; Mask n0,n1;int x;};int main(int ac,char**av){ S s(av[1]);assert(s.n==77&&!s.H.sz());s.fresh();WE we(s);int ub[78];for(int n=0;n<=77;n++)ub[n]=we.dp(3,46)[n][0];
int rows[256];map<V,int>ids;for(int b=0;b<256;b++){V runs;int r=0;for(int i=0;i<=8;i++)if((b>>i)&1)r++;else if(r)runs.push_back(r),r=0;sort(runs.begin(),runs.end());rows[b]=ids.emplace(runs,ids.size()).first->second;}assert(ids.size()==30);
vector<Half>B[2][10];set<Pat>seen[2][10];int digits[5];for(int x=0;x<100000;x++){int m=x;for(int j=5;j--;){digits[j]=m%10;m/=10;}Pat p{};Mask m0=0,m1=0;for(int i=0;i<77;i++){auto&t=s.T[i];assert(t.n==9&&t.p[9]<0);for(int j=0;j<4;j++){int f=t.p[digits[j]];p[i]|=(f>=0&&f+1==t.p[digits[j+1]])<<j;}Mask d=Mask(1)<<i;if(!p[i])m0|=d;else if(!(p[i]&(p[i]-1)))m1|=d;}for(int side=0;side<2;side++){int mid=digits[side?0:4];if(seen[side][mid].insert(p).second)B[side][mid].push_back({p,m0,m1,x});}}
long long pairs=0;for(int d=0;d<10;d++){int n=B[0][d].size(),m=B[1][d].size();cout<<"H "<<d<<" "<<n<<" "<<m<<" "<<(1LL*n*m)<<endl;pairs+=1LL*n*m;}cerr<<"pairs="<<pairs<<endl;if(ac<3)return 0;
int limit=atoi(av[2]);int F[31][78]{};for(int k=1;k<=30;k++)for(int n=0;n<=77;n++){F[k][n]=ub[n];for(int j=0;j<n;j++)F[k][n]=max(F[k][n],F[k-1][n-j]+ub[j]);}int cut[78][78]{};for(int i=0;i<=77;i++)for(int j=0;i+j<=77;j++)cut[i][j]=ub[i]+ub[j]+F[28][77-i-j];
long long colored=0,passed=0,all=0;int maxv=0;map<pair<int,int>,long long> hist;ofstream surv("work/red.surv");for(int d=0;d<10;d++){for(auto&l:B[0][d])for(auto&r:B[1][d]){all++;int n0=cnt(l.n0&r.n0),n1=cnt((l.n0&r.n1)|(l.n1&r.n0));if(cut[n0][n1]<limit)continue;colored++;int h[30]{};for(int i=0;i<77;i++)h[rows[l.edge[i]+16*r.edge[i]]]++;int v=0,k=0;for(int a:h)if(a){k++;v+=ub[a];}maxv=max(v,maxv);if(v>=limit){passed++;string q=to_string(100000+l.x).substr(1)+to_string(110000+r.x%10000).substr(2);surv<<139<<" "<<q<<" "<<v<<"\n";hist[{k,v}]++;}}
cerr<<"central "<<d<<" "<<all<<" detail "<<colored<<" pass "<<passed<<" max "<<maxv<<endl;}cout<<"T "<<all<<" "<<colored<<" "<<passed<<" "<<limit<<" "<<maxv<<endl;for(auto [key,n]:hist)cout<<"D "<<key.first<<" "<<key.second<<" "<<n<<"\n";}
