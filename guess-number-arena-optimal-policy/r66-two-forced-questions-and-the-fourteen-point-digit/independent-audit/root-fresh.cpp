#include <bits/stdc++.h>
using namespace std;using M=uint64_t;
vector<string>S;
vector<M> physical_partition(int op,int cut,string const&q){
 map<int,M> r;
 for(int i=0;i<(int)S.size();i++){
  auto &t=S[i];int v=0;
  if(op==0){
    for(int j=0;j<(int)q.size() && j<(int)t.size();j++) if(q[j]==t[j]) v+=(j<cut?16:1);
  }else if(op==1){for(char x:q)if(t.find(x)!=string::npos) v++;}
  else if(op==2){
   int d[10]={}; for(char x:q){int prev=0;for(int j=1;j<=(int)t.size();j++){int old=d[j];d[j]=max({d[j],d[j-1],prev+(x==t[j-1])});prev=old;}}v=d[t.size()];
  }else{
   for(int k=2;k<=(int)q.size();k++){int n=0;for(int j=0;j+k<=(int)q.size();j++)if(t.find(q.substr(j,k))!=string::npos)n++;v=v*8+n;}
  }
  r[v]|=M(1)<<i;
 }
 vector<M>x;for(auto z:r)x.push_back(z.second);sort(x.begin(),x.end());return x;
}
int main(){
 ifstream in("inputs/names.txt");vector<string>T;string t;while(in>>t)T.push_back(t);
 for(int g=0;g<2;g++){
 S.clear();for(auto&t:T){int a=0,b=0;for(int j=0;j<6;j++)if(t[j]==string("841457")[j]) (j<3?a:b)++;if(a==g&&b==1)S.push_back(t);}
 auto win=physical_partition(g?0:3,g?2:0,g?"4047":"58340");
 int h=1,found=0;for(int w=1;w<=5;w++){
 h*=10;set<vector<M>> C;long long raw=0;
 for(int i=0;i<h;i++){
  string q=to_string(i);q=string(w-q.size(),'0')+q;
  for(int op=0;op<=3;op++)for(int cut=(op==0&&w>1?1:0);cut<(op==0?w:1);cut++){
   raw++;auto keys=physical_partition(op,cut,q);if(keys.size()>1)C.insert(keys);
   if(w==(g?4:5)&&keys==win){cout<<"alias "<<g<<" "<<op<<" "<<cut<<" "<<q<<endl;found++;}
  }
 }
 cout<<"count "<<g<<" "<<w<<" "<<raw<<" "<<C.size()<<endl;
 }
 assert(found==1);
 }
}

