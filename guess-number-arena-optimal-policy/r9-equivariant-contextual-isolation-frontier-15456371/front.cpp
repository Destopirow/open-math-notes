#include <bits/stdc++.h>
#include <omp.h>
using namespace std;using U=uint64_t;
int R[256];
struct Case{int id,n,m,g;vector<pair<int,int>> F;vector<string>C,P;vector<int>color;};
struct Bank{vector<string>v;unordered_set<string>S;void add(string k){if(S.insert(k).second)v.push_back(move(k));}};
struct Mask{int lab;vector<U>v;};
U ge(const U*p,int k){if(k<=0)return ~0ull;if(k>30)return 0;U a=~0ull,b=0;for(int i=4;i>=0;i--){if(k>>i&1)a&=p[i];else{b|=a&p[i];a&=~p[i];}}return a|b;}
void add(U*p,U v){for(int i=0;i<5&&v;i++){U c=p[i]&v;p[i]^=v;v=c;}}
bool solve(Case&c,long long&joins,long long&rows,long long&cols){
 int n=c.n;bool used[10]={};vector<unsigned char>E[10][10];for(auto&a:E)for(auto&b:a)b.resize(n);
 unordered_map<string,int> mp;for(int t=0;t<n;t++){mp[c.C[t]]=t;for(int j=0;j<(int)c.C[t].size();j++){int x=c.C[t][j]-'0';used[x]=1;if(j)E[c.C[t][j-1]-'0'][x][t]=1;}}
 vector<int>D;bool absent=false;for(int d=0;d<10;d++){if(used[d])D.push_back(d);else if(!absent){D.push_back(d);absent=true;}}
 vector<vector<int>> tau;for(auto&p:c.P){vector<int>M;for(auto t:c.C){for(auto&x:t)x=p[x-'0'];M.push_back(mp.at(t));}tau.push_back(M);}
 Bank L[10],H[10];for(int a:D)for(int b:D)for(int d:D)for(int e:D)for(int f:D){string k(n,0);for(int t=0;t<n;t++)k[t]=E[a][b][t]|E[b][d][t]<<1|E[d][e][t]<<2|E[e][f][t]<<3;L[f].add(k);H[a].add(move(k));}
 // Verify no count outside the attained frontier. For each red quota j, B(j) is the best witnessed blue with red >=j.
 int cap[31];fill(cap,cap+31,-1);for(auto[r,b]:c.F)for(int j=0;j<=r;j++)cap[j]=max(cap[j],b);
 for(int center:D){bool rep=true;vector<int>stab;for(int i=0;i<c.g;i++){int d=c.P[i][center]-'0';if(d<center)rep=false;if(d==center)stab.push_back(i);}if(!rep)continue;
 auto &left=L[center].v,&right=H[center].v;int nr=right.size(),words=(nr+63)/64;
 vector<vector<Mask>> masks(n*16);for(int t=0;t<n;t++){vector<vector<int>> bins(16);for(int k=0;k<nr;k++)bins[(unsigned char)right[k][t]].push_back(k);
 for(int a=0;a<16;a++){auto&V=masks[t*16+a];int ind[30];fill(ind,ind+30,-1);for(int b=0;b<16;b++)if(!bins[b].empty()){int lab=R[a|b<<4];if(ind[lab]<0){ind[lab]=V.size();V.push_back({lab,vector<U>(words)});}auto&v=V[ind[lab]].v;for(int k:bins[b])v[k/64]|=1ull<<(k%64);}}}
 vector<U> L1(30*words),L2(30*words),H1(30*words),H2(30*words);
 for(auto&a:left){bool ok=true;for(int gi:stab){auto&M=tau[gi];for(int t=0;t<n;t++){if(a[t]<a[M[t]])break;if(a[t]>a[M[t]]){ok=false;break;}}if(!ok)break;}if(!ok)continue;joins+=nr;rows++;cols+=words;
 fill(L1.begin(),L1.end(),0);fill(L2.begin(),L2.end(),0);fill(H1.begin(),H1.end(),0);fill(H2.begin(),H2.end(),0);
 for(int t=0;t<n;t++){auto&one=c.color[t]?H1:L1,&two=c.color[t]?H2:L2;for(auto&v:masks[t*16+(unsigned char)a[t]]){int off=v.lab*words;for(int w=0;w<words;w++){U b=v.v[w];two[off+w]|=one[off+w]&b;one[off+w]|=b;}}}
 for(int w=0;w<words;w++){U s[5]={},t[5]={};for(int lab=0;lab<30;lab++){int k=lab*words+w;add(s,L1[k]&~L2[k]&~H1[k]);add(t,H1[k]&~H2[k]&~L1[k]);}
 U v=0;for(int j=0;j<=30;j++){if(j&&cap[j]==cap[j-1])continue;v|=ge(s,j)&ge(t,cap[j]+1);}if(w==words-1&&nr%64)v&=(1ull<<(nr%64))-1;if(v)return false;
 }
 }
 }
 return true;
}
int main(){map<int,int>labels;for(int m=0;m<256;m++){int run=0,k=0;for(int i=0;i<=8;i++){if(i<8&&(m>>i&1)){run++;continue;}if(run){int v=1;for(int j=1;j<run;j++)v*=9;k+=v;run=0;}}if(!labels.count(k))labels[k]=labels.size();R[m]=labels[k];}assert(labels.size()==30);
 ifstream f("front.in");Case c;vector<Case>V;while(f>>c.id>>c.n>>c.m>>c.g){c.F.resize(c.m);for(auto&[r,b]:c.F)f>>r>>b;c.C.resize(c.n);c.color.resize(c.n);for(int i=0;i<c.n;i++){string x;f>>x;c.color[i]=x[0]-'0';c.C[i]=x.substr(1);}c.P.resize(c.g);for(auto&p:c.P)f>>p;V.push_back(c);}
 sort(V.begin(),V.end(),[](const Case&a,const Case&b){return a.n>b.n;});
 atomic<int>done=0,bad=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)V.size();i++){auto&c=V[i];long long joins=0,rows=0,cols=0;bool ok=solve(c,joins,rows,cols);if(!ok)bad++;int d=++done;
 #pragma omp critical
 {ofstream o("front.tsv",ios::app);o<<c.id<<" "<<c.n<<" "<<joins<<" "<<rows<<" "<<cols<<" "<<ok<<"\n";if(d%10==0||!ok||c.n>80)cerr<<d<<"/"<<V.size()<<" bad "<<bad<<" row "<<c.id<<" n "<<c.n<<"\n";}}
 cout<<"complete "<<done<<" bad "<<bad<<"\n";
}
