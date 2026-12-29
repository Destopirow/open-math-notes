#include <bits/stdc++.h>
using namespace std;int id[150],iw[150],idx[150][10],adj[150][10],N,d[10],rc[10][256];
struct Row{unsigned char g[150]{},r[150]{},y[150]{};unsigned short l[150]{};};
int main(int ac,char**av){string old=av[1],s;int cut=atoi(av[2]),h;vector<pair<string,int>>t;while(cin>>s>>h)t.push_back({s,h});map<int,vector<string>>g;for(auto&[z,v]:t){int a=0,b=0;for(int j=0;j<int(old.size());j++)if(j<int(z.size())&&z[j]==old[j])(j<cut?a:b)++;g[10*a+b].push_back(z);}vector<pair<int,string>>names;for(int i=0;i<(int)t.size();i++)for(auto&[k,v]:g)if(i<int(v.size()))names.push_back({k,v[i]});for(auto&[k,z]:names){id[N]=k;fill(idx[N],idx[N]+10,-1);for(int j=0;j<int(z.size());j++){int v=z[j]-48;idx[N][v]=j;if(j)adj[N][z[j-1]-48]|=1<<v;}N++;}
 for(int w=1;w<=6;w++){map<vector<int>,int> mp;for(int s=0;s<1<<(w-1);s++){vector<int>v;int n=0;for(int j=0;j<w;j++){if(s>>j&1)n++;else if(n)v.push_back(n),n=0;}sort(v.begin(),v.end());rc[w][s]=mp.emplace(v,mp.size()).first->second;}
 auto rec=[&](auto&&self,int j,int q,const Row&cur)->void{if(j<w){for(int v=0;v<10;v++){d[j]=v;Row next;for(int i=0;i<N;i++){int p=idx[i][v];next.g[i]=cur.g[i]|((p==j)<<j);next.r[i]=cur.r[i]|((j&&(adj[i][d[j-1]]>>v&1))<<(j?j-1:0));next.y[i]=cur.y[i]+(p>=0);int z=cur.l[i];if(p>=0){int u=z&-(1<<p);z=(z^(u&-u))|1<<p;}next.l[i]=z;}self(self,j+1,q*10+v,next);}return;}
 for(int m=0;m<max(4,w+2);m++){int f[100]{},rev[100]{},c=(1<<max(0,m-2))-1;bool ok=true;for(int i=0;i<N;i++){
 int a=id[i]+1,b=1+(m==0?cur.y[i]:m==1?__builtin_popcount(cur.l[i]):m==2?rc[w][cur.r[i]]:10*__builtin_popcount(cur.g[i]&c)+__builtin_popcount(cur.g[i]&~c));if((f[a]&&f[a]!=b)||(rev[b]&&rev[b]!=a)){ok=false;break;}f[a]=b;rev[b]=a;}
 if(ok)cout<<w<<" "<<m<<" "<<setw(w)<<setfill('0')<<q<<"\n";}
 };rec(rec,0,0,Row{});}
}
