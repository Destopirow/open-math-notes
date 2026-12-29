#include <bits/stdc++.h>
using namespace std;const int L=96;int N,W,heavy[L],pos[L][10],adj[L][10],rc[10][256],rankw[7],smw[7],hhead[7]; int bmax;string ts[L];struct Row{unsigned char y[L]{},r[L]{},g[L]{};unsigned short l[L]{};};
void enumerate(int w,int pass){int digs[10]{}; auto rec=[&](auto&&go,int j,Row&cur)->void{if(j<w){for(int d=0;d<10;d++){Row n;digs[j]=d;for(int i=0;i<N;i++){int p=pos[i][d];n.y[i]=cur.y[i]+(p>=0);n.r[i]=cur.r[i]|((j>0&&(adj[i][digs[j-1]]>>d&1))<<max(0,j-1));n.g[i]=cur.g[i]|((p==j)<<j);int s=cur.l[i];if(p>=0){int h=s&-(1<<p);s=(s^(h&-h))|(1<<p);}n.l[i]=s;}go(go,j+1,n);}return;}
 for(int k=0;k<max(4,w+2);k++){int n[80]{},h[80]{},seen[40],a=0,cut=(1<<max(0,k-2))-1;for(int i=0;i<N;i++){int y=k==0?cur.y[i]:k==1?__builtin_popcount(cur.l[i]):k==2?rc[w][cur.r[i]]:10*__builtin_popcount(cur.g[i]&cut)+__builtin_popcount(cur.g[i]&~cut);if(!n[y])seen[a++]=y;n[y]++;h[y]+=heavy[i];}rankw[w]=max(rankw[w],a);int sing=0,upper=0,r=0;
 if(pass)for(int v=1;v<=6;v++)if(v!=w&&v!=5)r=max(r,rankw[v]);
 for(int z=0;z<a;z++){int y=seen[z],m=n[y]+h[y];if(n[y]==1)sing+=m,upper+=5*m;else if(pass)upper+=3*m+(n[y]<=r?m:min(m,r-1+min(h[y],r-1)));}smw[w]=max(smw[w],sing);if(pass)hhead[w]=max(hhead[w],upper);}
 };Row row;rec(rec,0,row);}
int main(){int h;string t;while(cin>>t>>h){assert(N<L);ts[N]=t;W+=h;heavy[N]=h-1;fill(pos[N],pos[N]+10,-1);for(int j=0;j<(int)t.size();j++){pos[N][t[j]-48]=j;if(j)adj[N][t[j-1]-48]|=1<<(t[j]-48);}N++;}
for(int w=1;w<=6;w++){map<vector<int>,int>d;for(int m=0;m<1<<(w-1);m++){int u=0;vector<int>v;for(int j=0;j<w;j++){if(m>>j&1)u++;else if(u)v.push_back(u),u=0;}sort(v.begin(),v.end());rc[w][m]=d.emplace(v,d.size()).first->second;}}
for(int w=1;w<=6;w++)if(w!=5)enumerate(w,0);for(int w=1;w<=6;w++)if(w!=5)enumerate(w,1);int up=4*W;for(int w:{1,2,3,4,6}){int u=min(4*W+smw[w],hhead[w]);up=max(up,u);cout<<w<<" "<<rankw[w]<<" "<<smw[w]<<" "<<hhead[w]<<" "<<u<<"\n";}cout<<"upper "<<up<<"\n";}
