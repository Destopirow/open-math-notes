#include <bits/stdc++.h>
using namespace std;
constexpr int MX=134;
using U=uint64_t;
int N,H,weight[MX],pw[10],R[10],v[256],lead[256],trail[256],crossv[9][9],th;
string t[MX]; bool E[10][10][MX];
using Tab=vector<vector<int>>;
map<tuple<int,int,int>,Tab> memo;
Tab &price(int b,int F,int k=0);
Tab &price(int b,int F,int k){
 auto key=make_tuple(b,F,k);if(memo.count(key))return memo.at(key);
 Tab z(N+1,vector<int>(H+1,-1000000));
 if(k>1){
  auto&A=price(b,F,k/2);auto&B=price(b,F,k-k/2);
  for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int a=0;a<=n;a++)for(int x=max(0,h-n+a);x<=min(a,h);x++)z[n][h]=max(z[n][h],A[a][x]+B[n-a][h-x]);
 }else if(k==1)return price(b,F,0);
 else{
  z[0][0]=0;
  for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(0,(b+1)*(1+(h>0))-n-h);
  if(b>=3){int r=1;for(int w=1;w<=9;w++)if(!(F&(1<<w)))r=max(r,R[w]);auto&A=price(b-2,F,r);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
  if(b>=2)for(int w=1;w<=9;w++)if(F&(1<<w)){auto&A=price(b-1,F^(1<<w),R[w]);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
 }
 return memo.emplace(key,move(z)).first->second;
}
int lcs(string a,string b){int d[10]{};for(char c:a){int prev=0;for(int j=1;j<=int(b.size());j++){int x=d[j];d[j]=max({d[j],d[j-1],prev+(c==b[j-1])});prev=x;}}return d[b.size()];}
int main(){while(cin>>t[N]>>weight[N]){H+=weight[N]-1;N++;if(N==MX)break;}pw[0]=1;for(int i=1;i<=9;i++)pw[i]=pw[i-1]*10;for(int x=0;x<256;x++)for(int len=1;len<=8;len++)for(int j=0;j<=8-len;j++)if(((x>>j)&((1<<len)-1))==((1<<len)-1))v[x]+=pw[len-1];
 int D=0;set<string> sets;for(int i=0;i<N;i++){auto s=t[i];sort(s.begin(),s.end());sets.insert(s);for(int j=0;j<i;j++)D=max(D,int(max(t[i].size(),t[j].size()))-lcs(t[i],t[j]));}
 int variable[9]{};for(int j=0;j<9;j++){set<char>s;for(int i=0;i<N;i++)s.insert(j<int(t[i].size())?t[i][j]:'-');variable[j]=s.size()>1;}
 for(int j=1;j<=9;j++){set<int>r;for(int m=0;m<(1<<(j-1));m++)r.insert(v[m]);int green=2;for(int cut=1;cut<j;cut++)green=max(green,(1+accumulate(variable,variable+cut,0))*(1+accumulate(variable+cut,variable+j,0)));R[j]=max({int(r.size()),min(j+1,int(sets.size())),1+min(j,D),green});}R[1]=2;R[2]=3;R[3]=4;R[4]=5;R[7]=(N==134?12:14);
 cout<<N<<" Y rank "<<sets.size()<<" L rank "<<D+1<<" paid shape upper Y/L "<<price(4,158,sets.size())[N][H]<<" "<<price(4,158,D+1)[N][H]<<endl;}
