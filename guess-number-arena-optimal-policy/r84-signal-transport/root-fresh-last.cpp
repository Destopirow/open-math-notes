// Independent literal enumeration of all physical remaining-width last reads on both actual hard cells.
#include <algorithm>
#include <array>
#include <cassert>
#include <fstream>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <vector>
using namespace std;
int L(const string&q,const string&t){int a[10]={};for(char c:q){int prev=0;for(int j=1;j<=(int)t.size();j++){int tmp=a[j];a[j]=max({a[j],a[j-1],prev+(c==t[j-1])});prev=tmp;}}return a[t.size()];}
int Y(const string&q,const string&t){int n=0;for(char c:q)n+=t.find(c)!=string::npos;return n;}
int G(const string&q,const string&t,int cut){int a=0,b=0;for(int i=0;i<(int)q.size()&&i<(int)t.size();i++)if(q[i]==t[i]){if(i<cut)a++;else b++;}return a*10+b;}
int R(const string&q,const string&t){int r=0;for(int n=q.size();n>=2;n--){int a=0;for(int i=0;i+n<=(int)q.size();i++){bool present=false;for(int j=0;j+n<=(int)t.size();j++)if(q.compare(i,n,t,j,n)==0){present=true;break;}a+=present;}r=r*10+a;}return r;}
vector<string>T;
int main(int argc,char**argv){
 assert(argc==2);ifstream f(argv[1]);string s;getline(f,s);int k;while(f>>s>>k)T.push_back(s);assert(T.size()==129);
 for(const auto&r:vector<pair<string,string>>{{"162","046250314"},{"758","026450314"}}){
  map<int,vector<int>> groups;for(int i=0;i<129;i++)if(L(r.first,T[i])==2)groups[G(r.second,T[i],4)].push_back(i);
  auto ids=groups[r.first=="162"?32:21];assert(ids.size()==(r.first=="162"?7:6));
  set<pair<int,int>> pairs;size_t all=0,strict=0,one=0;map<pair<int,int>,size_t> counts;
  auto check=[&](const string&q,int type,int cut){all++;array<int,8> vals{};for(int j=0;j<(int)ids.size();j++){const auto&t=T[ids[j]];vals[j]=type==0?G(q,t,cut):type==1?Y(q,t):type==2?L(q,t):R(q,t);}
    int dup=0;pair<int,int> e;for(int j=0;j<(int)ids.size();j++)for(int z=j+1;z<(int)ids.size();z++)if(vals[j]==vals[z]){if(++dup>1)return;e={ids[j],ids[z]};}
    if(!dup)strict++;else{one++;pairs.insert(e);counts[e]++;}
  };
  for(int width:{1,2,5}){int n=1;for(int x=0;x<width;x++)n*=10;for(int z=0;z<n;z++){string q=to_string(z);q=string(width-q.size(),'0')+q;for(int c=1;c<max(2,width);c++)check(q,0,c);for(int type=1;type<4;type++)check(q,type,0);}}
  assert(all==700440&&strict==0);
  set<pair<int,int>> expected=r.first=="162"?set<pair<int,int>>{{30,33}}:set<pair<int,int>>{{12,23},{12,85},{18,23},{18,24},{18,86},{23,85},{24,85},{85,86}};
  assert(pairs==expected);cout<<r.first<<" actual hard size "<<ids.size()<<", physical last reads "<<all<<", strict "<<strict<<", one-pair "<<one<<"\n";
  for(auto[e,n]:counts)cout<<e.first<<" "<<e.second<<" "<<n<<"\n";
 }
}
