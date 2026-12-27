#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
int fact(int n){int p=1;for(int k=2;k<=n;k++)p*=k;return p;}
int obs(const string&t,const string&q,int typ){
 int n=t.size(),m=q.size();
 if(typ==137){int v=0;for(char c:q)v+=t.find(c)!=string::npos;return v;}
 if(typ==138){int a[10][10]={};for(int i=1;i<=n;i++)for(int j=1;j<=m;j++)a[i][j]=max({a[i-1][j],a[i][j-1],a[i-1][j-1]+(t[i-1]==q[j-1])});return a[n][m];}
 if(typ==139){int v=0;for(int k=m;k>=2;k--){int d=0;for(int i=0;i+k<=m;i++){bool hit=false;for(int j=0;j+k<=n;j++){bool yes=true;for(int r=0;r<k;r++)if(q[i+r]!=t[j+r]){yes=false;break;}if(yes){hit=true;break;}}d+=hit;}v=10*v+d;}return v;}
 int l=0,r=0;for(int i=0;i<min(n,m);i++)if(q[i]==t[i]){if(i<typ-128)l++;else r++;}return l*10+r;
}
vector<int> partition(const vector<string>&C,const string&q,int type){map<int,int> cells;for(int i=0;i<(int)C.size();i++)cells[obs(C[i],q,type)]|=1<<i;vector<int> p;for(auto [y,z]:cells)p.push_back(z);sort(p.begin(),p.end());return p;}
struct Engine {
 vector<string>C;int n,U,weight[64]={},largest[64]={};vector<vector<int>> B[4]; pair<int,int> memo[6][16][64];bool seen[6][16][64]={};
 Engine(vector<string> c):C(c),n(C.size()),U((1<<n)-1){for(int s=1;s<=U;s++)for(int i=0;i<n;i++)if(s>>i&1){int w=fact(9-C[i].size());weight[s]+=w;largest[s]=max(largest[s],w);}}
 int H(int b,int s){return max(0,(b+1)*largest[s]-weight[s]);}
 void gen(){int lim=1;for(int k=1;k<=4;k++){lim*=10;set<vector<int>>p;for(int j=0;j<lim;j++){string q=to_string(lim+j).substr(1);for(int t=137;t<=139;t++)p.insert(partition(C,q,t));if(k==1)p.insert(partition(C,q,128));else for(int c=1;c<k;c++)p.insert(partition(C,q,128+c));}for(auto x:p)B[k-1].push_back(x);}}
 pair<int,int> v(int b,int m,int s){if(seen[b][m][s])return memo[b][m][s];int lo=H(b,s),hi=lo;const int ub=max(lo,max(0,b-1)*weight[s]);if(b>=2){hi=max(hi,max(0,b-2)*weight[s]);for(int j=0;j<4;j++)if(m>>j&1){set<vector<int>>rows;for(auto &p:B[j]){vector<int>z;for(int a:p)if(a&s)z.push_back(a&s);sort(z.begin(),z.end());rows.insert(z);}for(auto &p:rows){int l=0,h=0;for(int z:p){auto [a,c]=v(b-1,m^(1<<j),z);l+=a;h+=c;}lo=max(lo,l);hi=max(hi,h);if(lo==ub){hi=ub;goto done;}}}}done:seen[b][m][s]=true;return memo[b][m][s]={lo,min(hi,ub)};}
};
int main(int argc,char**argv){int lane=atoi(argv[1]),lanes=atoi(argv[2]);ios::sync_with_stdio(false);int id,n;
while(cin>>id>>n){vector<string>C(n);for(auto&w:C)cin>>w;int k;cin>>k;vector<tuple<int,string,int>> old(k);for(auto &[ix,q,t]:old)cin>>ix>>q>>t;if(id%lanes!=lane)continue;
 Engine e(C);bool perfect=true;vector<vector<int>> ps;for(auto &[ix,q,t]:old){auto p=partition(C,q,t);ps.push_back(p);perfect &= (p.size()==n&&q.size()<=4);}
 pair<int,int> f;if(perfect)f={4*e.weight[e.U],4*e.weight[e.U]};else {e.gen();f=e.v(5,15,e.U);}cout<<id<<" "<<f.first<<" "<<f.second<<" "<<perfect;
 for(int i=0;i<k;i++){auto [ix,q,t]=old[i];int l=0,h=0;if(perfect)l=h=4*e.weight[e.U];else{int b=q.size()<=4?4:3,m=q.size()<=4?15^(1<<(q.size()-1)):15;for(int s:ps[i]){auto [a,c]=e.v(b,m,s);l+=a;h+=c;}}
 cout<<" "<<ix<<" "<<l<<" "<<h;}
 cout<<"\n";}
}
