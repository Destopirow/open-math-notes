#include <bits/stdc++.h>
using namespace std;
int main(int argc,char**argv){
 vector<string>T;string t;ifstream f(argv[1]);while(f>>t)T.push_back(t);
 int W=atoi(argv[2]),limit=1;for(int i=0;i<W;i++)limit*=10;
 vector<bool> seen(limit,false);long long cnt=0;
 for(auto&t:T){
  bool adj[10][10]{};for(int j=1;j<t.size();j++)adj[t[j-1]-48][t[j]-48]=1;
  // Enumerate paths directly by success count; prune only where too few positions remain.
  auto dfs=[&](auto&&self,int p,int last,int score,int val)->void{
   if(score+W-p<5)return;
   if(p==W){if(score>=5&&!seen[val]){seen[val]=true;cnt++;}return;}
   for(int x=0;x<10;x++)self(self,p+1,x,score+adj[last][x],val*10+x);
  };
  for(int x=0;x<10;x++)dfs(dfs,1,x,0,x);
 }
 cout<<"width "<<W<<" exceptional "<<cnt<<endl;
 // Compare run coding to literal substring-count signatures on an independently sampled subset.
 mt19937 gen(62+W);int samples=0;map<vector<int>,vector<int>>fw,rv;
 for(int i=0;i<20000;i++){
  int x=gen()%limit;string q=to_string(x);q=string(W-q.size(),'0')+q;
  for(auto&t:T){
   int r=0,hits=0;vector<int>runs;
   for(int j=0;j<W-1;j++){bool e=t.find(q.substr(j,2))!=string::npos;hits+=e;if(e)r++;else if(r){runs.push_back(r);r=0;}}
   if(r)runs.push_back(r);sort(runs.begin(),runs.end());
   vector<int>literal;for(int l=2;l<=W;l++){int c=0;for(int j=0;j+l<=W;j++)c+=t.find(q.substr(j,l))!=string::npos;literal.push_back(c);}
   if(fw.count(runs)&&fw[runs]!=literal)return 1;if(rv.count(literal)&&rv[literal]!=runs)return 2;fw[runs]=literal;rv[literal]=runs;if(hits>=5&&!seen[x])return 3;samples++;
  }
 }
 cout<<"literal checks "<<samples<<" distinct "<<fw.size()<<endl;
}
