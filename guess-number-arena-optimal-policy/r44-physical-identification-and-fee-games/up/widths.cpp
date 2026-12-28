#include "kernel.hpp"
// Enumerate first questions; exact equality of answer histograms on the complete weighted posterior.
// Upper rank tables are independent of the observed root histogram. Terminal vectors can be merged
// by one global additive offset, cyclic? No: only uniform coordinate shift, preserving all equalities.
using Hist=vector<pair<int,int>>;
struct Lane {long long phys=0;int maxrank=0,maxcap=-1;int minword=-1,mode=-1;long long atmax=0;map<Hist,long long> histogram;};
struct Cand{int cap,q,m; vector<Mask> g;};array<Lane,4> lan;map<vector<Mask>,Cand>top;int jobw,keep=500;map<pair<int,int>,int>tops;int mincap=-1;Tab *nextTab;int threshold=-1;long long capHist[1024];bool thresholdOnly=false;
void record(int group,int w,int q,int m,long long mult,const vector<Mask>&g){
  Hist hist;int u=0;for(auto x:g){int n=x.count(),h=(x&hd).count();hist.emplace_back(n,h);u+=(*nextTab)[n][h];}sort(hist.begin(),hist.end());auto&v=lan[group];v.phys+=mult;v.maxrank=max(v.maxrank,(int)hist.size());v.histogram[hist]+=mult;if(u>v.maxcap){v.maxcap=u;v.atmax=0;v.minword=q;v.mode=m;}if(u==v.maxcap){v.atmax+=mult;if(make_pair(q,m)<make_pair(v.minword,v.mode))v.minword=q,v.mode=m;}
  capHist[u]+=mult;if(thresholdOnly&&u<threshold)return;if(u<mincap)return;auto it=top.emplace(g,Cand{u,q,m,{}});if(!it.second){auto&c=it.first->second;if(make_pair(q,m)<make_pair(c.q,c.m))c.q=q,c.m=m;}if(!thresholdOnly&&(int)top.size()>2*keep){vector<int>v;for(auto&e:top)v.push_back(e.second.cap);nth_element(v.begin(),v.begin()+keep-1,v.end(),greater<int>());mincap=v[keep-1];for(auto it=top.begin();it!=top.end();)if(it->second.cap<mincap)it=top.erase(it);else ++it;}}
u64 maskhash(const vector<Mask>&g){u64 h=1469598103934665603ull;for(auto x:g)for(auto y:x.a)h=(h^y)*1099511628211ull;return h;}
long long fact[10]={1};void yellowgreen(int w){
 int cnt[10]={};function<void(int,int)>rec=[&](int d,int left){if(d<9){for(int k=0;k<=left;k++){cnt[d]=k;rec(d+1,left-k);}return;}cnt[9]=left;int q=0;long long n=fact[w];for(int i=0;i<10;i++){n/=fact[cnt[i]];for(int k=0;k<cnt[i];k++)q=q*10+i;}record(0,w,q,0,n,partition(w,q,0));};rec(0,w);
 vector<vector<tuple<Mask,int,int>>>opts(w);for(int j=0;j<w;j++){map<Mask,pair<int,int>>g;for(int d=0;d<10;d++){Mask z;for(int i=0;i<N;i++)if(posi[i][d]==j+1)z.put(i);if(z==all)z={};auto a=g.emplace(z,make_pair(d,0));a.first->second.second++;}for(auto[k,v]:g)opts[j].push_back({k,v.first,v.second});}
 function<void(int,int,long long)>green=[&](int j,int q,long long n){if(j==w){for(int m=3;m<max(4,w+2);m++)record(3,w,q,m,n,partition(w,q,m));return;}for(auto[z,d,c]:opts[j])green(j+1,q*10+d,n*c);};green(0,0,1);
}
// Induced digit swap 1<->2 preserves complete posterior, weights. For hist + sums rt, orbit size gives multiplicity.
// Continue only words where 1 precedes 2, i.e. lexicographically first under the global swap. At terminal record both actual words for policy heuristics only if needed; both have equal upper and optimal physical value by conjugation.
int permute(int q,int w){int a=0,f=1;for(int k=0;k<w;k++){int d=q%10;q/=10;if(d==1)d=2;else if(d==2)d=1;a+=d*f;f*=10;}return a;}
struct alignas(32) States{array<unsigned short,192>L{};array<unsigned short,192>R{};};
array<States,10>st;unsigned short match[10][192];unsigned short adj[10][10][192];
void lr(int len,int q,int prev,int orbit,int w){if(len==w){
 for(int m=1;m<=2;m++){array<Mask,64>bin{};vector<Mask>gs;for(int i=0;i<N;i++){int y=m==1?__builtin_popcount(st[len].L[i]):lab[w][st[len].R[i]];bin[y].put(i);}for(Mask x:bin)if(x.nz())gs.push_back(x);sort(gs.begin(),gs.end());record(m,w,q,m,orbit,gs);}
 return;}for(int d=0;d<10;d++){if(orbit==1&&d==2)continue;auto &s=st[len],&t=st[len+1];int bit=len?1<<(len-1):0;for(int i=0;i<N;i++){unsigned l=s.L[i],x=l|match[d][i];t.L[i]=x&~(x-((l<<1)|1));t.R[i]=s.R[i]|(bit&adj[prev][d][i]);}
 lr(len+1,q*10+d,d,orbit==2||d==1?2:1,w);}}
