#include <array>
#include <vector>
#include <cassert>
#include <iostream>
#include <algorithm>
using namespace std;using R=array<int,8>;
int C(int n,int k){if(k<0||k>n)return 0;int a=1;for(int i=1;i<=k;i++)a=a*(n-i+1)/i;return a;}
int K(int l,int j){int v=0;for(int i=0;i<=l;i++)v+=(i&1?-1:1)*C(j,i)*C(15-j,l-i);return v;}
vector<pair<R,R>> all;R b{};
void test(){
 R A{};int norm=0,sum=0;
 for(int l=0;l<=7;l++){int v=0;for(int j=0;j<=7;j++)v+=b[j]*K(2*l,j);if(v%128)return;A[l]=v/128;norm+=abs(A[l]);sum+=A[l];}
 if(norm>128||A[1]!=0||abs(A[7])>1||sum!=128*b[0])return;
 all.push_back({b,A});
}
void search(int j,int count,int sq){
 if(j==6){ // final two weights 3,1
  int d=sq-count;if(d<0||d%8||d/8>count)return;b[6]=d/8;b[7]=count-b[6];test();return;
 }
 int w=15-2*j;int maxn=min(count,(sq-count)/(w*w-1));if(j==0)maxn=min(maxn,1);
 for(int k=0;k<=maxn;k++){b[j]=k;search(j+1,count-k,sq-k*w*w);}
}
int main(){search(0,128,128*15);vector<R> U;for(auto &[b,A]:all)if(b[0]&&*min_element(A.begin(),A.end())>=0)U.push_back(A);
 int n=0;R best;best.fill(999);for(auto &[b,A]:all){bool ok=false;for(auto &u:U){bool yes=true;for(int l=0;l<=7;l++)if(u[l]<abs(A[l])||(u[l]-A[l])%2){yes=false;break;}if(yes){ok=true;break;}}if(!ok)continue;n++;int support=0;for(int j=0;j<=7;j++)if((15-2*j)%3)support+=b[j];for(int j=0;j<=7;j++)if(b[j])best[j]=min(best[j],support);}
 cout<<"actual integer second-moment/Krawtchouk raw "<<all.size()<<" unmarked "<<U.size()<<" compatible "<<n<<" minima";for(int v:best)cout<<" "<<v;cout<<"\n";assert(all.size()==8396&&U.size()==1609&&n==7264&&best==R({51,27,30,27,27,27,27,27}));}
