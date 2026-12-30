#include <algorithm>
#include <array>
#include <cassert>
#include <bit>
#include <fstream>
#include <iostream>
#include <map>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;
struct Part {string sig;int n;};
struct Bank {int width,arity=0;vector<Part> ps;};
vector<string> names;
array<array<int,10>,129> pos;
int ans(int k,string const&q,int n){
 auto &t=names[n];auto &p=pos[n];
 if(k<10){int a=0,b=0;for(int i=0;i<q.size();++i)if(i<t.size()&&q[i]==t[i]) (i<k?a:b)++;return a*10+b;}
 if(k==10){int a=0;for(char c:q)a+=p[c-'0']>=0;return a;}
 if(k==11){int lis[10],m=0;for(char c:q){int x=p[c-'0'];if(x<0)continue;int *j=lower_bound(lis,lis+m,x);if(j==lis+m)m++;*j=x;}return m;}
 // Exact substring membership, not run-mask equivalence.
 int v=0;for(int l=q.size();l>=2;--l){int z=0;for(int i=0;i+l<=q.size();++i){int j=p[q[i]-'0'];if(j>=0&&j+l<=t.size()&&t.compare(j,l,q,i,l)==0)++z;}v=v*10+z;}return v;
}
int main(){
 ifstream in("root-129.txt");string t;while(in>>t)names.push_back(t);assert(names.size()==129);
 for(int i=0;i<129;i++){pos[i].fill(-1);for(int j=0;j<names[i].size();j++)pos[i][names[i][j]-'0']=j;}
 vector<Bank> banks;
 for(int w:{1,2,3,5}){Bank b{w}; unordered_set<string> seen;int N=1;for(int j=0;j<w;j++)N*=10;
 for(int x=0;x<N;x++){string q=to_string(x);q=string(w-q.size(),'0')+q;
 vector<int> codes={10,11,12};if(w==1)codes.push_back(0);else for(int k=1;k<w;k++)codes.push_back(k);
 for(int k:codes){map<int,int> m;string key;for(int i=0;i<129;i++){auto p=m.try_emplace(ans(k,q,i),m.size()).first;key+=char(p->second);}
 int h=m.size();if(h>1&&seen.insert(key).second){b.ps.push_back({key,h});b.arity=max(b.arity,h);}}}
 sort(b.ps.begin(),b.ps.end(),[](auto &a,auto& b){return a.n>b.n;});cout<<w<<" "<<b.ps.size()<<" "<<b.arity<<endl;banks.push_back(move(b));}
 assert(banks[0].ps.size()==10&&banks[1].ps.size()==152&&banks[2].ps.size()==1080&&banks[3].ps.size()==69667);
 for(auto &bank:banks){int high=0;for(auto &b:banks)if(b.width!=bank.width)high=max(high,b.arity);int best=0;
 for(auto &p:bank.ps){if(p.n*high<=best)continue;vector<vector<int>>cells(p.n);for(int i=0;i<129;i++)cells[(unsigned char)p.sig[i]].push_back(i);int upper=0;for(auto &c:cells)upper+=min((int)c.size(),high);if(upper<=best)continue;
 int total=0;for(auto &c:cells){int h=1,cap=min((int)c.size(),high);for(auto &b:banks){if(b.width==bank.width||h==cap)continue;for(auto &s:b.ps){if(s.n<=h)break;unsigned mask=0;for(int i:c)mask|=1u<<(unsigned char)s.sig[i];h=max(h,popcount(mask));if(h==cap)break;}}total+=h;}best=max(best,total);}
 cout<<"two cheap "<<bank.width<<" "<<best<<endl;assert(best==(bank.width==1?13:24));}
 cout<<"Independent literal cheap-bank/three-coin shadow PASS"<<endl;
}
