#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
struct Group{int idx,n,m,old,W,val,upper,ru;vector<string>C;};
int wt[10]={362880,40320,5040,720,120,24,6,2,1,1},shape[256],SH;
vector<int> pattern(int x){vector<int> r;for(int j=0;j<8;){if(!(x>>j&1)){j++;continue;}int k=j;while(k<8&&(x>>k&1))k++;r.push_back(k-j);j=k;}sort(r.begin(),r.end());return r;}
void init(){map<vector<int>,int>M;for(int x=0;x<256;x++){auto r=pattern(x);if(!M.count(r))M[r]=M.size();shape[x]=M[r];}SH=M.size();if(SH!=30)abort();}
struct Frag{int end;string hits;};
int cap(vector<int> w,int W,int k){sort(w.rbegin(),w.rend());int a=0,b=0;for(int i=0;i<min(k,(int)w.size());i++){a+=w[i];if(i<k-1)b+=w[i];}return max(b,2*a-W);}
pair<int,long long> solve(const Group&g){auto C=g.C;int n=C.size();vector<int>w(n);vector<array<unsigned char,100>> edge(n);vector<set<string>> D(10);
for(int d=0;d<10;d++)D[1].insert(to_string(d));
for(int i=0;i<n;i++){w[i]=wt[C[i].size()];edge[i].fill(0);for(int j=0;j+1<(int)C[i].size();j++)edge[i][10*(C[i][j]-'0')+C[i][j+1]-'0']=1;for(int l=2;l<=(int)C[i].size();l++)for(int j=0;j+l<=(int)C[i].size();j++)D[l].insert(C[i].substr(j,l));}
int best=g.val,ceiling=cap(w,g.W,30);if(best>=ceiling)return {best,0};long long tried=0;
auto bank=[&](int l,bool left){vector<Frag> V;unordered_set<string>S;for(auto&s:D[l]){int d=(left?s.back():s.front())-'0';string sig(n+1,'\0');sig[0]=d;for(int i=0;i<n;i++){int bits=0;for(int j=0;j<l-1;j++)if(edge[i][10*(s[j]-'0')+s[j+1]-'0'])bits|=1<<j;sig[i+1]=bits;}if(S.insert(sig).second)V.push_back({d,sig.substr(1)});}return V;};
int sum[30],peak[30];
for(int c=1;c<9;c++){auto L=bank(c,true),R=bank(9-c,false);for(auto&a:L)for(auto&b:R){memset(sum,0,sizeof(sum));memset(peak,0,sizeof(peak));int e=10*a.end+b.end;for(int i=0;i<n;i++){int z=(unsigned char)a.hits[i]|(edge[i][e]<<(c-1))|((unsigned char)b.hits[i]<<c);int t=shape[z];sum[t]+=w[i];peak[t]=max(peak[t],w[i]);}int value=0;for(int k=0;k<30;k++)value+=max(0,2*peak[k]-sum[k]);tried++;if(value>best){best=value;if(best>=ceiling)return {best,tried};}}}return {best,tried};}
int main(){init();ifstream f("groups.txt");vector<Group>G;Group g;while(f>>g.idx>>g.n>>g.m>>g.old>>g.W>>g.val>>g.upper>>g.ru){g.C.resize(g.n);for(auto&x:g.C)f>>x;G.push_back(g);}vector<pair<int,long long>> O(G.size());atomic<int> done=0,bad=0;
#pragma omp parallel for schedule(dynamic,1)
for(int i=0;i<(int)G.size();i++){O[i]=solve(G[i]);if(O[i].first!=G[i].val){bad++;
#pragma omp critical
cerr<<"MISMATCH "<<G[i].idx<<" "<<G[i].val<<" -> "<<O[i].first<<"\n";
}int n=++done;if(n%200==0){
#pragma omp critical
cerr<<"done "<<n<<"\n";
}}
long long trials=0;ofstream out("bank-results.tsv");for(int i=0;i<(int)G.size();i++){out<<G[i].idx<<" "<<O[i].first<<" "<<O[i].second<<"\n";trials+=O[i].second;}cout<<"groups "<<G.size()<<" trials "<<trials<<" bad "<<bad<<"\n";return bad?1:0;}
