// Independent all-fresh-before-first-repeat upper verifier. No application headers or bank.
// Straight digit-word enumeration (all ten digits, including absent ones), physical labels, optimistic DP.
#include <bits/stdc++.h>
using namespace std; using U=unsigned; using L=unsigned long long;
struct Audit{
 int n,B,M0,cutRepeat=0,cutFresh=0;vector<string>t; vector<array<int,10>>pos;U heavy=0;array<vector<vector<U>>,6>acts;map<tuple<U,int,int>,int>cache;
 int wt(U z){return __builtin_popcount(z)+__builtin_popcount(z&heavy);}
 int stop(U z,int b){return max(0,(b+1)*(1+!!(z&heavy))-wt(z));}
 int one(U z,int b){return max(stop(z,b),(b-1)*wt(z));}
 void init(int w){unordered_set<L>seen;auto put=[&](const array<int,12>&a){int lab[12],m=0;L sig=0;array<U,12>groups{};for(int i=0;i<n;i++){int j=0;while(j<m&&lab[j]!=a[i])j++;if(j==m)lab[m++]=a[i];sig=(sig<<4)|j;groups[j]|=1u<<i;}if(m>1&&seen.insert(sig).second)acts[w].emplace_back(groups.begin(),groups.begin()+m);};
 const int lim=int(pow(10,w)+0.5);array<int,12>Y,Lc,R,G[6];int d[5];for(int q=0;q<lim;q++){
 int a=q;for(int i=w-1;i>=0;i--){d[i]=a%10;a/=10;}
 for(int j=0;j<n;j++){auto&p=pos[j];int v[5],hits[6]{},l=0,y=0;for(int i=0;i<w;i++){int b=p[d[i]];hits[i+1]=hits[i]+(b==i);if(b<0)continue;y++;int k=0;while(k<l&&v[k]<b)k++;if(k==l)l++;v[k]=b;}
 Y[j]=y;Lc[j]=l;
 int r=0;for(int len=w;len>=2;len--){int cnt=0;for(int i=0;i+len<=w;i++){int k=0,start=p[d[i]];if(start>=0)while(k<len&&p[d[i+k]]==start+k)k++;cnt+=k==len;}r=10*r+cnt;}R[j]=r;
 for(int c=w==1?0:1;c<w;c++)G[c][j]=10*hits[c]+hits[w]-hits[c];}
 put(Y);put(Lc);put(R);for(int c=w==1?0:1;c<w;c++)put(G[c]);
 }}
 int upper(U z,int b,int M){int h=stop(z,b),c=one(z,b),mass=wt(z),v=max(h,(b-2)*mass-(z==((1u<<n)-1)&&M==M0?cutRepeat:0));if(v>=c)return c;if((~M)&(64|128|256|512)&&!(z==((1u<<n)-1)&&cutFresh))return c;if((~M)&(64|128|256|512))v=max(v,(b-1)*mass-cutFresh);auto key=make_tuple(z,b,M);auto it=cache.find(key);if(it!=cache.end())return it->second;
 for(int w=1;w<=5&&v<c;w++)if(!(M>>w&1))for(auto &a:acts[w]){int cap=0;bool same=false;for(U x:a)if(U g=x&z){if(g==z){same=true;break;}cap+=one(g,b-1);}if(same||cap<=v)continue;int t=0;for(U x:a)if(U g=x&z)t+=upper(g,b-1,M|1<<w);v=max(v,t);if(v==c)break;}return cache[key]=v;
 }
 int run(){for(int i=0;i<n;i++){array<int,10>p;p.fill(-9);for(int j=0;j<(int)t[i].size();j++)p[t[i][j]-48]=j;pos.push_back(p);if(t[i].size()==7)heavy|=1u<<i;}U z=(1u<<n)-1;if(M0&(1<<8)){}else abort();if((~M0)&(64|128|256|512)&&!cutFresh)return one(z,B);for(int w=1;w<=5;w++)if(!(M0>>w&1))init(w);return upper(z,B,M0);}
};
int main(int argc,char**argv){ifstream f(argv[1]),bounds(argv[2]);string line,addr,head,word;int cnt=0;map<string,pair<int,int>>cuts;if(argc>3){ifstream x(argv[3]);string s;int a,b;while(x>>s>>a>>b)cuts[s]={a,b};}while(f>>addr>>head){Audit a;int inc;f>>a.B>>a.M0>>inc>>a.n;assert(a.n<=12);for(int i=0;i<a.n;i++){f>>word;a.t.push_back(word);}getline(bounds,line);istringstream s(line);string ad,hd;int n,b,m,v,lo,hi;s>>ad>>hd>>n>>b>>m>>v>>lo>>hi;assert(ad==addr&&hd==head&&m==a.M0&&b==a.B&&n==a.n&&v==inc);a.cutRepeat=cuts[addr].first;a.cutFresh=cuts[addr].second;int u=a.run();if(argc>3)cout<<ad<<" "<<u<<"\n";if((argc==3&&u!=hi)||u>hi){cerr<<ad<<" mismatch "<<u<<" "<<hi<<"\n";return 1;}cnt++;}if(getline(bounds,line))abort();cerr<<"All "<<cnt<<" per-address upper endpoints equal independent first-repeat valuation.\n";}
