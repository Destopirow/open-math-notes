#include <bits/stdc++.h>
#include <omp.h>
using namespace std; using U=uint64_t;
int R[256];
struct Case{int id,n,m;vector<int>A;vector<string>C;vector<int>heavy;};
struct Bank{vector<string>v;unordered_set<string>S;void add(string k){if(S.insert(k).second)v.push_back(move(k));}};
struct Mask{int lab;vector<U> v;};
U ge(const U *p,int k){if(k<=0)return ~0ull;if(k>32)return 0;U a=~0ull,b=0;for(int i=5;i>=0;i--){if(k>>i&1)a&=p[i];else{b|=a&p[i];a&=~p[i];}}return a|b;}
void add(U*p,U v){for(int i=0;i<6&&v;i++){U c=p[i]&v;p[i]^=v;v=c;}}
bool solve(Case &c,long long &joins,long long &checked){
 int n=c.n;bool used[10]={}; vector<unsigned char>E[10][10];for(auto &a:E)for(auto&b:a)b.resize(n);
 for(int t=0;t<n;t++)for(int j=0;j<(int)c.C[t].size();j++){int x=c.C[t][j]-'0';used[x]=1;if(j)E[c.C[t][j-1]-'0'][x][t]=1;}
 vector<int>D;bool absent=false;for(int d=0;d<10;d++){if(used[d])D.push_back(d);else if(!absent){D.push_back(d);absent=true;}}
 Bank L[10],H[10];for(int a:D)for(int b:D)for(int d:D)for(int e:D)for(int f:D){string k(n,0);for(int t=0;t<n;t++)k[t]=E[a][b][t]|E[b][d][t]<<1|E[d][e][t]<<2|E[e][f][t]<<3;L[f].add(k);H[a].add(move(k));}
 for(int center:D){auto &left=L[center].v,&right=H[center].v;int nr=right.size(),words=(nr+63)/64;joins+=(long long)left.size()*nr;
  vector<vector<Mask>> masks(n*16);for(int t=0;t<n;t++){vector<vector<int>> bins(16);for(int k=0;k<nr;k++)bins[(unsigned char)right[k][t]].push_back(k);
   for(int a=0;a<16;a++){auto &V=masks[t*16+a];int index[30];fill(index,index+30,-1);for(int b=0;b<16;b++)if(!bins[b].empty()){int lab=R[a|b<<4];if(index[lab]<0){index[lab]=V.size();V.push_back({lab,vector<U>(words)});}auto &v=V[index[lab]].v;for(int k:bins[b])v[k/64]|=1ull<<(k%64);}}}
  vector<U> L1(30*words),L2(30*words),H1(30*words),H2(30*words);
  for(auto &a:left){fill(L1.begin(),L1.end(),0);fill(L2.begin(),L2.end(),0);fill(H1.begin(),H1.end(),0);fill(H2.begin(),H2.end(),0);
   for(int t=0;t<n;t++){auto &one=c.heavy[t]?H1:L1,&two=c.heavy[t]?H2:L2;for(auto &v:masks[t*16+(unsigned char)a[t]]){int off=v.lab*words;for(int w=0;w<words;w++){U b=v.v[w];two[off+w]|=one[off+w]&b;one[off+w]|=b;}}}
   for(int w=0;w<words;w++){U s[6]={},t[6]={};for(int lab=0;lab<30;lab++){int k=lab*words+w;add(s,L1[k]&~L2[k]&~H1[k]);if(c.m>1)add(t,H1[k]&~H2[k]);}
    U pass=0;for(int j=0;j<c.m;j++)pass|=ge(s,c.A[j]+1)&ge(t,j);if(w==words-1&&nr%64)pass&=(1ull<<(nr%64))-1;
    while(pass){int b=__builtin_ctzll(pass);pass&=pass-1;int k=w*64+b;checked++;int light[30]={},heavy[30]={};for(int i=0;i<n;i++){int lab=R[(unsigned char)a[i]|(unsigned char)right[k][i]<<4];(c.heavy[i]?heavy:light)[lab]++;}
     int s0=0;vector<int>ks;for(int i=0;i<30;i++){if(!heavy[i]&&light[i]==1)s0++;if(heavy[i]==1)ks.push_back(light[i]);}sort(ks.begin(),ks.end());if(s0>c.A[0])return false;for(int j=1;j<=min((int)ks.size(),c.m-1);j++){s0-=ks[j-1];if(s0>c.A[j])return false;}
    }
   }
  }
 }
 return true;
}
int main(){map<int,int>labels;for(int m=0;m<256;m++){int run=0,k=0;for(int i=0;i<=8;i++){if(i<8&&(m>>i&1)){run++;continue;}if(run){int v=1;for(int j=1;j<run;j++)v*=9;k+=v;run=0;}}if(!labels.count(k))labels[k]=labels.size();R[m]=labels[k];}assert(labels.size()==30);
 ifstream f("opt.in");Case c;vector<Case>V;while(f>>c.id>>c.n>>c.m){c.A.resize(c.m);for(auto &a:c.A)f>>a;c.C.resize(c.n);c.heavy.resize(c.n);for(int i=0;i<c.n;i++){string x;f>>x;c.heavy[i]=x[0]=='H';c.C[i]=x.substr(1);}V.push_back(c);}
 atomic<int>done=0,bad=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)V.size();i++){auto &c=V[i];long long joins=0,checked=0;bool ok=solve(c,joins,checked);if(!ok)bad++;int d=++done;
 #pragma omp critical
 {ofstream o("opt.tsv",ios::app);o<<c.id<<" "<<joins<<" "<<checked<<" "<<ok<<"\n";if(d%10==0||!ok)cerr<<d<<"/"<<V.size()<<" bad "<<bad<<" row "<<c.id<<"\n";}}
 cout<<"complete "<<done<<" bad "<<bad<<"\n";
}
