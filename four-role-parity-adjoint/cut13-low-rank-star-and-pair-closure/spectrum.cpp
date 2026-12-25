#include <bits/stdc++.h>
using namespace std;
struct V{vector<int> h,K;int n;};
int pc(int v){return __builtin_popcount((unsigned)v);}
map<int,int> closure(int n){map<int,int>M;vector<int> sizes;function<void(int,int)> search=[&](int left,int hi){if(left){for(int a=1;a<=min(left,hi);a++){sizes.push_back(a);search(left-a,a);sizes.pop_back();}return;}vector<int> lab;for(int i=0;i<(int)sizes.size();i++)for(int j=0;j<sizes[i];j++)lab.push_back(i);vector<int> e;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)if(lab[i]==lab[j])e.push_back((1<<i)|(1<<j));set<int> four;for(int a:e)for(int b:e)if(!(a&b))four.insert(a|b);int x=e.size(),y=four.size();if(!M.count(x)||M[x]>y)M[x]=y;};search(n,n);return M;}
void run(int n){int m=n/2,K=1<<(n-8),N=128;vector<int> sq(m+1),ord={0,1,3,2};for(int i=4;i<=m-2;i++)ord.push_back(i);if(m-2<3)throw 1;vector<vector<int>> kw(m+1,vector<int>(m+1));for(int j=0;j<=m;j++){int w=n-2*j;sq[j]=w*w;vector<int>P(n+1);P[0]=1;for(int p=0;p<n;p++)for(int k=p+1;k>=1;k--)P[k]+=P[k-1]*(p<j?-1:1);for(int l=0;l<=m;l++)kw[l][j]=P[2*l];}
 // enumerate the two remaining lowest bins by solving the sum and raw second moment.
 vector<V> B,A;vector<int> h(m+1);long long cnt=0,parity=0;
 function<void(int,int,int)> go=[&](int i,int rem,int num){if(i==(int)ord.size()){int diff=sq[m-1]-sq[m],left=rem-num*sq[m];if(left<0||left%diff||left/diff>num)return;h[m-1]=left/diff;h[m]=num-h[m-1];cnt++;if(n%2==0){int s=0;for(int a=0;a<=m;a+=2)s+=h[a];if(s!=0&&s!=64&&s!=128)return;}parity++;vector<int>D;int ab=0,tot=0,non=0;for(int j=0;j<=m;j++){int v=0;for(int t=0;t<=m;t++)v+=kw[j][t]*h[t];if(v%N)return;v/=N;if((j==1&&v!=0)||(j==m&&abs(v)>1))return;ab+=abs(v);tot+=v;D.push_back(v);}if(ab>K||tot!=h[0]*K)return;for(int j=0;j<=m;j++)if((n-2*j)%3)non+=h[j];B.push_back({h,D,non});return;}
 int j=ord[i],lim=min(num,(rem-num*sq[m])/(sq[j]-sq[m]));if(j==0)lim=min(lim,1);for(int v=0;v<=lim;v++){h[j]=v;go(i+1,rem-v*sq[j],num-v);}};
 go(0,N*n,N);int un=0;auto C=closure(n);for(auto&v:B)if(v.h[0]==1&&*min_element(v.K.begin(),v.K.end())>=0){un++;if(C.count(v.h[2])&&v.h[4]>=C[v.h[2]])A.push_back(v);}
 vector<int> best(m+1,999);int signedN=0;for(auto&v:B){bool ok=false;for(auto&a:A){bool good=true;for(int j=0;j<=m;j++)if(a.K[j]<abs(v.K[j])||(a.K[j]-v.K[j])%2){good=false;break;}if(good){ok=true;break;}}if(ok){signedN++;for(int j=0;j<=m;j++)if(v.h[j])best[j]=min(best[j],v.n);}}
 cout<<n<<" moment="<<cnt<<" parity="<<parity<<" bank="<<B.size()<<" un="<<un<<" after="<<A.size()<<" marked="<<signedN<<" min11="<<C[11]<<" best=";for(int v:best)cout<<v<<",";cout<<endl;
}
int main(){for(int n:{13,14,15})run(n);}
