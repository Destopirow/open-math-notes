#include <bits/stdc++.h>
using namespace std;
using U=uint32_t;
int code[10][256],num[10];
int pc(int x){return __builtin_popcount((unsigned)x);}
void init(){for(int d=1;d<=9;d++){map<vector<int>,int>M;for(int x=0;x<(1<<(d-1));x++){vector<int>z;int run=0;for(int a=0;a<d;a++)if(x>>a&1)run++;else if(run)z.push_back(run),run=0;sort(z.begin(),z.end());auto it=M.emplace(z,M.size());code[d][x]=it.first->second;}num[d]=M.size();}}
struct Bank{U r[511]{};};
unordered_map<string,Bank> bank;
long long pairBuild=0,states=0;
const Bank& reach(string a,string t){string dict=a;for(char c:t)if(dict.find(c)==string::npos)dict+=c;string k=to_string(a.size())+":";for(char c:t)k+=char('0'+dict.find(c));auto pos=bank.find(k);if(pos!=bank.end())return pos->second;
string x;for(int j=0;j<(int)a.size();j++)x+=char('0'+j);string y=k.substr(k.find(':')+1);
int adj[4][10]{},dst[4][1024]{};
for(int i=0;i<10;i++)for(int j=0;j<10;j++){string e{char('0'+i),char('0'+j)};int z=(x.find(e)!=string::npos)+2*(y.find(e)!=string::npos);adj[z][i]|=1<<j;}
for(int z=0;z<4;z++)for(int s=1;s<1024;s++){int low=__builtin_ctz((unsigned)s);dst[z][s]=dst[z][s&(s-1)]|adj[z][low];}
Bank b;vector<uint16_t> prev(1,1023);b.r[0]=1;for(int dep=1;dep<=8;dep++){int len=1<<dep,prevLen=len/2;vector<uint16_t> now(len*len);
for(int A=0;A<prevLen;A++)for(int B=0;B<prevLen;B++){int p=prev[A*prevLen+B];if(!p)continue;states++;for(int z=0;z<4;z++){int s=dst[z][p];if(s)now[(A*2+(z&1))*len+B*2+(z>>1)]|=s;}}
for(int A=0;A<len;A++)for(int B=0;B<len;B++)if(now[A*len+B])b.r[len-1+A]|=1u<<code[dep+1][B];prev=move(now);}
pairBuild++;return bank.emplace(k,b).first->second;}
int lcs(const string&a,const string&b){int z[10]={};for(auto c:a){int pre=0;for(int i=1;i<=(int)b.size();i++){int old=z[i];z[i]=max({z[i],z[i-1],pre+(c==b[i-1])});pre=old;}}return z[b.size()];}
int matching(const vector<U>&Z){ // reverse orientation: reply vertices to worlds; exact alternating search
 U all=0;for(auto x:Z)all|=x;
 int n=Z.size(),M=pc(all);if(M==0)return 0;
 vector<vector<int>> adj(32);for(int i=0;i<n;i++)for(U z=Z[i];z;z&=z-1)adj[__builtin_ctz(z)].push_back(i);
 vector<int> order;for(U a=all;a;a&=a-1)order.push_back(__builtin_ctz(a));
 sort(order.begin(),order.end(),[&](int a,int b){return adj[a].size()<adj[b].size();});
 vector<int> own(n,-1),visited(n,-1);int matched=0,stamp=0;
 function<bool(int)> dfs=[&](int r){for(int x:adj[r])if(visited[x]!=stamp){visited[x]=stamp;if(own[x]<0||dfs(own[x])){own[x]=r;return true;}}return false;};
 for(int r:order){++stamp;matched+=dfs(r);}return matched;}
vector<int> spectrum(const vector<string>&C,int d){
 int n=C.size(),anchor=0;for(int i=1;i<n;i++)if(C[i].size()>C[anchor].size())anchor=i;string a=C[anchor];int l=a.size();
 set<string> support;for(string t:C){sort(t.begin(),t.end());support.insert(t);}int Y=min(d+1,(int)support.size());
 vector<int> lc;vector<const Bank*> B;for(auto&t:C){lc.push_back(lcs(a,t));B.push_back(&reach(a,t));}vector<U>Z(n);
 int L=0,R=0,G=0;
 for(int h=0;h<=min(d,l);h++){for(int i=0;i<n;i++){int lo=max(0,h-l+lc[i]),hi=min({d,(int)C[i].size(),h+(int)C[i].size()-lc[i]});Z[i]=0;for(int v=lo;v<=hi;v++)Z[i]|=1u<<v;}L=max(L,matching(Z));}
 int off=(1<<(d-1))-1;
 for(int A=0;A<=off;A++)if(B[anchor]->r[off+A]){for(int i=0;i<n;i++)Z[i]=B[i]->r[off+A];R=max(R,matching(Z));if(R==min(n,num[d]))break;}
 vector<int> variable;for(int j=0;j<d;j++){char c=j<l?a[j]:'!';bool diff=false;for(auto&t:C)diff|=(j<(int)t.size()?t[j]:'!')!=c;if(diff)variable.push_back(j);}
 vector<int> cuts;
 for(int cut=1;cut<d;cut++){int K=0;for(int mask=0;mask<(1<<(int)variable.size());mask++){
 bool valid=true;for(int k=0;k<(int)variable.size();k++)if((mask>>k&1)&&variable[k]>=l)valid=false;if(!valid)continue;
 for(int i=0;i<n;i++){int f[2]{},o[2]{};for(int k=0;k<(int)variable.size();k++){int pos=variable[k],s=pos>=cut;char c=pos<l?a[pos]:'!',t=pos<(int)C[i].size()?C[i][pos]:'!';if(t=='!')continue;if(mask>>k&1)f[s]+=c==t;else o[s]+=c!=t;}
 Z[i]=0;for(int v=f[0];v<=f[0]+o[0];v++)for(int w=f[1];w<=f[1]+o[1];w++)Z[i]|=1u<<(v*(d-cut+1)+w);}
 K=max(K,matching(Z));if(K==min(n,(cut+1)*(d-cut+1)))break;}
 cuts.push_back(K);G=max(G,K);}
 vector<int> ans={Y,L,R,G};ans.insert(ans.end(),cuts.begin(),cuts.end());return ans;
}
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);init();int j,m,n,g;long long c=0;while(cin>>j>>m>>n){vector<string>C(n);for(auto&s:C)cin>>s;cin>>g;for(int i=0;i<g;i++){string a,b,w;int k,cut;cin>>a>>k>>b>>w>>cut;}auto x=spectrum(C,m),y=spectrum(C,9);cout<<j;for(int v:x)cout<<" "<<v;cout<<" |";for(int v:y)cout<<" "<<v;cout<<"\n";if(++c%100==0)cerr<<c<<" "<<pairBuild<<" "<<states<<"\n";}
 cerr<<"DONE "<<c<<" "<<pairBuild<<" "<<states<<"\n";
}
