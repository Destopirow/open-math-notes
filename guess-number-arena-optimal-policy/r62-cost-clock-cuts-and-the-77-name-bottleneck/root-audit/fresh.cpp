#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 vector<string>T;string t;ifstream f(argv[1]);while(f>>t)T.push_back(t);int n=T.size();vector<int> cap(n+1);vector<array<int,10>>pos(n);for(int i=0;i<n;i++){pos[i].fill(-1);for(int j=0;j<T[i].size();j++)pos[i][T[i][j]-48]=j;}
 for(int w:{1,2,3,5}){
  int l=1;for(int i=0;i<w;i++)l*=10;
  unordered_set<string>part;long long raw=0;
  vector<int> rk,pi(n+1);for(int a=0;a<l;a++){
   string q=to_string(a);q=string(w-q.size(),'0')+q;vector<array<int,9>>rs(n);
   for(int i=0;i<n;i++){
    int hit=0, pref=0,lcs[10]{},hits[10]{};
    for(int j=0;j<w;j++){int x=q[j]-48;hit+=pos[i][x]>=0;pref+=pos[i][x]==j;hits[j]=pref;int old=0;for(int k=1;k<=T[i].size();k++){int tmp=lcs[k];lcs[k]=q[j]==T[i][k-1]?old+1:max(lcs[k],lcs[k-1]);old=tmp;}}
    rs[i][0]=hit;rs[i][1]=lcs[T[i].size()];int red=0;for(int j=2;j<=w;j++){int c=0;for(int k=0;k+j<=w;k++)c+=T[i].find(q.substr(k,j))!=string::npos;red=red*10+c;}rs[i][2]=red;
    for(int j=w==1?0:1;j<w;j++){int left=j?hits[j-1]:0;rs[i][3+j]=left*10+pref-left;}
   }
   for(int k=0;k<w+3;k++){
    if(k==3&&w>1)continue;
    ++raw;int labels[10000],used=0;fill(labels,labels+10000,-1);string key(n,'\0');vector<int>sz;
    for(int i=0;i<n;i++){int r=rs[i][k];if(labels[r]<0){labels[r]=used++;sz.push_back(0);}key[i]=labels[r];sz[labels[r]]++;}
    if(!part.insert(key).second)continue;
    sort(sz.rbegin(),sz.rend());rk.resize(max(rk.size(),sz.size()));for(int j=0;j<sz.size();j++)rk[j]=max(rk[j],sz[j]);vector<int>acc(1);for(int x:sz)acc.push_back(acc.back()+x);for(int m=1;m<=n;m++){for(int s=min(m,(int)sz.size());s>pi[m];s--)if(m<=s+acc[sz.size()-s]){pi[m]=s;break;}cap[m]=max(cap[m],pi[m]);}
   }
  }
  cout<<w<<" "<<raw<<" "<<part.size()<<" rank";for(int x:rk)cout<<" "<<x;cout<<endl;
 }
 cout<<"CAP";for(int m=1;m<=n;m++)cout<<" "<<cap[m];cout<<endl;
}
