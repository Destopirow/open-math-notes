#include <bits/stdc++.h>
using namespace std;
// Each input is indexed by the identical raw physical action ordinal; never combine local representatives across parents.
int main(int ac,char**av){assert(ac==7);ifstream f[3];int m[3];for(int j=0;j<3;j++){f[j].open(av[1+j],ios::binary);m[j]=stoi(av[4+j]);}
 map<int,pair<int,string>>wits;
 for(int w=1,lim=10;w<=6;w++,lim*=10){int ng=max(1,w-1);for(int raw=0;raw<lim;raw++)for(int a=0;a<ng+3;a++){int mask=0,p=0;for(int j=0;j<3;j++){uint16_t v;f[j].read((char*)&v,2);assert(f[j]&&v<(1<<m[j]));mask|=int(v)<<p;p+=m[j];}if(mask&&!wits.count(mask)){string q=to_string(raw);q=string(w-q.size(),'0')+q;wits[mask]={a<ng?(w==1?128:129)+a:137+a-ng,q};}}}for(auto&ff:f)assert(ff.peek()==EOF);
 vector<int>ss;for(auto [x,w]:wits)ss.push_back(x);sort(ss.begin(),ss.end(),[](int a,int b){return __builtin_popcount((unsigned)a)>__builtin_popcount((unsigned)b);});vector<int>keep;for(int x:ss){bool dom=false;for(int y:keep)if((x&y)==x){dom=true;break;}if(!dom)keep.push_back(x);}
 int n=m[0]+m[1]+m[2],all=(1<<n)-1;vector<vector<int>> vs(n);for(int x:keep)for(int j=0;j<n;j++)if(x&(1<<j))vs[j].push_back(x);vector<int> dp(1<<n,-1),via(1<<n,-1);dp[0]=0;
 function<int(int)>sol=[&](int u){if(dp[u]>=0)return dp[u];int b=-1;for(int i=0;i<n;i++)if((u>>i&1)&&(b<0||vs[i].size()<vs[b].size()))b=i;int best=100;for(int x:vs[b])if(int v=1+sol(u&~x);v<best)best=v,via[u]=x;return dp[u]=best;};cout<<"JOINT "<<m[0]<<" "<<m[1]<<" "<<m[2]<<" patterns "<<ss.size()<<" undominated "<<keep.size()<<" min "<<sol(all)<<"\n";int assigned=0;for(int x=all;x;){int d=via[x];assert(d>0);auto[k,q]=wits[d];cout<<"Q "<<k<<" "<<q<<" "<<d<<"\n";x&=~d;assigned|=d;}assert(assigned==all);}
