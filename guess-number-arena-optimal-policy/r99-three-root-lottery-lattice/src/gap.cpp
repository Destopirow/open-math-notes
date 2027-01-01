// Verifier II for the open 79/8--89/9 gap. Only a necessary full-rank test is needed.
#include<cassert>
#include<algorithm>
#include<array>
#include<iostream>
#include<vector>
#include<numeric>
#include<set>
#include<cmath>
using namespace std;using L=long long;
int pow251(int a,int n){int out=1;while(n){if(n&1)out=out*a%251;a=a*a%251;n/=2;}return out;}
int main(){L vectors=0,ranked=0;for(int t=0;t<=14;t++)for(int r=1;t+r<=14;r++){
 if((2*t+r)*8<=158)continue;assert(r<=8);
 L prod=1;for(int k=0;k<=r;k++)prod*=r+1;int B=0;while((L)(B+1)*(B+1)*(1LL<<(2*r))<=prod)B++;
 for(int d=1;d<=B;d++)for(int sum=r;sum<=min({(int)(d+B),r*d/2,r*(d-1)});sum++){
 int T=d*t+sum;if(8*T<=79*d || 9*T>89*d)continue;
 int q[9]{};
 auto enumerate=[&](auto&&next,int k,int maxq,int s)->void{
 if(k){for(int a=min(maxq,s-k+1);a*k>=s;a--){if(a<1)break;q[k-1]=a;next(next,k-1,a,s-a);}return;}
 if(s)return;int g=d;for(int i=0;i<r;i++)g=gcd(g,q[i]);if(g!=1)return;vectors++;
 vector<int>sub;int weights[256]={};for(int i=0;i<r;i++)for(int m=0;m<1<<i;m++){int z=m+(1<<i);weights[z]=q[i]+weights[m];if(weights[z]==d)sub.push_back(z);}
 if((int)sub.size()<r)return;
 vector<array<int,8>>mat;for(int m:sub){array<int,8>x{};for(int j=0;j<r;j++)x[j]=(m>>j)&1;mat.push_back(x);}
 int rank=0;for(int j=0;j<r;j++){int i=rank;while(i<(int)mat.size()&&mat[i][j]==0)i++;if(i==(int)mat.size())continue;swap(mat[i],mat[rank]);int iv=pow251(mat[rank][j],249);for(int k=rank+1;k<(int)mat.size();k++){int z=mat[k][j]*iv%251;for(int h=j;h<r;h++)mat[k][h]=(mat[k][h]-z*mat[rank][h]%251+251)%251;}rank++;}
 if(rank!=r)return;ranked++;cout<<"ranked "<<t<<" "<<r<<" "<<d<<" "<<sum;for(int i=0;i<r;i++)cout<<" "<<q[i];cout<<"\n";assert(9*T==89*d&&r==6&&t==8&&d==9);
 };enumerate(enumerate,r,d-1,sum);
 }}cout<<"candidate vectors "<<vectors<<" full rank "<<ranked<<"\n";assert(vectors==348890&&ranked==1);}
