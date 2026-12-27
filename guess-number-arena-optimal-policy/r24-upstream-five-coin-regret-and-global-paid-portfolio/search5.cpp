#include <cstdio>
#include <string>
#include <vector>
#include <map>
#include <unordered_set>
#include <iostream>
#include <algorithm>
#include <array>
using namespace std;
struct S{int n;int p[10],a[10],w,e[100];};
int FAC[]={1,1,2,6,24,120,720,5040,40320,362880};
struct Opt{int z=-100000,op=-1,k=0,cut=0,dd[10]{};};
struct G{int u,m,n,W=0,h=0,dd[10],lim; vector<S>s; Opt opt; int q[14][15],gu[128],gw[128],ids[14]; unsigned long visits=0;
void test(int k,bool allm){visits++;int tg=k==1?1:k-1;int sel[14],steps=3+tg;
for(int i=0;i<n;i++){auto&t=s[i];int y=0,ell=0,tail[10]{},v=0,gr=0;for(int j=0;j<k;j++){int d=dd[j],b=t.p[d];if(b>=0){y++;int l=0;while(l<ell&&tail[l]<b)l++;tail[l]=b;ell=max(ell,l+1);}if(j&&t.e[dd[j-1]*10+d])v|=1<<(j-1);if(j<t.n&&t.a[j]==d)gr|=1<<j;}q[0][i]=y;q[1][i]=ell;q[2][i]=rc[v];int t0=__builtin_popcount((unsigned)gr);for(int j=0;j<tg;j++){int c=k==1?0:j+1;int l=__builtin_popcount((unsigned)(gr&((1<<c)-1)));q[3+j][i]=10*l+t0-l;}}
for(int op=0;op<steps;op++){int nx=0;for(int i=0;i<n;i++){int t=q[op][i];if(!gw[t])ids[nx++]=t;gw[t]+=s[i].w;gu[t]=max(gu[t],s[i].w);}int v=0;for(int j=0;j<nx;j++){int t=ids[j];v+=max(0,5*gu[t]-gw[t]);gw[t]=gu[t]=0;}if(v>opt.z){opt.z=v;opt.op=min(op,3);opt.cut=op>=3&&k>1?op-2:0;opt.k=k;copy(dd,dd+k,opt.dd);}if(v==lim)return;}}
static int rc[256];
void search(int j,int k){if(opt.z==lim)return;if(j==k){test(k,0);return;}for(int d=0;d<10;d++){dd[j]=d;search(j+1,k);if(opt.z==lim)return;}}
void go(){lim=4*W;for(int k=1;k<=9;k++)if(!(m>>k&1)&&opt.z<lim){for(auto&t:s)for(int shift=0;shift<t.n&&opt.z<lim;shift++){for(int j=0;j<k;j++)dd[j]=t.a[(shift+j)%t.n];test(k,0);reverse(dd,dd+k);test(k,0);}}
for(int k=1;k<=4;k++)if(!(m>>k&1)&&opt.z<lim)search(0,k);
}
};int G::rc[256]={};
int main(){ios::sync_with_stdio(false);int id,M,u,n;map<vector<int>,int>rc;for(int k=0;k<256;k++){vector<int> v;for(int j=1;j<=8;j++){int cnt=0;for(int i=0;i+j<=8;i++)cnt+=((k>>i)&((1<<j)-1))==((1<<j)-1);v.push_back(cnt);}auto p=rc.emplace(v,(int)rc.size());G::rc[k]=p.first->second;}
while(cin>>id>>M>>u>>n){G g{};g.m=M;g.u=u;g.n=n;for(int i=0;i<n;i++){string t;cin>>t;S z{};z.n=t.size();fill(z.p,z.p+10,-1);for(int j=0;j<z.n;j++){int d=t[j]-48;z.p[d]=j;z.a[j]=d;if(j)z.e[z.a[j-1]*10+d]=1;}z.w=FAC[9-z.n];g.W+=z.w;g.s.push_back(z);}g.go();if(g.opt.z>u){cout<<id<<" "<<u<<" "<<g.opt.z<<" "<<g.W<<" "<< "YLRG"[g.opt.op]<<" ";for(int i=0;i<g.opt.k;i++)cout<<g.opt.dd[i];cout<<" "<<g.opt.cut<<" "<<g.visits<<"\n";}}
}
