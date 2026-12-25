#include <bits/stdc++.h>
using namespace std;
int lcs(string a,string b){int p[10]={};for(char c:a){int d=0;for(int i=1;i<=b.size();i++){int prev=p[i];p[i]=c==b[i-1]?d+1:max(p[i],p[i-1]);d=prev;}}return p[b.size()];}
vector<string> bank(vector<string> C,int k,bool rev){
 for(auto&t:C)if(rev)reverse(t.begin(),t.end());
 int n=C.size();vector<vector<array<unsigned char,10>>> rows(k+1,vector<array<unsigned char,10>>(n));
 unordered_set<string> seen;
 function<void(int)>rec=[&](int depth){if(depth==k){string s(n,0);for(int i=0;i<n;i++){int v=0;for(int j=1;j<=C[i].size();j++)v|=(rows[depth][i][j]-rows[depth][i][j-1])<<(j-1);s[i]=v;}seen.insert(move(s));return;}
 for(char d='0';d<='9';d++){for(int i=0;i<n;i++){auto&prev=rows[depth][i];auto&next=rows[depth+1][i];for(int j=1;j<=C[i].size();j++)next[j]=d==C[i][j-1]?prev[j-1]+1:max(prev[j],next[j-1]);}rec(depth+1);}};
 rec(0);return vector<string>(seen.begin(),seen.end());
}
int main(){ifstream f("nonr-input.txt");int id,n,b,u,v;vector<string>C;while(f>>id>>n>>b>>u>>v){C.resize(n);for(auto&t:C)f>>t;if(id==34169)break;}if(id!=34169||n!=103||b!=19)return 2;
 vector<int>H,L;for(int i=0;i<n;i++){if(C[i].size()==6)H.push_back(i);else if(C[i].size()==8)L.push_back(i);else abort();}if(H.size()!=3||L.size()!=100)abort();
 int D=0;for(auto&a:C)for(auto&t:C)D=max(D,(int)a.size()-lcs(a,t));if(D!=6)abort();
 auto A=bank(C,4,false),B=bank(C,5,true);
 int table[2][256][256]={};for(int m:{6,8})for(int a=0;a<(1<<m);a++)for(int b2=0;b2<(1<<m);b2++){int best=0;for(int j=0;j<=m;j++)best=max(best,__builtin_popcount(a&((1<<j)-1))+__builtin_popcount(b2&((1<<(m-j))-1)));table[m==8][a][b2]=best;}
 map<string,vector<int>> a,b2;for(int i=0;i<A.size();i++){string h;for(int j:H)h.push_back(A[i][j]);a[h].push_back(i);}for(int i=0;i<B.size();i++){string h;for(int j:H)h.push_back(B[i][j]);b2[h].push_back(i);}
 // Another grouping/order, based on conventional DP profile vectors, then explicit sum on every surviving pair.
 long long coarse=0,scans=0,lightTests=0,full=0;int high=19;
 for(auto &[x,as]:a)for(auto &[y,bs]:b2){int mask=0;for(int j=0;j<3;j++)mask|=1<<table[0][(unsigned char)x[j]][(unsigned char)y[j]];if(__builtin_popcount(mask)<3){coarse+=1LL*as.size()*bs.size();continue;}
 for(int i:as)for(int j:bs){scans++;int bad=0,k=0;for(;k<L.size()&&bad<3;k++){int t=L[k],z=table[1][(unsigned char)A[i][t]][(unsigned char)B[j][t]];bad+=bool(mask&(1<<z));}lightTests+=k;if(bad>=3)continue;
 int ct[10]={};for(int t:L)ct[table[1][(unsigned char)A[i][t]][(unsigned char)B[j][t]]]++;int score=0;for(int z=0;z<10;z++)score+=(mask&(1<<z))?max(0,6-ct[z]):ct[z]==1;high=max(high,score);full++;}}
 cout<<"profiles "<<A.size()<<" "<<B.size()<<"; heavy classes "<<a.size()<<" "<<b2.size()<<"; collisions "<<coarse<<"; remaining "<<scans<<"; light tests "<<lightTests<<"; full "<<full<<"; capped upper "<<high<<"\n";return !(A.size()==3697&&B.size()==25547&&coarse==91314803&&scans==3132456&&high==19&&coarse+scans==1LL*A.size()*B.size());}
