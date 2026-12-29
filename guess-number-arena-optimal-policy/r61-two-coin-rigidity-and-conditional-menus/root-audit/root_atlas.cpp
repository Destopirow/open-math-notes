#include <bits/stdc++.h>
using namespace std;
int main(){int n,m;cin>>n>>m;vector<string>T(n);vector<int>wt(n),old(n),big(n);
for(int i=0;i<n;i++)cin>>T[i]>>wt[i]>>old[i]>>big[i];
vector<vector<int>>at(m,vector<int>(n)),b=at;vector<int>ns(m);
for(int d=0;d<m;d++){cin>>ns[d];for(int i=0;i<n;i++)cin>>at[d][i]>>b[d][i];}
map<int,array<int,4>>dist;array<int,4>top{},count{},common{};array<string,4>best{};array<int,4>bk{};
for(int num=0;num<10000;num++){string q=to_string(num);q=string(4-q.size(),'0')+q;
for(int k:{129,130,131,137,138,139}){vector<int>v(n);map<int,int>ren;int nr=0;vector<set<int>>row,rev(40);
for(int i=0;i<n;i++){int z=0;auto&t=T[i];if(k<137){for(int j=0;j<4;j++)if(q[j]==t[j])z+=j<k-128?10:1;}else if(k==137){for(char c:q)z+=t.find(c)!=string::npos;}else if(k==138){int dp[5][10]={};for(int j=1;j<=4;j++)for(int l=1;l<=t.size();l++)dp[j][l]=q[j-1]==t[l-1]?dp[j-1][l-1]+1:max(dp[j-1][l],dp[j][l-1]);z=dp[4][t.size()];}else{for(int l=4;l>=2;l--){int r=0;for(int j=0;j+l<=4;j++)r+=t.find(q.substr(j,l))!=string::npos;z=5*z+r;}}
if(!ren.count(z)){ren[z]=nr++;row.emplace_back();}v[i]=ren[z];row[v[i]].insert(old[i]);if(big[i])rev[old[i]].insert(v[i]);}
bool mix=false,split=false;for(auto&s:row)mix|=s.size()>1;for(auto&s:rev)split|=s.size()>1;
vector<int>score(nr);int cm=0;
for(int d=0;d<m;d++){vector<int>tot(nr*ns[d]),mw(tot.size()),rem(tot.size()),rscore(nr);
for(int i=0;i<n;i++){int u=v[i]*ns[d]+at[d][i];tot[u]+=wt[i];mw[u]=max(mw[u],wt[i]);rem[u]=b[d][i];}
for(int y=0;y<nr;y++){for(int j=0;j<ns[d];j++){int u=y*ns[d]+j;rscore[y]+=max(0,(rem[u]+1)*mw[u]-tot[u]);}score[y]=max(score[y],rscore[y]);}
cm=max(cm,accumulate(rscore.begin(),rscore.end(),0));}
int s=accumulate(score.begin(),score.end(),0);bool ok[]={true,mix,split,mix&&split};
for(int j=0;j<4;j++)if(ok[j]){dist[s][j]++;if(s>top[j]){top[j]=s;count[j]=0;best[j]=q;bk[j]=k;common[j]=cm;}if(s==top[j])count[j]++;}
}}
for(int i=0;i<4;i++)cout<<"best "<<i<<" "<<top[i]<<" "<<count[i]<<" "<<bk[i]<<" "<<best[i]<<" "<<common[i]<<"\n";for(auto&[s,a]:dist){cout<<s;for(int x:a)cout<<" "<<x;cout<<"\n";}}
