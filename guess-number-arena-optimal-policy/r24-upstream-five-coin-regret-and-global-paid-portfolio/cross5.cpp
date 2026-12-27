#include <iostream>
#include <vector>
#include <string>
#include <array>
#include <set>
#include <map>
#include <algorithm>
using namespace std;typedef vector<int> V;int F[]={1,1,2,6,24,120,720,5040,40320,362880};
V labels(const vector<string>&C,const string&q,int typ){V a;for(auto&s:C){int r=0;if(typ==137){for(auto c:q)r+=s.find(c)!=string::npos;}else if(typ==138){int d[10]{};for(auto c:q){int b=0;for(int i=0;i<s.size();i++){int x=d[i+1];d[i+1]=max(max(x,d[i]),b+(s[i]==c));b=x;}}r=d[s.size()];}else if(typ==139){for(int k=2;k<=q.size();k++){int ct=0;for(int i=0;i+k<=q.size();i++)ct+=(s.find(q.substr(i,k))!=string::npos);r=r*(q.size()+1)+ct;}}else{int c=typ-128,b=0;for(int i=0;i<q.size()&&i<s.size();i++)if(q[i]==s[i]){if(i<c)r++;else b++;}r=10*r+b;}a.push_back(r);}return a;}
int code(const V&v){int labs[6]{},n=0,out=0;for(int i=0;i<v.size();i++){int j=0;while(j<n&&labs[j]!=v[i])j++;if(j==n)labs[n++]=v[i];out|=j<<(3*i);}return out;}
int main(int argc,char**argv){ios::sync_with_stdio(false);int id,n;while(cin>>id>>n){vector<string>C(n);for(auto&w:C)cin>>w;int k;cin>>k;bool simple=true;V old;map<int,int> iw;for(int i=0;i<k;i++){int j,t;string q;cin>>j>>q>>t;V v=labels(C,q,t);if(set<int>(v.begin(),v.end()).size()!=n||q.size()>4)simple=false;old.push_back(code(v));}
cout<<"["<<id<<","<<simple<<",[";for(int i=0;i<old.size();i++){if(i)cout<<",";cout<<old[i];}cout<<"],[";if(!simple){for(int wid=1,lim=10;wid<=4;wid++,lim*=10){set<int>K;for(int s=0;s<lim;s++){string q=to_string(lim+s).substr(1);for(int t=137;t<=139;t++)K.insert(code(labels(C,q,t)));for(int c=wid==1?0:1;c<(wid==1?1:wid);c++)K.insert(code(labels(C,q,128+c)));}if(wid>1)cout<<",";cout<<"[";bool f=false;for(int v:K){if(f)cout<<",";f=true;cout<<v;}cout<<"]";}}cout<<"]]\n";
}}
