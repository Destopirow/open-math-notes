#include <algorithm>
#include <array>
#include <cassert>
#include <fstream>
#include <iostream>
#include <set>
#include <string>
#include <vector>
using namespace std;
// Use literal dynamic-programming subsequence and literal substring tests, not author bit masks.
int reply(int k,const string&q,const string&t){
 if(k<=136){int a=0,b=0,c=k-128;for(int j=0;j<(int)q.size();++j)if(j<(int)t.size()&&q[j]==t[j]){if(j<c)++a;else ++b;}return 10*a+b;}
 if(k==137){int n=0;for(char x:q)n+=t.find(x)!=string::npos;return n;}
 if(k==138){int d[10]={};for(char x:t){int p=0;for(int j=1;j<=(int)q.size();j++){int old=d[j];d[j]=max({d[j],d[j-1],p+(x==q[j-1])});p=old;}}return d[q.size()];}
 int code=0;for(int n=q.size();n>=2;n--){int a=0;for(int j=0;j+n<=(int)q.size();j++)a+=t.find(q.substr(j,n))!=string::npos;code=code*10+a;}return code;
}
int main(){
 ifstream in("inputs/names.txt");string t;vector<string>S;while(in>>t)if(reply(130,"4046",t)==1)S.push_back(t);assert(S.size()==66);
 vector<int> win(S.size());for(int i=0;i<(int)S.size();i++)win[i]=reply(130,"04005",S[i]);
 set<pair<int,string>> aliases;
 for(int i=0;i<100000;i++){string q=to_string(i);q=string(5-q.size(),'0')+q;
  for(int k: {129,130,131,132,137,138,139}){
   // Equality of named partitions, allowing response labels to change.
   int a[100]={}; // winning labels 0..23 encoded +1, not physical labels
   vector<pair<int,int>> pairs;bool ok=true;
   for(int j=0;j<(int)S.size()&&ok;j++){
    int u=win[j],v=reply(k,q,S[j]);
    for(auto [x,y]:pairs)if((x==u)!=(y==v)){ok=false;break;}
    if(ok&&find(pairs.begin(),pairs.end(),pair<int,int>{u,v})==pairs.end())pairs.push_back({u,v});
   }
   if(ok)aliases.insert({k,q});
  }
 }
 set<pair<int,string>> expect;for(char x='0';x<='9';x++)for(char y='0';y<='9';y++){string q="04005";q[0]=x;q[3]=y;expect.insert({130,q});}
 assert(aliases==expect);
 cout<<"PASS independent literal 700000 width-five physical actions, 100 aliases, exact x40y5/c2"<<endl;
}
