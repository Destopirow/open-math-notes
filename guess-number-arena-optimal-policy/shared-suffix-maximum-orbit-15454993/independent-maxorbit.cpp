#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
struct Row{int ix,n, R,G; vector<string> C;};
int label[256];
void init(){map<array<int,8>,int> labels;for(int a=0;a<256;a++){array<int,8> q{};for(int l=1;l<=8;l++)for(int j=0;j+l<=8;j++)q[l-1]+=((a>>j)&((1<<l)-1))==((1<<l)-1);auto [it,newp]=labels.emplace(q,labels.size());label[a]=it->second;}if(labels.size()!=30)abort();}
int count1(const vector<uint64_t>&f,int n){uint64_t seen=0,twice=0;for(auto x:f){twice|=seen&x;seen|=x;}return __builtin_popcountll(seen&~twice);}
pair<int,long long> Rmax(Row &g){
 int n=g.n,best=0;string alphabet=g.C[0];sort(alphabet.begin(),alphabet.end());int absent=0;while(alphabet.find('0'+absent)!=string::npos)absent++;alphabet+=char('0'+absent);
 int hit[8][8][48]={};for(int a=0;a<8;a++)for(int b=0;b<8;b++)for(int j=0;j<n;j++){string s{alphabet[a],alphabet[b]};hit[a][b][j]=g.C[j].find(s)!=string::npos;}
 using Mask=array<unsigned char,48>;long long visits=0;
 // independent exact quotient: preserve the FULL four-bit vector for all targets. No translated profiles or live seam equivalence.
 for(int a=0;a<8;a++)for(int b=0;b<8;b++)for(int c=0;c<8;c++){
  unordered_set<string>A,B;for(int x=0;x<8;x++)for(int y=0;y<8;y++)for(int z=0;z<8;z++){
   string s(n,0),t(n,0);for(int j=0;j<n;j++){s[j]=hit[x][y][j]|hit[y][z][j]<<1|hit[z][a][j]<<2|hit[a][b][j]<<3; t[j]=(hit[b][c][j]|hit[c][x][j]<<1|hit[x][y][j]<<2|hit[y][z][j]<<3)<<4;}A.insert(s);B.insert(t);
  }
  for(auto &s:A)for(auto &t:B){uint32_t seen=0,twice=0;for(int j=0;j<n;j++){uint32_t mask=1u<<label[(unsigned char)(s[j]|t[j])];twice|=seen&mask;seen|=mask;}int v=2*__builtin_popcount(seen&~twice);best=max(best,v);visits++;if(best==2*n)return {best,visits};}
 }
 return {best,visits};
}
pair<int,long long> Gmax(Row&g){int n=g.n;vector<vector<uint64_t>>pos(9);uint64_t full=(1ull<<n)-1;
 for(int p=0;p<9;p++){set<uint64_t>S; for(char d='0';d<='9';d++){uint64_t m=0;for(int i=0;i<n;i++)if(p<(int)g.C[i].size()&&g.C[i][p]==d)m|=1ull<<i;S.insert(m==full?0:m);}pos[p].assign(S.begin(),S.end());}
 uint64_t h[9];long long cuts=0;int best=0;
 function<void(int)>go=[&](int p){if(p<9){for(auto x:pos[p]){h[p]=x;go(p+1);}return;}int hits[48][10]={};for(int i=0;i<n;i++)for(int j=0;j<9;j++)hits[i][j+1]=hits[i][j]+((h[j]>>i)&1);
 for(int k=1;k<9;k++){uint64_t s[2]={};uint64_t seen[2]={},twice[2]={};for(int i=0;i<n;i++){int v=hits[i][k]*10+hits[i][9]-hits[i][k];uint64_t m=1ull<<(v%64);twice[v/64]|=seen[v/64]&m;seen[v/64]|=m;}int score=2*(__builtin_popcountll(seen[0]&~twice[0])+__builtin_popcountll(seen[1]&~twice[1]));best=max(best,score);cuts++;}};go(0);return {best,cuts};
}
int main(){init();ifstream f("maxorbit.txt");vector<Row> V;Row r;while(f>>r.ix>>r.n>>r.R>>r.G){r.C.resize(r.n);for(auto&x:r.C)f>>x;V.push_back(r);}vector<array<long long,4>>out(V.size());atomic<int>bad=0;
#pragma omp parallel for schedule(dynamic,1)
for(int i=0;i<(int)V.size();i++){auto &g=V[i];auto [rv,visits]=Rmax(g);auto [gv,cuts]=Gmax(g);out[i]={rv,gv,visits,cuts};if(rv!=g.R||gv!=g.G)bad++;
#pragma omp critical
cerr<<g.ix<<" R "<<rv<<" G "<<gv<<" visits "<<visits<<" cuts "<<cuts<<" expected "<<g.R<<" "<<g.G<<"\n";
}long long jobs=0,cuts=0;ofstream o("maxorbit-results.tsv");for(int i=0;i<(int)V.size();i++){auto a=out[i];o<<V[i].ix<<" "<<a[0]<<" "<<a[1]<<" "<<a[2]<<" "<<a[3]<<"\n";jobs+=a[2];cuts+=a[3];}cout<<V.size()<<" groups; "<<jobs<<" full-mask joins; "<<cuts<<" G cuts; "<<bad<<" mismatches\n";return bad?1:0;}
