#include <algorithm>
#include <array>
#include <iostream>
#include <vector>
#include <string>
#include <map>
#include <set>
#include <climits>
#include <cassert>
using namespace std;
struct Best {long long v=LLONG_MAX,count=0;string q;int tag=0,rank=0,bit=0;};
int main(int argc,char**argv){vector<string>T;vector<int>W,col;string t;int w,c;while(cin>>t>>w>>c){T.push_back(t);W.push_back(w);col.push_back(c);}int N=T.size();assert(N>0&&N<=1024);int total=0,diag=0;for(int s:W){total+=s;diag+=s*s;}
vector<array<int,10>> pos(N);for(int i=0;i<N;i++)for(int j=0;j<(int)T[i].size();j++)pos[i][T[i][j]-'0']=j+1;
for(int L=1;L<=6;L++){array<vector<Best>,4>best;for(auto &b:best)b.resize(total+1);unsigned long long nact[4]={};vector<int>red(1<<max(0,L-1));map<int,int>rmap;for(int u=0;u<(int)red.size();u++){int n=0,code=0;for(int i=0;i<L;i++){if((u>>i)&1)n++;else if(n){int h=1;while(--n)h*=10;code+=h;n=0;}}if(!rmap.count(code)){int id=rmap.size();rmap[code]=id;}red[u]=rmap[code];}
int d[10]={};unsigned char Y[1024],yb[85];int bins[85][2]={};string s(L,'0');
auto submit=[&](int f,int tag,long long multiplicity){int n=0,e=0;long long v=-diag;for(int i=0;i<N;i++){int h=Y[i];if(!(bins[h][0]+bins[h][1]))yb[n++]=h;bins[h][col[i]]+=W[i];}for(int j=0;j<n;j++){int h=yb[j],a=bins[h][0],b=bins[h][1];e+=min(a,b);v+=(a+b)*(a+b);bins[h][0]=bins[h][1]=0;}nact[f]+=multiplicity;auto &u=best[f][e];if(v<u.v){u.v=v;u.count=0;u.q=s;u.tag=tag;u.rank=n;}u.count+=v==u.v?multiplicity:0;};
int full=1;for(int j=0;j<L;j++)full*=10;for(int x=0;x<full;x++){int z=x;for(int j=L-1;j>=0;j--){d[j]=z%10;s[j]='0'+d[j];z/=10;}
for(int i=0;i<N;i++){int a=0;for(int j=1;j<L;j++){int h=pos[i][d[j-1]];if(h&&pos[i][d[j]]==h+1)a|=1<<(j-1);}Y[i]=red[a];}submit(2,139,1);
for(int i=0;i<N;i++){int a=0;for(int j=0;j<L;j++){int h=pos[i][d[j]];if(h){int b=a&-(1<<h);a=(a^(b&-b))|1<<h;}}Y[i]=__builtin_popcount((unsigned)a);}submit(1,138,1);
bool ordered=true;for(int j=1;j<L;j++)ordered&=d[j]>=d[j-1];if(ordered){int mult=1;for(int j=2;j<=L;j++)mult*=j;for(int i=0;i<L;){int j=i+1;while(j<L&&d[j]==d[i])j++;for(int k=2;k<=j-i;k++)mult/=k;i=j;}for(int i=0;i<N;i++){int a=0;for(int j=0;j<L;j++)a+=pos[i][d[j]]!=0;Y[i]=a;}submit(0,137,mult);}}
vector<vector<pair<int,int>>> columns(L);for(int j=0;j<L;j++){vector<string>seen;for(int a=0;a<10;a++){string g;for(auto &p:pos)g+=p[a]==j+1?'1':'0';if(g.find('1')==string::npos||g.find('0')==string::npos)g="constant";auto it=find(seen.begin(),seen.end(),g);if(it==seen.end()){seen.push_back(g);columns[j].push_back({a,1});}else columns[j][it-seen.begin()].second++;}}
for(int cut=(L==1?0:1);cut<L;cut++){auto go=[&](auto&&go,int j,int mult)->void{if(j==L){for(int i=0;i<N;i++){int a=0;for(int k=0;k<L;k++)if(pos[i][d[k]]==k+1)a+=k<cut?10:1;Y[i]=a;}submit(3,128+cut,mult);return;}for(auto [a,m]:columns[j]){s[j]='0'+a;d[j]=a;go(go,j+1,mult*m);}};go(go,0,1);}
for(int f=0;f<4;f++){assert(nact[f]==(unsigned long long)full*(f==3?max(1,L-1):1));for(int e=0;e<=total;e++){auto &b=best[f][e];if(b.count)cout<<L<<" "<<f<<" "<<e<<" "<<b.v<<" "<<b.count<<" "<<b.tag<<" "<<b.q<<" "<<b.rank<<"\n";}cerr<<"W "<<L<<" family "<<f<<" physical "<<nact[f]<<"\n";}}}
