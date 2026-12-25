#include <bits/stdc++.h>
#include <omp.h>
using namespace std;using U=uint64_t;
int R[256];struct Case {int id,n;vector<string>C;vector<pair<int,int>>A;};struct Bank{vector<string>v;unordered_set<string>S;void add(string k){if(S.insert(k).second)v.push_back(move(k));}};struct Mask{int lab;vector<U>v;};
inline void add(U*p,U v){for(int i=0;i<5&&v;i++){U c=p[i]&v;p[i]^=v;v=c;}}
inline U equalto(const U*p,int k){if(k<0||k>30)return 0;U a=~0ull;for(int i=0;i<5;i++)a&=(k>>i&1)?p[i]:~p[i];return a;}
inline int vmax(const U*p,U v){if(!v)return -1;int k=0;for(int j=4;j>=0;j--){U w=p[j]&v;if(w){v=w;k|=1<<j;}}return k;}
struct Rpt{long long joins=0,rows=0,words=0,active=0,checks=0;};
Rpt solve(Case&c){Rpt o;int n=c.n;bool used[10]={};vector<unsigned char>E[10][10];for(auto&a:E)for(auto&b:a)b.resize(n);
 for(int t=0;t<n;t++)for(int j=0;j<(int)c.C[t].size();j++){int x=c.C[t][j]-'0';used[x]=1;if(j)E[c.C[t][j-1]-'0'][x][t]=1;}
 vector<int>D;bool absent=false;for(int d=0;d<10;d++){if(used[d])D.push_back(d);else if(!absent){D.push_back(d);absent=true;}}
 Bank L[10],H[10];for(int a:D)for(int b:D)for(int d:D)for(int e:D)for(int f:D){string k(n,0);for(int t=0;t<n;t++)k[t]=E[a][b][t]|E[b][d][t]<<1|E[d][e][t]<<2|E[e][f][t]<<3;L[f].add(k);H[a].add(move(k));}
 for(int center:D){auto&left=L[center].v,&right=H[center].v;int nr=right.size(),words=(nr+63)/64;
  vector<vector<Mask>> masks(n*16);for(int t=0;t<n;t++){vector<vector<int>> bins(16);for(int k=0;k<nr;k++)bins[(unsigned char)right[k][t]].push_back(k);
   for(int a=0;a<16;a++){auto&V=masks[t*16+a];int ind[30];fill(ind,ind+30,-1);for(int b=0;b<16;b++)if(!bins[b].empty()){int lab=R[a|b<<4];if(ind[lab]<0){ind[lab]=V.size();V.push_back({lab,vector<U>(words)});}auto&v=V[ind[lab]].v;for(int k:bins[b])v[k/64]|=1ull<<(k%64);}}}
  vector<U> O(30*words),T(30*words);
  int amin=100;for(auto [i,v]:c.A)amin=min(amin,v);
  for(auto&a:left){o.joins+=nr;o.rows++;o.words+=words;
   fill(O.begin(),O.end(),0);fill(T.begin(),T.end(),0);
   for(int t=0;t<n;t++)for(auto&v:masks[t*16+(unsigned char)a[t]]){int off=v.lab*words;for(int w=0;w<words;w++){U b=v.v[w];T[off+w]|=O[off+w]&b;O[off+w]|=b;}}
   for(int w=0;w<words;w++){U s[5]={},valid=(w==words-1&&nr%64)?((1ull<<(nr%64))-1):~0ull;
     for(int lab=0;lab<30;lab++){int k=lab*words+w;add(s,O[k]&~T[k]);}
     int maxs=vmax(s,valid);if(maxs<amin+2)continue;
     U active=0;for(int v=amin+2;v<=maxs;v++)active|=equalto(s,v)&valid;
     int num=__builtin_popcountll(active);o.active+=num;
     if(num<=16){while(active){int k=__builtin_ctzll(active);active&=active-1;int col=w*64+k,hs[30]={},lb[512],v=0;for(int i=0;i<n;i++)hs[lb[i]=R[(unsigned char)a[i]|(unsigned char)right[col][i]<<4]]++;for(int h:hs)v+=h==1;for(auto [i,A]:c.A){o.checks++;if(v-max(1,hs[lb[i]]-1)>A){cerr<<"COUNTER "<<c.id<<" "<<i<<" "<<A<<" score "<<v<<" h "<<hs[lb[i]]<<endl;abort();}}}}
     else {U count[30][5]={},over[30]={};for(int t=0;t<n;t++)for(auto&v:masks[t*16+(unsigned char)a[t]]){U b=v.v[w]&active;for(int j=0;j<5&&b;j++){U c=count[v.lab][j]&b;count[v.lab][j]^=b;b=c;}over[v.lab]|=b;}
       U layer[31]={};for(int v=amin+2;v<=maxs;v++)layer[v]=valid&equalto(s,v);
       for(auto [i,A]:c.A)for(int v=A+2;v<=maxs;v++)if(layer[v])for(auto&mask:masks[i*16+(unsigned char)a[i]]){U b=layer[v]&mask.v[w]&~over[mask.lab];if(!b)continue;U equal=~0ull,less=0;int k=v-A;for(int j=4;j>=0;j--){U x=count[mask.lab][j];if(k>>j&1){less|=equal&~x;equal&=x;}else equal&=~x;}o.checks++;if(b&(less|equal)){cerr<<"COUNTER bits "<<c.id<<" "<<i<<" "<<A<<" "<<v<<endl;abort();}}}
   }
  }
 }

 return o;}
int main(){map<int,int>labels;for(int m=0;m<256;m++){int run=0,k=0;for(int i=0;i<=8;i++){if(i<8&&(m>>i&1)){run++;continue;}if(run){int v=1;for(int j=1;j<run;j++)v*=9;k+=v;run=0;}}if(!labels.count(k))labels[k]=labels.size();R[m]=labels[k];}assert(labels.size()==30);
 ifstream f("tail.in");Case c;vector<Case>V;int na;while(f>>c.id>>c.n>>na){c.C.resize(c.n);for(auto&t:c.C)f>>t;c.A.resize(na);for(auto&[i,v]:c.A)f>>i>>v;V.push_back(c);}sort(V.begin(),V.end(),[](const Case&a,const Case&b){return a.n>b.n;});atomic<int>done=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)V.size();i++){auto&c=V[i];auto o=solve(c);int count=++done;
 #pragma omp critical
 {ofstream f("tail.tsv",ios::app);f<<c.id<<" "<<c.n<<" "<<o.joins<<" "<<o.rows<<" "<<o.words<<" "<<o.active<<" "<<o.checks<<"\n";if(count%10==0||c.n>80)cerr<<count<<"/"<<V.size()<<" row "<<c.id<<" n "<<c.n<<" active "<<o.active<<"\n";}
 }cout<<"complete "<<done<<"\n";}
