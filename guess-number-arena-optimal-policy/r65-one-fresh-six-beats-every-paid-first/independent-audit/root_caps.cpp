#include <algorithm>
#include <array>
#include <fstream>
#include <iostream>
#include <vector>
#include <cassert>
using namespace std;
int R[2][7][30],T[2][7][30],U[2][7][64][277];
const int bad=-100000;
vector<int> combine(vector<int> a,const int* v,int max_per,int max_total) {
 vector<int> b(a.size(),bad);
 for(int n=0;n<(int)a.size();n++)if(a[n]>=0)
  for(int k=0;k<=max_per && n+k<=max_total;k++)
   b[n+k]=max(b[n+k],a[n]+v[k]);
 return b;
}
int main() {
 ifstream in("cert/profiles");int w,l,j,r,t;
 while(in>>w>>l>>j>>r>>t){R[l][w][j]=r;T[l][w][j]=t;}
 for(int l=0;l<2;l++){
  int n=l?20:276;
  for(int b=0;b<=6;b++)for(int f=0;f<64;f++){
   for(int m=1;m<=n;m++)U[l][b][f][m]=max(0,b+1-m);
   if(b<2)continue;
   for(int x=0;x<=6;x++){
    if(x && !(f&(1<<(x-1))))continue;
    int f2=x?f^(1<<(x-1)):f, b2=b-(x?1:2);
    vector<int>a(n+1,bad);a[0]=0;
    for(int z=29;z>=0;z--){
      int r=x?R[l][x][z]:n,t=x?T[l][x][z]:n;
      if(r) a=combine(move(a),U[l][b2][f2],r,t);
    }
    for(int m=0;m<=n;m++)U[l][b][f][m]=max(U[l][b][f][m],a[m]);
   }
  }
 }
 for(int spent=0;spent<=6;spent++){
  int b=spent?6:5,f=spent?63^(1<<(spent-1)):63;
  int n[]={256,8,6,6};int sum=0;
  cout<<spent;
  for(int i=0;i<4;i++){int val=U[0][b][f][n[i]]*(i?2:1);cout<<" "<<val;sum+=val;}
  cout<<" oracle "<<sum<<"\n";
 }
 for(int spent=0;spent<=6;spent++){
  int b=spent?6:5,f=spent?63^(1<<(spent-1)):63;
  vector<int> ans(31);
  for(int l=0;l<2;l++){
   int n=l?20:276;vector<int>a(n+1,bad);a[0]=0;
   for(int k=1;k<=30;k++){a=combine(move(a),U[l][b][f],n,n);ans[k]+=a[n];}
  }
  cout<<spent;
  for(int k=1;k<=30;k++)cout<<" "<<ans[k];
  cout<<"\n";
 }
 ofstream out("root-caps.tsv");
 for(int l=0;l<2;l++)for(int b=0;b<=6;b++)for(int f=0;f<64;f++)for(int n=0;n<=(l?20:276);n++)out<<l<<" "<<b<<" "<<f<<" "<<n<<" "<<U[l][b][f][n]<<"\n";
}
