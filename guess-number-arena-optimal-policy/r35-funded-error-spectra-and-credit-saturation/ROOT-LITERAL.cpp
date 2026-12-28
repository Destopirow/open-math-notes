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
 string t;int w,c;while(cin>>t>>w>>c)C.push_back(t);assert(C.size()==39||C.size()==41);
 vector<pair<int,string>> target=C.size()==39?vector<pair<int,string>>{{2,"46517"}}:vector<pair<int,string>>{{1,"127"},{1,"217"}};
 vector<string> goals;for(auto [m,q]:target)goals.push_back(eval(m,q));
 vector<int> counts=C.size()==39?vector<int>{1,43,256,1910,10670}:vector<int>{5,73,463,2858,17031};
 vector<pair<int,string>> hits;int num=1;
 for(int w=1;w<=5;w++){
  num*=10;unordered_set<string> all;int rank=0;
  for(int i=0;i<num;i++){
   string q=to_string(i);q=string(w-q.size(),'0')+q;
   vector<int> modes={0,1,2};if(w==1)modes.push_back(3);else for(int c=1;c<w;c++)modes.push_back(c+3);
   for(int mode:modes){auto p=eval(mode,q);int k=1+int(*max_element(p.begin(),p.end()));rank=max(rank,k);all.insert(p);
    for(int j=0;j<int(target.size());j++)if(w==int(target[j].second.size())&&p==goals[j])hits.emplace_back(mode,q);
   }
  }
  assert(all.size()==counts[w-1]);cout<<"w "<<w<<" classes incl constant "<<all.size()<<" rank "<<rank<<endl;
 }
 sort(hits.begin(),hits.end());sort(target.begin(),target.end());assert(hits==target);
 for(auto [m,q]:hits)cout<<"literal spelling "<<m<<" "<<q<<endl;
}