int main(int argc,char**argv){init();safeRanks();int F=158,w=stoi(argv[1]);jobw=w;keep=argc>2?stoi(argv[2]):500;if(argc>3)loadrank(argv[3]);else paidDP=false;if(argc>4){thresholdOnly=true;threshold=stoi(argv[4]);}
 for(int i=0;i<N;i++){string s=T[i];for(char&c:s)if(c=='1')c='2';else if(c=='2')c='1';auto j=find(T,T+N,s)-T;assert(j<N&&weights[i]==weights[j]);for(int a=0;a<10;a++){match[a][i]=posi[i][a]?1<<(posi[i][a]-1):0;for(int b=0;b<10;b++)adj[a][b][i]=(posi[i][a]&&posi[i][a]+1==posi[i][b])?65535:0;}}
 for(int j=1;j<=9;j++)fact[j]=j*fact[j-1];nextTab=&rt(6-fee(w,F),F&~(1<<w));
 yellowgreen(w);lr(0,0,0,1,w); if(argc>3){int r=1;for(int x=1;x<=9;x++)if(!(F>>x&1))r=max(r,rankCap[x]);cout<<"paid_rank_bound "<<r<<" "<<split(4,F,r)[N][H]<<" unobserved_relax "<<rt(6,F)[N][H]<<endl;}
 for(int a=0;a<4;a++){auto&v=lan[a];assert(v.phys==1LL*p10(w)*(a==3?max(1,w-1):1)); cout<<"lane "<<w<<" "<<a<<" "<<v.phys<<" "<<v.maxrank<<" "<<v.histogram.size()<<" "<<v.maxcap<<" "<<v.atmax<<" "<<v.minword<<" "<<v.mode<<"\n";}
 vector<tuple<int,int,int>>out;for(auto&[g,z]:top)out.emplace_back(-z.cap,z.q,z.m);sort(out.begin(),out.end());for(int i=0;i<1024;i++)if(capHist[i])cout<<"cap "<<i<<" "<<capHist[i]<<"\n";if(thresholdOnly)cout<<"gate "<<threshold<<" "<<out.size()<<endl;for(int j=0;j<(thresholdOnly?(int)out.size():min(keep,(int)out.size()));j++){auto[v,q,m]=out[j];cout<<"candidate "<<w<<" "<<q<<" "<<m<<" "<<-v<<"\n";}cerr<<"END "<<N<<" w "<<w<<" maxupper "<<(out.empty()?0:-get<0>(out[0]))<<endl;return 0;}
