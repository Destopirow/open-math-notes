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
 string t;while(cin>>t)C.push_back(t);assert(C.size()==47);
 string goal=eval(2,"25346");
 int num=1;
 array<int,5> want={4,75,467,2841,17070},ranks={2,3,4,5,7};
 vector<pair<int,string>>hits;
 for(int w=1;w<=5;w++){
  num*=10;unordered_set<string> all;int r=0;
  for(int i=0;i<num;i++){
   string q=to_string(i);q=string(w-q.size(),'0')+q;
   for(int mode=0;mode<3+max(1,w-1);mode++){
    // For width one, mode 3 compares the one position as a single green answer.
    if(w>1&&mode>=3) {int c=mode-2;string p=eval(c+3,q);int k=1+int(*max_element(p.begin(),p.end()));r=max(r,k);if(k>1)all.insert(p);if(w==5&&p==goal)hits.emplace_back(c+3,q);}
    else {string p=eval(mode,q);int k=1+int(*max_element(p.begin(),p.end()));r=max(r,k);if(k>1)all.insert(p);if(w==5&&p==goal)hits.emplace_back(mode,q);}
   }
  }
  cout<<w<<" "<<all.size()<<" "<<r<<endl;assert(int(all.size())==want[w-1]&&r==ranks[w-1]);
 }
 assert(hits.size()==1&&hits[0]==make_pair(2,string("25346")));
 cout<<"Unique width-five spelling: R25346"<<endl;
 // Independently enumerate half-edge vectors with literal substring tests.
 for(int w=6;w<=9;w++){
  int a=(w-1)/2,b=w-1-a;long long total=0;
  for(char mid='0';mid<='9';mid++){
   auto half=[&](int len,bool left){
    int n=1;for(int i=0;i<len;i++)n*=10;unordered_set<string> v;
    for(int z=0;z<n;z++){
     string q=to_string(z);q=string(len-q.size(),'0')+q;
     q=left?q+mid:mid+q;string key;
     for(const auto&t:C){int mask=0;for(int j=0;j<len;j++)if(t.find(q.substr(j,2))!=string::npos)mask|=1<<j;key+=char(mask);}
     v.insert(key);
    }return v.size();
   };
   total+=static_cast<long long>(half(a,true))*half(b,false);
  }
  cout<<"red half product "<<w<<" "<<total<<endl;array<long long,4>expected={161773,1278226,9964741,77624280};assert(total==expected[w-6]);
 }
}
