// Separate iterative literal-orbit check: choose the last target of each class,
// evaluate packed adjacent-pair realizations, not the author's prefix DFS.
#include <bits/stdc++.h>
using namespace std;
int main(){ vector<string> T;string t;int w;while(cin>>t>>w)T.push_back(t);assert(T.size()==105);
 unsigned char yes[105][100]{}; for(int i=0;i<105;i++)for(int j=1;j<(int)T[i].size();j++)yes[i][10*(T[i][j-1]-'0')+T[i][j]-'0']=1;
 // Six successive true adjacency flags determine counts for lengths 2..7.
 unsigned code[64]{};for(int s=0;s<64;s++){int runs[7]{};for(int j=0;j<6;){if(!(s>>j&1)){j++;continue;}int h=j;while(j<6&&s>>j&1)j++;runs[j-h]++;}for(int l=1;l<=6;l++){int k=0;for(int r=l;r<=6;r++)k+=(r-l+1)*runs[r];code[s]|=k<<(3*(l-1));}}
 auto edges=[](int x){array<int,6>a{};int d=x%10;x/=10;for(int j=5;j>=0;j--){a[j]=10*(x%10)+d;d=x%10;x/=10;}return a;};
 auto f=[&](int i,const array<int,6>& e){int m=0;for(int j=0;j<6;j++)m|=yes[i][e[j]]<<j;return code[m];};
 vector<int> ids[2],rep[2];for(int k=0;k<2;k++){map<unsigned,int> g;auto e=edges(k?6345215:6345125);for(int i=0;i<105;i++){auto c=f(i,e);auto [p,b]=g.emplace(c,g.size());if(b)rep[k].push_back(i);else rep[k][p->second]=i;ids[k].push_back(p->second);}assert(rep[k].size()==11);}
 vector<pair<int,int>> ans;uint64_t pass[2]{};for(int x=0;x<10000000;x++){auto e=edges(x);for(int k=0;k<2;k++){unsigned vv[11];bool good=true;for(int j=0;j<11;j++){vv[j]=f(rep[k][j],e);for(int r=0;r<j;r++)if(vv[r]==vv[j]){good=false;break;}if(!good)break;}if(!good)continue;pass[k]++;for(int j=0;j<105;j++)if(f(j,e)!=vv[ids[k][j]]){good=false;break;}if(good)ans.emplace_back(x,k);}}
 assert((ans==vector<pair<int,int>>{{6345125,0},{6345215,1}}));cout<<"ROOT physical all 10000000; last-representative injective: "<<pass[0]<<" "<<pass[1]<<"\n";for(auto [x,k]:ans)cout<<x<<" "<<k<<"\n";
}
