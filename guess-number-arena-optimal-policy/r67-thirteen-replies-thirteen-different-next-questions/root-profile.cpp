#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <map>
#include <sstream>
#include <string>
#include <vector>
using namespace std;
using U=uint64_t;
int label(int op,const string&q,const string&t){
 if(op<=136){int cut=op-128,a=0,b=0;for(size_t i=0;i<q.size()&&i<t.size();++i)if(q[i]==t[i])(i<size_t(cut)?a:b)++;return a*10+b;}
 if(op==137){int n=0;for(char c:q)n+=t.find(c)!=string::npos;return n;}
 if(op==138){int d[10][10]={};for(size_t i=1;i<=q.size();i++)for(size_t j=1;j<=t.size();j++)d[i][j]=max({d[i-1][j],d[i][j-1],d[i-1][j-1]+(q[i-1]==t[j-1])});return d[q.size()][t.size()];}
 assert(op==139);int key=0;for(size_t w=2;w<=q.size();w++){int n=0;for(size_t i=0;i+w<=q.size();i++)n+=t.find(q.substr(i,w))!=string::npos;key=key*10+n;}return key;
}
vector<U> partition(const vector<string>&b,int k,const string&q){
 int keys[40],n=0;U mask[40]={};for(size_t i=0;i<b.size();i++){int m=label(k,q,b[i]);int j=0;while(j<n&&keys[j]!=m)j++;if(j==n)keys[n++]=m;mask[j]|=U(1)<<i;}
 sort(mask,mask+n);return vector<U>(mask,mask+n);
}
int main(){
 vector<int> answers={21,12,2,10,20,22,31,13,23,30,32,1,11},V={131,119,56,90,79,83,52,20,20,20,20,171,212};
 vector<vector<string>> boards(13);ifstream in("inputs/names.txt");string t;
 while(in>>t){int v=label(131,"841457",t);auto it=find(answers.begin(),answers.end(),v);assert(it!=answers.end());boards[it-answers.begin()].push_back(t);}
 vector<array<map<vector<U>,int>,6>> bounds(7);
 for(int i=0;i<7;i++){
  ifstream f("cert/proof"+to_string(i));string line;while(getline(f,line)){
   string tag,q;int k,u;istringstream l(line);l>>tag;if(tag!="possible")continue;l>>k>>q>>u;assert(bounds[i][q.size()].emplace(partition(boards[i],k,q),V[i]-u).second);}
 }
 map<string,int> profiles;map<int,int> supports;map<pair<int,string>,string> reserved;
 int total=0;
 auto test=[&](int k,const string&q){int mask=0;string grade;
  for(int i=0;i<11;i++){auto p=partition(boards[i],k,q);int d=0;
   if(i<7){auto &m=bounds[i][q.size()];auto x=m.find(p);d=x==m.end()?5:x->second;}
   else for(U z:p)if(__builtin_popcountll(z)>1)d+=__builtin_popcountll(z);
   grade+=char('0'+d);if(d==0)mask|=1<<i;
  }
  if(k==139&&q=="58340"){mask|=1<<11;reserved[{k,q}]=grade;}
  if(k==130&&q=="4047"){mask|=1<<12;reserved[{k,q}]=grade;}
  profiles[grade]++;supports[mask]++;total++;
 };
 for(int w=1,n=10;w<=5;w++,n*=10)for(int a=0;a<n;a++){string q=to_string(a);q=string(w-q.size(),'0')+q;
  for(int c=w==1?0:1;c<w;c++)test(128+c,q);for(int k=137;k<=139;k++)test(k,q);
 }
 map<string,int> expected;map<int,int> expSupports;map<pair<int,string>,string> expReserved;
 ifstream f("cert/profiles");string kind,grade,q;int n,k;
 while(f>>kind){if(kind=="profile"){f>>grade>>n>>k>>q;expected[grade]=n;}else if(kind=="reserved"){f>>grade>>k>>q;expReserved[{k,q}]=grade;}else if(kind=="relaxed"){f>>grade;}else if(kind=="support"){f>>k>>n;expSupports[k]=n;}else assert(false);}
 assert(total==765440&&profiles==expected&&supports==expSupports&&reserved==expReserved);
 int winners=0;for(auto [mask,n]:supports)if(mask){assert(__builtin_popcount(mask)==1);winners+=n;}
 cout<<"ROOT direct literal GREEN/YELLOW/LCS/RED full "<<total<<" questions x 11, all "<<profiles.size()<<" regret vector counts and "<<supports.size()<<" support masks exact; "<<winners<<" single-support winners; no shared optimum.\n";
}

