// Count all literal seven-digit red spellings of a supplied partition or its 1/2 image.
// Prefix-comparison filters use one fixed representative from each class before the full 105-name test.
#include <bits/stdc++.h>
using namespace std;vector<string>t;vector<int> h;int n,Q;unsigned char linkv[10][10][192],st[8][192],label[64];
vector<int> row(int q){int d[7];for(int j=6;j>=0;j--){d[j]=q%10;q/=10;}vector<int>v(n);for(int i=0;i<n;i++){int m=0;for(int j=0;j<6;j++)m|=(int(linkv[d[j]][d[j+1]][i])<<j);v[i]=label[m];}return v;}
int permute(int q){int x=0,w=1;for(int j=0;j<7;j++){int d=q%10;q/=10;d=(d==1?2:d==2?1:d);x+=w*d;w*=10;}return x;}
vector<int>rep[2],cl[2];long long tested=0,passed[2]={};
void dfs(int len,int prev,int q){if(len==7){tested++;for(int k=0;k<2;k++){uint64_t seen=0;vector<int>code;bool ok=true;for(int i:rep[k]){int s=label[st[len][i]];if(seen>>s&1){ok=false;break;}seen|=1ull<<s;code.push_back(s);}if(!ok)continue;passed[k]++;for(int i=0;i<n;i++)if(code[cl[k][i]]!=label[st[len][i]]){ok=false;break;}if(ok)cout<<"red "<<setw(7)<<setfill('0')<<q<<" orientation "<<k<<"\n";}return;}
for(int d=0;d<10;d++){if(len==0)memset(st[1],0,n);else for(int i=0;i<n;i++)st[len+1][i]=st[len][i]|(linkv[prev][d][i]<<(len-1));dfs(len+1,d,q*10+d);}}
int main(int ac,char**av){string s;int w;while(cin>>s>>w){t.push_back(s);h.push_back(w);}n=t.size();assert(n==105);Q=stoi(av[1]);for(int i=0;i<n;i++)for(int j=1;j<(int)t[i].size();j++)linkv[t[i][j-1]-'0'][t[i][j]-'0'][i]=1;
map<array<int,6>,int>lab;for(int m=0;m<64;m++){array<int,6>v{};for(int l=1;l<=6;l++)for(int j=0;j+l<=6;j++)v[l-1]+=(m>>j&((1<<l)-1))==((1<<l)-1);label[m]=lab.emplace(v,lab.size()).first->second;}assert(lab.size()<64);
for(int k=0;k<2;k++){map<int,int>ids;int i=0;for(int a:row(k?permute(Q):Q)){auto [it,neww]=ids.emplace(a,ids.size());if(neww)rep[k].push_back(i);cl[k].push_back(it->second);i++;}assert(ids.size()==11);}
dfs(0,0,0);cout<<"physical "<<tested<<" projected-injective "<<passed[0]<<" "<<passed[1]<<"\n";assert(tested==10000000);}
