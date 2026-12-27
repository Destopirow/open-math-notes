#include<bits/stdc++.h>
using namespace std;using U=uint64_t;
struct Slot{char d;int ct;vector<int> ids;};struct Choice{int score;string word,key;};struct Meter{map<pair<int,int>,U> hist;vector<Choice> best[2];U raw=0,projected=0;};
int n,M,w[300],h[300],N[512],mask0[300],W,fac[]={1,1,2,6,24,120,720,5040,40320,362880};vector<string>C;vector<Slot>B[9];Meter tab[10][10];string q;
void label(int k,int cut,U mult){int a[100]={},num[100]={},map0[100]={},order[100],m=0,ss=0,iso=0,rank=0;auto&t=tab[k][cut];
 int left=(1<<cut)-1;
 for(int i=0;i<n;i++){int z=10*N[mask0[i]&left]+N[mask0[i]&~left];if(!num[z]++)order[m++]=z;a[z]+=w[i];}
 for(int i=0;i<m;i++){int v=order[i];ss+=a[v]*a[v];if(num[v]==1)iso+=a[v];}
 t.raw+=mult;t.projected++;t.hist[{m,iso}]+=mult;int scores[]={-ss,1000*iso-ss/32};string key;
 for(int u=0;u<2;u++){auto&v=t.best[u];if(v.size()>=12&&scores[u]<=v.back().score)continue;if(key.empty()){int p=0;key.resize(n);for(int i=0;i<n;i++){int z=10*N[mask0[i]&left]+N[mask0[i]&~left];if(!map0[z])map0[z]=++p;key[i]=map0[z];}}
 if(any_of(v.begin(),v.end(),[&](auto&x){return x.key==key;}))continue;v.push_back({scores[u],q,key});stable_sort(v.begin(),v.end(),[](auto&a,auto&b){return a.score>b.score;});if(v.size()>12)v.pop_back();}
}
int maxk;
void dfs(int k,U mult){if(k&&!(M>>k&1))for(int cut=k==1?0:1;cut<k;cut++)label(k,cut,mult);
 if(k==maxk)return;for(auto &a:B[k]){q+=a.d;for(int i:a.ids)mask0[i]|=1<<k;dfs(k+1,mult*a.ct);for(int i:a.ids)mask0[i]^=1<<k;q.pop_back();}}
int main(){string t,ow;int oc;cin>>n>>M>>t>>ow>>oc;assert(n<=300);for(int i=0;i<n;i++){cin>>t;C.push_back(t);w[i]=fac[9-t.size()];W+=w[i];}for(int l=0;l<512;l++)N[l]=__builtin_popcount(l);for(int k=1;k<=9;k++)if(!(M>>k&1))maxk=k;
 for(int j=0;j<maxk;j++){map<vector<int>,int>seen;for(char d='0';d<='9';d++){vector<int>ids;for(int i=0;i<n;i++)if(j<(int)C[i].size()&&C[i][j]==d)ids.push_back(i);auto actual=ids;if((int)ids.size()==n)ids.clear();auto[it,ok]=seen.try_emplace(ids,B[j].size());if(ok)B[j].push_back({d,0,ids});B[j][it->second].ct++;}cout<<"COLUMN "<<j<<" "<<B[j].size()<<"\n";}
 dfs(0,1);for(int k=1;k<=maxk;k++)if(!(M>>k&1))for(int c=k==1?0:1;c<k;c++){auto&t=tab[k][c];U expected=1;for(int i=0;i<k;i++)expected*=10;assert(t.raw==expected);cout<<"BATCH "<<k<<" "<<c<<" "<<t.raw<<" "<<t.projected<<"\n";for(auto [m,ct]:t.hist)cout<<"PROFILE "<<k<<" "<<c<<" "<<m.first<<" "<<m.second<<" "<<ct<<"\n";for(int j=0;j<2;j++)for(auto &x:t.best[j])cout<<"BONUS G "<<x.word<<" "<<c<<" "<<j<<" "<<x.score<<"\n";}
}
