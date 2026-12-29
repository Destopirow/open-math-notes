#include<bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 ifstream f(argv[1]);vector<string>T;string t;while(f>>t)T.push_back(t);assert(T.size()==375);
 vector<int> tag;for(auto&t:T){int x=(t[0]=='4')+(t[1]=='8'),y=(t[2]=='6')+(t[3]=='0');tag.push_back(y==0&&x<=1?0:10*x+y);}
 map<vector<vector<int>>,long long> classes;long long total=0;
 for(int w=1;w<=9;w++)for(int c=(w==1?0:1);c<w;c++){
  vector<vector<pair<int,int>>> pairs(w+1);for(int j=1;j<=w;j++)for(int a=0;a<375;a++)for(int b=0;b<a;b++)if(tag[a]!=tag[b]){
   string sa=T[a].substr(min(j,(int)T[a].size()),max(0,min(w,(int)T[a].size())-j));
   string sb=T[b].substr(min(j,(int)T[b].size()),max(0,min(w,(int)T[b].size())-j));
   if(sa==sb)pairs[j].push_back({a,b});
  }
  array<array<unsigned char,375>,10> scores{};long long eq=0,split=0;string word(w,'0');
  function<void(int)> dfs=[&](int j){
   for(char d='0';d<='9';d++){
    word[j]=d;for(int a=0;a<375;a++)scores[j+1][a]=scores[j][a]+(j<(int)T[a].size()&&T[a][j]==d?(j<c?10:1):0);
    bool ok=true;for(auto [a,b]:pairs[j+1])if(scores[j+1][a]==scores[j+1][b]){ok=false;break;}
    if(!ok)continue;
    if(j+1<w){dfs(j+1);continue;}
    map<int,vector<int>> groups;map<int,int> labels;for(int a=0;a<375;a++){int y=scores[w][a];groups[y].push_back(a);if(tag[a]&&labels.count(tag[a])&&labels[tag[a]]!=y){ok=false;break;}labels[tag[a]]=y;}
    if(!ok)continue;
    if(groups.size()==9)eq++;else split++;
    vector<vector<int>> p;for(auto&[k,v]:groups)p.push_back(v);sort(p.begin(),p.end());if(w>=6){classes[p]++;total++;}
   }
  };dfs(0);cout<<w<<" "<<c<<" "<<eq<<" "<<split<<"\n"<<flush;
 }
 cout<<"paid classes "<<classes.size()<<" raw "<<total<<endl;
 for(auto&[p,k]:classes)cout<<k<<" ";cout<<endl;
}
