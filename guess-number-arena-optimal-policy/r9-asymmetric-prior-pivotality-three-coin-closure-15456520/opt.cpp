#include <bits/stdc++.h>
#include <omp.h>
using namespace std;using U=uint64_t;
int R[256];struct Case {int id,n;vector<string>C;};struct Bank{vector<string>v;unordered_set<string>S;void add(string k){if(S.insert(k).second)v.push_back(move(k));}};struct Mask{int lab;vector<U>v;};
inline void add(U*p,U v){for(int i=0;i<5&&v;i++){U c=p[i]&v;p[i]^=v;v=c;}}
inline U equalto(const U*p,int k){if(k<0||k>30)return 0;U a=~0ull;for(int i=0;i<5;i++)a&=(k>>i&1)?p[i]:~p[i];return a;}
inline int vmax(const U*p,U v){if(!v)return -1;int k=0;for(int j=4;j>=0;j--){U w=p[j]&v;if(w){v=w;k|=1<<j;}}return k;}
struct Rpt{int opt=-1,maxDouble=-1;long long joins=0,rows=0,words=0,high=0;vector<int>top,second;};
Rpt solve(Case&c){Rpt o;o.top.assign(c.n,0);o.second.assign(c.n,0);int n=c.n;bool used[10]={};vector<unsigned char>E[10][10];for(auto&a:E)for(auto&b:a)b.resize(n);
 for(int t=0;t<n;t++)for(int j=0;j<(int)c.C[t].size();j++){int x=c.C[t][j]-'0';used[x]=1;if(j)E[c.C[t][j-1]-'0'][x][t]=1;}
 vector<int>D;bool absent=false;for(int d=0;d<10;d++){if(used[d])D.push_back(d);else if(!absent){D.push_back(d);absent=true;}}
 Bank L[10],H[10];for(int a:D)for(int b:D)for(int d:D)for(int e:D)for(int f:D){string k(n,0);for(int t=0;t<n;t++)k[t]=E[a][b][t]|E[b][d][t]<<1|E[d][e][t]<<2|E[e][f][t]<<3;L[f].add(k);H[a].add(move(k));}
 for(int center:D){auto&left=L[center].v,&right=H[center].v;int nr=right.size(),words=(nr+63)/64;
  vector<vector<Mask>> masks(n*16);for(int t=0;t<n;t++){vector<vector<int>> bins(16);for(int k=0;k<nr;k++)bins[(unsigned char)right[k][t]].push_back(k);
   for(int a=0;a<16;a++){auto&V=masks[t*16+a];int ind[30];fill(ind,ind+30,-1);for(int b=0;b<16;b++)if(!bins[b].empty()){int lab=R[a|b<<4];if(ind[lab]<0){ind[lab]=V.size();V.push_back({lab,vector<U>(words)});}auto&v=V[ind[lab]].v;for(int k:bins[b])v[k/64]|=1ull<<(k%64);}}}
  vector<U> O(30*words),T(30*words),Th(30*words);
  for(auto&a:left){o.joins+=nr;o.rows++;o.words+=words;
   fill(O.begin(),O.end(),0);fill(T.begin(),T.end(),0);fill(Th.begin(),Th.end(),0);
   for(int t=0;t<n;t++)for(auto&v:masks[t*16+(unsigned char)a[t]]){int off=v.lab*words;for(int w=0;w<words;w++){U b=v.v[w];Th[off+w]|=T[off+w]&b;T[off+w]|=O[off+w]&b;O[off+w]|=b;}}
   for(int w=0;w<words;w++){U s[5]={},d[5]={},valid=(w==words-1&&nr%64)?((1ull<<(nr%64))-1):~0ull;
     for(int lab=0;lab<30;lab++){int k=lab*words+w;add(s,O[k]&~T[k]);}
     int maxs=vmax(s,valid);if(maxs<o.opt-1)continue;
     if(maxs>o.opt){if(maxs==o.opt+1)o.second=o.top;else fill(o.second.begin(),o.second.end(),0);fill(o.top.begin(),o.top.end(),0);o.opt=maxs;o.maxDouble=-1;}
     U top=valid&equalto(s,o.opt),second=valid&equalto(s,o.opt-1);o.high+=__builtin_popcountll(top|second);
     if(top){for(int lab=0;lab<30;lab++){int k=lab*words+w;add(d,T[k]&~Th[k]);}o.maxDouble=max(o.maxDouble,vmax(d,top));}
     for(int t=0;t<n;t++){int a1=0,a2=0;for(auto&v:masks[t*16+(unsigned char)a[t]]){int k=v.lab*words+w;U b=v.v[w],single=O[k]&~T[k],pair=T[k]&~Th[k];
      if(top&b&single)a1|=1;if(top&b&pair)a1|=2;if(top&b&Th[k])a1|=4;
      if(second&b&single)a2|=1;if(second&b&pair)a2|=2;if(second&b&Th[k])a2|=4;
     }o.top[t]|=a1;o.second[t]|=a2;}
   }
  }
 }
 return o;}
int main(){map<int,int>labels;for(int m=0;m<256;m++){int run=0,k=0;for(int i=0;i<=8;i++){if(i<8&&(m>>i&1)){run++;continue;}if(run){int v=1;for(int j=1;j<run;j++)v*=9;k+=v;run=0;}}if(!labels.count(k))labels[k]=labels.size();R[m]=labels[k];}assert(labels.size()==30);
 ifstream f("opt.in");Case c;vector<Case>V;while(f>>c.id>>c.n){c.C.resize(c.n);for(auto&t:c.C)f>>t;V.push_back(c);}sort(V.begin(),V.end(),[](const Case&a,const Case&b){return a.n>b.n;});atomic<int>done=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)V.size();i++){auto&c=V[i];auto o=solve(c);int count=++done;
 #pragma omp critical
 {ofstream f("opt.tsv",ios::app);f<<c.id<<" "<<c.n<<" "<<o.opt<<" "<<o.maxDouble<<" "<<o.joins<<" "<<o.rows<<" "<<o.words<<" "<<o.high<<" ";for(int x:o.top)f<<x;f<<" ";for(int x:o.second)f<<x;f<<"\n";if(count%10==0||c.n>80)cerr<<count<<"/"<<V.size()<<" row "<<c.id<<" n "<<c.n<<" s "<<o.opt<<"\n";}
 }cout<<"complete "<<done<<"\n";}
