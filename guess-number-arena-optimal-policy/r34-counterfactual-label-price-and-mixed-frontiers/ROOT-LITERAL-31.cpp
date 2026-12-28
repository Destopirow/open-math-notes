#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <string>
#include <unordered_set>
#include <vector>
#include <map>
using namespace std;
vector<string> C;
string partition(const vector<int>& labels){
 int n=0;map<int,int> m;string p;
 for(int y:labels){if(!m.count(y))m[y]=n++;p+=char(m[y]);}return p;
}
int obs(int mode,string q,const string&t){
 if(mode==0){int z=0;for(char d:q)z+=t.find(d)!=string::npos;return z;}
 if(mode==1){int v[10]={};for(char d:q){int old=0;for(int j=1;j<=int(t.size());j++){int x=v[j];v[j]=max({v[j],v[j-1],old+(d==t[j-1])});old=x;}}return v[t.size()];}
 if(mode==2){int y=0;for(int l=q.size();l>=2;l--){int z=0;for(int i=0;i+l<=int(q.size());i++)z+=t.find(q.substr(i,l))!=string::npos;y=10*y+z;}return y;}
 int c=mode-3,y=0;for(int j=0;j<int(q.size())&&j<int(t.size());j++)if(q[j]==t[j])y+=j<c?10:1;return y;
}
string eval(int mode,const string&q){
 vector<int> z;for(auto&t:C)z.push_back(obs(mode,q,t));return partition(z);
}
int main(){
 string t;while(cin>>t)C.push_back(t);assert(C.size()==31);
 // mode 7 is green cut four.
 string goal=eval(7,"01054");vector<pair<int,string>> hits;
 int num=1;
 for(int w=1;w<=5;w++){
  num*=10;unordered_set<string> all;int rank=0;
  for(int i=0;i<num;i++){
   string q=to_string(i);q=string(w-q.size(),'0')+q;
   vector<int> modes={0,1,2};if(w==1)modes.push_back(3);else for(int c=1;c<w;c++)modes.push_back(c+3);
   for(int mode:modes){auto p=eval(mode,q);int k=1+int(*max_element(p.begin(),p.end()));rank=max(rank,k);all.insert(p);
    if(w==5&&p==goal)hits.emplace_back(mode,q);
   }
  }
  cout<<"w "<<w<<" classes incl constant "<<all.size()<<" rank "<<rank<<endl;
 }
 assert(hits.size()==100);
 for(auto [m,q]:hits)assert(m==7&&q[1]=='1'&&q[3]=='5'&&q[4]=='4');
 cout<<"100 exactly literal spellings of selected partition"<<endl;
}
