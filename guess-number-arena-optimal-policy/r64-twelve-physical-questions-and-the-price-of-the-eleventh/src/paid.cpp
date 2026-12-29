#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int main(int ac,char**av){ifstream f(av[1]);string s;vector<string>T;U heavy=0;while(f>>s){assert(s.find('9')==string::npos);if(s.size()==7)heavy|=1ull<<T.size();T.push_back(s);}set<int>words[2];int n=T.size();
 for(auto&t:T)for(int type=0;type<2;type++)for(int m=0;m<(1<<(9-type));m++)if(__builtin_popcount((unsigned)m)==6){
 int d[9];fill(d,d+9,-1);function<void(int)> free=[&](int j){if(j==9){int x=0;for(int z:d)x=x*10+z;words[type].insert(x);return;}if(d[j]>=0)free(j+1);else{for(d[j]=0;d[j]<10;d[j]++)free(j+1);d[j]=-1;}};
 if(!type){if(m>>t.size())continue;for(int j=0;j<9;j++)if(m>>j&1)d[j]=t[j]-48;free(0);continue;}
 vector<pair<int,int>>runs;for(int j=0;j<8;){if(!(m>>j&1)){j++;continue;}int e=j;while(e<8&&(m>>e&1))e++;runs.emplace_back(j,e-j);j=e;}
 function<void(int)>assign=[&](int i){if(i==(int)runs.size()){free(0);return;}auto [j,k]=runs[i];for(int l=0;l+k<(int)t.size();l++){for(int h=0;h<=k;h++)d[j+h]=t[l+h]-48;assign(i+1);}for(int h=0;h<=k;h++)d[j+h]=-1;};assign(0);}
 int red[256];map<vector<int>,int>key;for(int m=0;m<256;m++){vector<int>r;int a=0;for(int i=0;i<9;i++)if(m>>i&1)a++;else if(a)r.push_back(a),a=0;sort(r.begin(),r.end());red[m]=key.emplace(r,key.size()).first->second;}
 vector<array<int,10>>pos(n);for(int i=0;i<n;i++){pos[i].fill(-20);for(int j=0;j<T[i].size();j++)pos[i][T[i][j]-48]=j;}
 for(int type=0;type<2;type++){map<int,long long>hist;int d[9];for(int z:words[type]){int v=z;for(int j=8;j>=0;j--)d[j]=v%10,v/=10;int m[64],h[64];for(int i=0;i<n;i++){m[i]=0;for(int j=0;j<9-type;j++){int p=pos[i][d[j]];m[i]|=(type?(p>=0&&pos[i][d[j+1]]==p+1):(p==j))<<j;}h[i]=__builtin_popcount((unsigned)m[i]);}
 for(int c=1;c<=(type?1:8);c++){int bits=(1<<c)-1;U one[100]{};for(int i=0;i<n;i++){int l=__builtin_popcount((unsigned)m[i]&bits);int j=type?red[m[i]]:l*10+h[i]-l;one[j]|=1ull<<i;}int sw=0;for(auto x:one)if(x&&!(x&(x-1)))sw+=1+!!(x&heavy);hist[sw]++;}}
 cout<<(type?"RED":"GREEN")<<" rare "<<words[type].size()<<" max "<<hist.rbegin()->first<<"\n";for(auto[k,v]:hist)cout<<k<<" "<<v<<"\n";}
}
