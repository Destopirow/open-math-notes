#include <bits/stdc++.h>
using namespace std;
using M=__uint128_t;using ll=long long;
int pc(M x){return __builtin_popcountll((uint64_t)x)+__builtin_popcountll((uint64_t)(x>>64));}
int first(M x){return (uint64_t)x?__builtin_ctzll((uint64_t)x):64+__builtin_ctzll((uint64_t)(x>>64));}
struct A{vector<M> cells;};
vector<string>T; vector<A> acts[10]; vector<int> rankv[10],pi[10];
int largest[10]{}; int h(int n,int b){return n?max(0,b+1-n):0;}
int upper2(int n){return n==0?0:n==1?2:n;}
int avail=46;map<pair<M,int>,int> memo2,memo3;
void fresh(){
 for(int w:{1,2,3,5}){
  int lim=1;for(int j=0;j<w;j++)lim*=10;
  set<vector<M>> unique;ll raw=0;pi[w].resize(78);
  for(int a=0;a<lim;a++){
   string q=to_string(a);q=string(w-q.size(),'0')+q;vector<array<int,9>>L(T.size());
   for(int i=0;i<T.size();i++){
    auto&t=T[i];int y=0,lcs[10]{},pref[6]{},red=0;
    for(int j=0;j<w;j++){
     y+=(t.find(q[j])!=string::npos);pref[j+1]=pref[j]+(q[j]==t[j]);
     int old=0;for(int k=1;k<=9;k++){int tmp=lcs[k];lcs[k]=q[j]==t[k-1]?old+1:max(lcs[k],lcs[k-1]);old=tmp;}
    }
    for(int l=2;l<=w;l++){int c=0;for(int j=0;j+l<=w;j++)c+=(t.find(q.substr(j,l))!=string::npos);red=red*10+c;}
    L[i][0]=y;L[i][1]=lcs[9];L[i][2]=red;
    for(int j=w==1?0:1;j<w;j++)L[i][3+j]=10*pref[j]+pref[w]-pref[j];
   }
   for(int k=0;k<w+3;k++){if(k==3&&w>1)continue;raw++;int ids[10000]{};vector<M>g;
    for(int i=0;i<T.size();i++){int &z=ids[L[i][k]];if(!z){g.push_back(0);z=g.size();}g[z-1]|=M(1)<<i;}
    sort(g.begin(),g.end());
    if(!unique.insert(g).second)continue;
    vector<int>s;for(M m:g)s.push_back(pc(m));sort(s.rbegin(),s.rend());rankv[w].resize(max(rankv[w].size(),s.size()));
    vector<int>acc(1);for(int j=0;j<s.size();j++){rankv[w][j]=max(rankv[w][j],s[j]);acc.push_back(acc.back()+s[j]);}
    for(int n=1;n<=77;n++)for(int k=min(n,(int)s.size());k>pi[w][n];k--)if(n<=k+acc[s.size()-k]){pi[w][n]=k;break;}
    acts[w].push_back({move(g)});
   }
  }
  sort(acts[w].begin(),acts[w].end(),[](auto&a,auto&b){return a.cells.size()>b.cells.size();});
  largest[w]=rankv[w].size();cout<<"fresh "<<w<<" "<<raw<<" "<<acts[w].size()<<endl;
 }
}
int v2(M z,int stock){
 int n=pc(z),v=h(n,2);if(n<=1||!stock)return v;
 auto key=make_pair(z,stock);if(auto it=memo2.find(key);it!=memo2.end())return it->second;
 for(int w:{1,2,3,5})if(stock>>w&1){
  if(pi[w][n]<=v)continue;
  for(auto &a:acts[w]){
   int m=a.cells.size();if(m-(n>m)<=v)break;
   int s=0;for(M g:a.cells)s+=pc(g&z)==1;v=max(v,s);if(v==n)return memo2[key]=v;
  }
 }
 return memo2[key]=v;
}
int u2[64][78]{},u3[64][78]{};
void upper(){
 for(int m=0;m<64;m++)if(!(m&~avail))for(int n=0;n<=77;n++){
  int v=h(n,2);for(int w:{1,2,3,5})if(m>>w&1)v=max(v,pi[w][n]);u2[m][n]=v;
 }
 for(int m=0;m<64;m++)if(!(m&~avail)){
  for(int n=0;n<=77;n++)u3[m][n]=max(h(n,3),min(n,30-(n>30)));
  for(int w:{1,2,3,5})if(m>>w&1){
   int mm=m^(1<<w);int u[78],a[78];fill(u,u+78,-10000);u[0]=0;
   for(int cap:rankv[w]){copy(u,u+78,a);for(int n=0;n<=77;n++)if(u[n]>=0)for(int x=1;x<=cap&&x+n<=77;x++)a[n+x]=max(a[n+x],u[n]+u2[mm][x]);copy(a,a+78,u);}
   for(int n=0;n<=77;n++)u3[m][n]=max(u3[m][n],u[n]);
  }
 }
 cout<<"U3(77) "<<u3[46][77]<<endl;
}
int fresh3(M z,int m){
 int n=pc(z),u=max(h(n,3),n);if(n<=1||!m||u>=u3[m][n])return min(u,u3[m][n]);
 auto key=make_pair(z,m);if(auto it=memo3.find(key);it!=memo3.end())return it->second;
 for(int w:{1,2,3,5})if(m>>w&1){int t=m^(1<<w);for(auto&a:acts[w]){
   int bound=0;for(M g:a.cells)bound+=u2[t][pc(g&z)];
   if(bound<=u)continue;
   int s=0;for(M g:a.cells)if(g&z)s+=v2(g&z,t);
   u=max(u,s);if(u>=u3[m][n])return memo3[key]=u3[m][n];
 }}
 return memo3[key]=u;
}
int fresh4(M z,int m){
 int n=pc(z),v=h(n,4);
 struct J{int u,w;const A*a;};vector<J> jobs;
 for(int w:{1,2,3,5})if(m>>w&1){int t=m^(1<<w);for(auto&a:acts[w]){int u=0;for(M g:a.cells)u+=u3[t][pc(g&z)];if(u>v)jobs.push_back({u,w,&a});}}
 sort(jobs.begin(),jobs.end(),[](J a,J b){return a.u>b.u;});
 for(auto j:jobs){if(j.u<=v)break;int t=m^(1<<j.w),s=0;for(M g:j.a->cells)if(g&z)s+=fresh3(g&z,t);v=max(v,s);}
 return v;
}
int main(int argc,char**argv){
 ifstream in(argv[1]);string s;while(in>>s)T.push_back(s);assert(T.size()==77);fresh();upper();
 assert(acts[1].size()==6&&acts[2].size()==96&&acts[3].size()==685&&acts[5].size()==41777&&u3[46][77]==55);
 ifstream f(argv[2]);uint64_t a,b;int stock,n,lo,fr,dia,lcs,gg,rr,u;ll joins,reads;
 while(f>>a>>b>>stock>>n>>lo>>fr>>dia>>lcs>>gg>>rr>>u>>joins>>reads){
  M z=M(a)|(M(b)<<64);assert(pc(z)==n);int v=fresh4(z,stock);assert(v<=fr);cout<<"focus fresh "<<n<<" "<<stock<<" "<<v<<" <= "<<fr<<endl;
 }
 cout<<"PASS independently rebuilt all fresh physical catalogs and bounded focus fresh-first continuations, V2 cached "<<memo2.size()<<" V3 "<<memo3.size()<<endl;
 return 0;
}
