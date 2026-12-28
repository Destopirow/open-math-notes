// Independent enumeration: LCS via target-position bitset recurrence; red via the full factor-count vector.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>
using namespace std;using U=uint64_t;using A=array<int,8>;int pc(U x){return __builtin_popcountll(x);}struct T{int m[10]={},p[10]={},w;};vector<T>C;int N,H;int rankv[7];U heavy;
A replies(const T&t,const string&q){int w=q.size(),y=0,g=0,l=0,r=0;int al[9]={},adj[8]={};for(int j=0;j<w;j++){int d=q[j]-'0';y+=t.m[d]!=0;al[j]=t.p[d]==j+1;g+=al[j];int z=l|t.m[d];l=z&~(z-((l<<1)|1));if(j+1<w)adj[j]=t.p[d]>0&&t.p[q[j+1]-'0']==t.p[d]+1;}for(int n=w;n>=2;n--){int a=0;for(int i=0;i+n<=w;i++){bool match=true;for(int j=i;j<i+n-1;j++)match&=adj[j];a+=match;}r=r*10+a;} // each component <=9
// use a compact red class index (a direct factor-vector bijection, not hash truncation)
static map<int,int> ids;auto it=ids.emplace(r,ids.size()).first;assert(it->second<128);A a={y,pc(l),it->second,0,0,0,0,0};if(w==1)a[3]=g;else{int cut=0;for(int j=1;j<w;j++){cut+=al[j-1];a[j+2]=10*cut+g-cut;}}return a;}
using Part=vector<U>;vector<Part> group(const string&q){int w=q.size(),K=w==1?4:w+2;U g[8][128]={};for(int i=0;i<N;i++){A a=replies(C[i],q);for(int k=0;k<K;k++)g[k][a[k]]|=U(1)<<i;}vector<Part> res(K);for(int k=0;k<K;k++)for(U b:g[k])if(b)res[k].push_back(b);return res;}
string word(int k,int w){string q(w,'0');for(int j=w-1;j>=0;--j)q[j]+=k%10,k/=10;return q;}
using Table=vector<vector<int>>;map<pair<int,int>,Table> cache;Table empty(){return Table(N+1,vector<int>(H+1));}
Table convolve(const Table&a,const Table&b){auto c=empty();for(int n=0;n<=N;n++)for(int h=0;h<=min(H,n);h++)for(int x=0;x<=n;x++)for(int j=max(0,h-(n-x));j<=min(h,x);j++)c[n][h]=max(c[n][h],a[x][j]+b[n-x][h-j]);return c;}
const Table& solve(int b,int M){auto key=make_pair(b,M);if(cache.count(key))return cache.at(key);auto t=empty();for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)t[n][h]=max({0,(b+1)*(1+(h>0))-n-h,(b-2)*(n+h)});if(b>1)for(int w=1;w<=4;w++)if(M>>w&1){auto child=solve(b-1,M^(1<<w)),q=child;for(int k=1;k<rankv[w];k++)q=convolve(q,child);for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)t[n][h]=max(t[n][h],q[n][h]);}return cache.emplace(key,move(t)).first->second;}
int main(int argc,char**argv){string s;int w;while(cin>>s>>w){T t;t.w=w;for(int j=0;j<(int)s.size();j++)t.m[s[j]-'0']=1<<j,t.p[s[j]-'0']=j+1;if(w==2)heavy|=U(1)<<C.size(),H++;C.push_back(t);}N=C.size();assert(N==8||N==48||N==49);if(N==8){for(int w:{1,2,3,6}){int L=1;for(int j=0;j<w;j++)L*=10;set<Part> parts;int cap=0;for(int k=0;k<L;k++){for(auto p:group(word(k,w))){sort(p.begin(),p.end());if(!parts.insert(p).second)continue;int u=0;for(U a:p){int n=pc(a),m=n+pc(a&heavy),hi=(a&heavy)?2:1;u+=n==1?4*hi:max(3*m,5*hi-m);}cap=max(cap,u);}}cout<<"wide8 "<<w<<" "<<parts.size()<<" "<<cap<<endl;}return 0;}
for(int w=1;w<=4;w++){int L=1;for(int j=0;j<w;j++)L*=10;for(int k=0;k<L;k++)for(auto&p:group(word(k,w)))rankv[w]=max(rankv[w],(int)p.size());cout<<"rank "<<w<<" "<<rankv[w]<<endl;}
const auto &cap=solve(5,30);int floor=stoi(argv[1]);int bymode[8]={};map<Part,int> seen;for(int k=0;k<1000000;k++){auto ps=group(word(k,6));for(int j=0;j<8;j++){auto&p=ps[j];int u=0;for(U a:p)u+=cap[pc(a)][pc(a&heavy)];if(u<floor)continue;sort(p.begin(),p.end());int id=k*10+j;int cls=seen.emplace(p,id).first->second;bymode[j]++;cout<<id<<" "<<cls<<" "<<u<<"\n";}}cerr<<"classes "<<seen.size()<<" counts";for(int j:bymode)cerr<<" "<<j;cerr<<endl;}
