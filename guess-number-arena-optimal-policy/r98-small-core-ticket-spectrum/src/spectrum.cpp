// Enumerate extreme normalized fractional packings with an integral and a small unsaturated part.
#include <algorithm>
#include <array>
#include <numeric>
#include <vector>
#include <map>
#include <set>
#include <string>
#include <iostream>
#include <functional>
#include <cstdlib>
#include <cassert>
using namespace std;using ll=long long;
ll det(vector<vector<ll>> a){int n=a.size();ll last=1,sg=1;for(int k=0;k<n;k++){int j=k;while(j<n&&!a[j][k])++j;if(j==n)return 0;if(k!=j){swap(a[k],a[j]);sg=-sg;}if(k+1==n)return sg*a[k][k];for(j=k+1;j<n;j++)for(int i=k+1;i<n;i++){ll x=a[j][i]*a[k][k]-a[j][k]*a[k][i];assert(!(x%last));a[j][i]=x/last;}last=a[k][k];}return sg;}
bool fullrank(const vector<int>&rows,int n){int a[9][9]={},rk=0;for(auto m:rows){int v[9]={};for(int i=0;i<n;i++)v[i]=m>>i&1;for(int i=0;i<n;i++)if(v[i]){if(!a[i][i]){copy(v,v+n,a[i]);++rk;break;}int u=v[i],t=a[i][i];for(int k=i;k<n;k++)v[k]=((v[k]*t-u*a[i][k])%257+257)%257;}if(rk==n)return true;}return false;}
int H[]={1,1,1,2,3,6,14,32,76}; // floor(sqrt((r+1)^(r+1)) / 2^r), r<=8.
int m,t,r,D,S,q[9],n,lo,ld,hi,hd;bool eq;ll nvec,nrank,nbal;
map<pair<int,int>,string> examples;
string vec(const vector<int>&v){string s;for(int x:v)s+=(s.empty()?"":",")+to_string(x);return s;}
void leaf(){int g=D;for(int i=0;i<r;i++)g=gcd(g,q[i]);if(g!=1)return;++nvec;
 vector<int> rows;int subs[256]={};for(int mask=1;mask<(1<<r);mask++){subs[mask]=subs[mask&(mask-1)]+q[__builtin_ctz(mask)];if(subs[mask]==D)rows.push_back(mask);}
 if((int)rows.size()<r||!fullrank(rows,r))return;++nrank;
 vector<int>ix(r),mult;for(int i=0;i<r;i++){if(!i||q[i]!=q[i-1])mult.push_back(0);ix[i]=mult.size()-1;++mult.back();}
 set<vector<int>> patterns;for(int mask:rows){vector<int>v(mult.size());for(int i=0;i<r;i++)if(mask>>i&1)++v[ix[i]];patterns.insert(v);}
 vector<vector<int>>pat(patterns.begin(),patterns.end());int u=mult.size(),K=pat.size();vector<int>ids;string dual;
 function<bool(int)> test=[&](int a){if((int)ids.size()==u){vector<vector<ll>>M(u,vector<ll>(u));for(int j=0;j<u;j++)for(int i=0;i<u;i++)M[i][j]=pat[ids[j]][i];ll den=det(M);if(!den)return false;string s;
 for(int j=0;j<u;j++){auto B=M;for(int i=0;i<u;i++)B[i][j]=mult[i];ll z=det(B);if((z<0&&den>0)||(z>0&&den<0))return false;if(z){int G=gcd(abs(z),abs(den));s+=vec(pat[ids[j]])+":"+to_string(abs(z)/G)+"/"+to_string(abs(den)/G)+";";}}
 dual=s;return true;}for(int j=a;j<=K-(u-(int)ids.size());j++){ids.push_back(j);if(test(j+1))return true;ids.pop_back();}return false;};
 if(!test(0))return;++nbal;int a=t*D+S,b=D,z=gcd(a,b);auto k=make_pair(a/z,b/z);cout<<"type "<<k.first<<"/"<<k.second<<" "<<m<<" "<<t<<" "<<D<<" "<<vec(vector<int>(q,q+r))<<" "<<dual<<"\n";if(!examples.count(k))examples[k]=to_string(m)+" "+to_string(t)+" "+to_string(D)+" "+vec(vector<int>(q,q+r))+" "+dual;
}
void visit(int i,int floor,int left){if(i==r){if(left==0)leaf();return;}int N=r-i;for(int v=max(floor,left-(N-1)*(D-1));v<=min(D-1,left/N);v++){q[i]=v;visit(i+1,v,left-v);}}
int main(int ac,char**av){assert(ac==7);n=atoi(av[1]);lo=atoi(av[2]);ld=atoi(av[3]);hi=atoi(av[4]);hd=atoi(av[5]);eq=atoi(av[6]);
 for(m=1;m<=n;m++)for(t=0;t<=m;t++){r=m-t;if(!r){if(((t*ld>lo)||(eq&&t*ld==lo))&&t*hd<=hi)examples[{t,1}]=to_string(m)+" "+to_string(t)+" - - -";continue;}
 // r <= 2(m-L) thus r/2 <= m-L (equality allowed)
 if((2*m-r)*ld<2*lo||(!eq&&(2*m-r)*ld==2*lo))continue;
 assert(r<=8);for(D=2;D<=H[r];D++){for(S=r;S<=r*(D-1)&&2*S<=r*D;S++){
 int a=t*D+S;if(a*ld<lo*D||(!eq&&a*ld==lo*D)||a*hd>hi*D||S-D>H[r])continue;
 visit(0,1,S);
 }}}cout<<"candidate_vectors "<<nvec<<" full_rank "<<nrank<<" positive_cover "<<nbal<<" distinct_values "<<examples.size()<<"\n";
 for(auto&[k,s]:examples)cout<<k.first<<"/"<<k.second<<" "<<s<<"\n";
}
