#include <bits/stdc++.h>
using namespace std;
using M=unsigned long long;int N,h,idx[64][10],adj[64][10],wgt[64];string t[64];M H=0,ALL=0;
struct Act{array<M,48> g{};int n=0,w=0,m=0,q=0;}; vector<Act> bank[7];
int pc(M s){return __builtin_popcountll(s);}int W(M s){return pc(s)+pc(s&H);}int stop(M s,int b){return s?max(0,(1+bool(s&H))*(b+1)-W(s)):0;}
void init(){int w;string s;while(cin>>s>>w){assert(N<64&&(w==1||w==2));t[N]=s;wgt[N]=w;ALL|=1ull<<N;if(w==2)H|=1ull<<N;fill(idx[N],idx[N]+10,-1);for(int j=0;j<(int)s.size();j++){int d=s[j]-48;idx[N][d]=j;if(j)adj[N][s[j-1]-48]|=1<<d;}N++;}}
struct Hash{size_t operator()(const vector<M>&v)const{size_t z=0;for(M x:v)z=(z^x)*11995408973635179863ull;return z;}};
int rc[10][256];void labels(){for(int w=1;w<=9;w++){map<vector<int>,int>mp;for(int s=0;s<1<<(w-1);s++){int r=0;vector<int>v;for(int j=0;j<w;j++){if((s>>j)&1)r++;else if(r)v.push_back(r),r=0;}sort(v.begin(),v.end());rc[w][s]=mp.emplace(v,mp.size()).first->second;}}}
struct Row{int g[64]{},r[64]{},y[64]{},l[64]{};};
ofstream dictmap;void build(int w){unordered_map<vector<M>,int,Hash>seen;int digs[10]{};M bins[100]{};int nz[64];
auto rec=[&](auto&&me,int j,int q,const Row&cur)->void{
 if(j<w){for(int d=0;d<10;d++){Row next;digs[j]=d;for(int i=0;i<N;i++){int p=idx[i][d];next.g[i]=cur.g[i]|((p==j)<<j);next.r[i]=cur.r[i]|((j>0 && (adj[i][digs[j-1]]>>d&1))<<(j?j-1:0));next.y[i]=cur.y[i]+(p>=0);int s=cur.l[i];if(p>=0){int hi=s&-(1<<p);s=(s^(hi&-hi))|1<<p;}next.l[i]=s;}me(me,j+1,10*q+d,next);}return;}
 for(int m=0;m<max(4,w+2);m++){int k=0;int cut=(1<<max(0,m-2))-1;for(int i=0;i<N;i++){int v=m==0?cur.y[i]:m==1?__builtin_popcount(cur.l[i]):m==2?rc[w][cur.r[i]]:10*__builtin_popcount(cur.g[i]&cut)+__builtin_popcount(cur.g[i]&~cut);if(!bins[v])nz[k++]=v;bins[v]|=1ull<<i;}vector<M>v;for(int a=0;a<k;a++){v.push_back(bins[nz[a]]);bins[nz[a]]=0;}if(k<2){int id=-1;dictmap.write((char*)&id,4);continue;} // first-observed-cell order is canonical
 auto [it,ok]=seen.emplace(v,bank[w].size());int id=it->second;dictmap.write((char*)&id,4);if(ok){Act a;a.w=w;a.m=m;a.q=q;a.n=k;copy(v.begin(),v.end(),a.g.begin());bank[w].push_back(a);}}
};rec(rec,0,0,Row{});cerr<<w<<" "<<bank[w].size()<<endl;}
void save(string p){ofstream out(p,ios::binary);for(int w=1;w<=6;w++)for(auto &a:bank[w]){int h[]={w,a.m,a.q,a.n};out.write((char*)h,sizeof h);out.write((char*)a.g.data(),8*a.n);}}
void load(string p){ifstream in(p,ios::binary);assert(in);int h[4];while(in.read((char*)h,sizeof h)){Act a;a.w=h[0];a.m=h[1];a.q=h[2];a.n=h[3];assert(a.n<=N);in.read((char*)a.g.data(),8*a.n);bank[a.w].push_back(a);}}
int main(int ac,char**av){init();labels();dictmap.open(string(av[1])+".idx",ios::binary);assert(dictmap);for(int w=1;w<=6;w++)build(w);save(av[1]);return 0;}
