#include <bits/stdc++.h>
using namespace std;
// Independent RED signature is an integer encoding of literal histogram of lengths of true edge runs.
// No reliance on the author's additive table or compressed run-boundary profile.
int main(){int n,m;cin>>n>>m;vector<int>width(m);for(auto&w:width)cin>>w;
vector<string>T(n);for(auto&t:T)cin>>t;unsigned edge[10][10]={};
for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(int i=0;i<n;i++){string s;s+=char(48+a);s+=char(48+b);if(T[i].find(s)!=string::npos)edge[a][b]|=1u<<i;}
for(int w:width){if(w==1)continue;int cut=w/2,L=cut,R=w-cut;vector<int>code(1<<(w-1));
for(int x=0;x<(1<<(w-1));x++){int run=0,z=0;for(int j=0;j<w;j++)if(x>>j&1)run++;else if(run){z+=1<<(3*(run-1));run=0;}code[x]=z;}
using V=vector<unsigned>;array<vector<V>,10>left,right;
auto gen=[&](int len,bool l,array<vector<V>,10>&out){
 int tot=1;for(int j=0;j<len;j++)tot*=10;array<set<V>,10>seen;
 for(int num=0;num<tot;num++){int q[9],z=num;for(int j=0;j<len;j++){q[j]=z%10;z/=10;}
 V v(n);for(int j=0;j<len-1;j++){unsigned p=edge[q[j]][q[j+1]];for(int i=0;i<n;i++)v[i]|=((p>>i)&1)<<j;}
 int d=l?q[len-1]:q[0];if(seen[d].insert(v).second)out[d].push_back(move(v));}
};gen(L,true,left);gen(R,false,right);
int best=0;long long pairs=0;
for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(auto&l:left[a])for(auto&r:right[b]){
 int v[32],count=0;for(int i=0;i<n;i++)v[i]=code[l[i]|(((edge[a][b]>>i)&1)<<(L-1))|(r[i]<<L)];
 for(int i=0;i<n;i++){bool unique=true;for(int j=0;j<n;j++)if(i!=j&&v[i]==v[j]){unique=false;break;}count+=unique;}
 best=max(best,count);pairs++;}
 cout<<w<<" "<<best<<" "<<pairs<<"\n";
 if(w==9)assert(best==9);
}
}
