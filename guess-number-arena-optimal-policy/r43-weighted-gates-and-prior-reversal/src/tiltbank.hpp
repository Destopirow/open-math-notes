#pragma once
#include <bits/stdc++.h>
using namespace std;using U=uint64_t; inline int pc(U x){return __builtin_popcountll(x);} inline int ix(U x){return __builtin_ctzll(x);}
struct Q{int code,at;unsigned char n;};struct Bank{vector<Q> q;vector<U> bin;vector<int> mult;};Bank B[10];vector<string>T;U HD,ALL;int N,H,posi[64][10],ranks[10],label[10][512];
int den=1,bonus=1;inline int wt(U m){return den*pc(m)+bonus*pc(m&HD);} inline int stop(U m,int b){return m?max(0,(b+1)*(den+bonus*int(!!(m&HD)))-wt(m)):0;}
vector<U> cells(U m,int w,int id){auto &q=B[w].q[id];vector<U>v;for(int j=0;j<q.n;j++)if(U z=m&B[w].bin[q.at+j])v.push_back(z);return v;}
int K(int mode,int w){return mode<=2?137+mode:w==1?128:126+mode;}
string word(int w,int code){string s=to_string(code/10);return string(w-s.size(),'0')+s;}
void setup(){string s;int f;while(cin>>s>>f){assert(N<61&&(f==1||f==2));for(int j=0;j<int(s.size());j++)posi[N][s[j]-'0']=j+1;if(f==2)HD|=U(1)<<N,H++;N++;T.push_back(s);}ALL=(U(1)<<N)-1;
for(int w=1;w<=9;w++){map<int,int> mp;for(int x=0;x<(1<<(w-1));x++){int h=0,z=0;for(int j=0;j<w;j++)if(x>>j&1)h++;else if(h){int p=1;while(--h>0)p*=10;z+=p;h=0;}label[w][x]=mp.emplace(z,mp.size()).first->second;}}}
int repl[10][64];void observe(int w,int d[],int kmax){for(int i=0;i<N;i++){auto*p=posi[i];int r=0,lis=0,g=0,y=0,gg[10]={},a=0;for(int j=0;j<w;j++){int v=p[d[j]];if(v){y++;int hi=lis&-(1<<v);lis=(lis^(hi&-hi))|(1<<v);}g+=(gg[j]=v==j+1);if(j+1<w&&v&&p[d[j+1]]==v+1)r|=1<<j;}repl[0][i]=y;repl[1][i]=pc(lis);repl[2][i]=label[w][r];if(w==1)repl[3][i]=g;for(int j=1;j<w;j++){a+=gg[j-1];repl[j+2][i]=10*a+g-a;}}}
void build(int w,bool sample=false){assert(w<=8);int L=1;for(int j=0;j<w;j++)L*=10;int d[10]{},km=max(4,w+2);auto &b=B[w];unordered_map<U,int> idx;vector<int>prev;U bins[128]={},arr[64];int used[64];mt19937 rng(937+w);int samples=sample?24000:L;
for(int z0=0;z0<samples;z0++){int z=sample?rng()%L:z0,x=z;for(int j=w-1;j>=0;j--)d[j]=x%10,x/=10;observe(w,d,km);for(int k=0;k<km;k++){int n=0;for(int i=0;i<N;i++){int y=repl[k][i];if(!bins[y])used[n++]=y;bins[y]|=U(1)<<i;}U hash=0x84222325cbf29ce4ULL;for(int j=0;j<n;j++){U a=bins[used[j]];bins[used[j]]=0;arr[j]=a;hash=(hash^a)*1099511628211ULL;}auto it=idx.emplace(hash,-1).first;bool found=false;for(int a=it->second;a>=0;a=prev[a])if(b.q[a].n==n&&equal(arr,arr+n,b.bin.begin()+b.q[a].at)){found=true;b.mult[a]++;break;}if(found)continue;int id=b.q.size();b.mult.push_back(1);b.q.push_back({z*10+k,(int)b.bin.size(),(unsigned char)n});b.bin.insert(b.bin.end(),arr,arr+n);prev.push_back(it->second);it->second=id;ranks[w]=max(ranks[w],n);}}
cerr<<"width "<<w<<" samples "<<samples<<" classes "<<b.q.size()<<" rank "<<ranks[w]<<" bins "<<b.bin.size()<<endl;}
