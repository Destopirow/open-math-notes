#include<bits/stdc++.h>
using namespace std;using U=uint64_t;using Profile=array<uint16_t,33>;
unsigned char table[512][512];vector<string>T;vector<int>minor;
vector<pair<Profile,U>> half(int n,bool right){
 map<Profile,U>h;string q(n,'0');function<void(int)> rec=[&](int i){
  if(i<n){for(char x='0';x<='9';x++){q[i]=x;rec(i+1);}return;}
  Profile a{}; for(int s=0;s<33;s++){
   string t=T[s],word=q;if(right){reverse(t.begin(),t.end());reverse(word.begin(),word.end());}
   int row[10]={};for(char x:word){int prev=0;for(int j=1;j<=9;j++){int v=row[j];row[j]=max({v,row[j-1],prev+(x==t[j-1])});prev=v;}}
   for(int j=0;j<9;j++)if(row[j+1]>row[j])a[s]|=1u<<(right?8-j:j);
  }h[a]++;
 };rec(0);return {h.begin(),h.end()};
}
int main(int argc,char**argv){
 ifstream f(argv[1]);string x;int a;for(int i=0;i<7;i++)f>>x;while(f>>x){T.push_back(x);minor.push_back((x[0]=='4')+(x[1]=='8')>0);}assert(T.size()==33&&count(minor.begin(),minor.end(),1)==4);
 for(int i=0;i<512;i++)for(int j=0;j<512;j++){int v=0;for(int k=0;k<=9;k++){int m=(1<<k)-1;v=max(v,__builtin_popcount(i&m)+__builtin_popcount(j&~m));}table[i][j]=v;}
 for(int w=1;w<=9;w++){
  auto L=half(w/2,false),R=half(w-w/2,true);U raw[5]={},quot[5]={};int ar[5]={},sing[5]={},mix[5];fill(mix,mix+5,99);
  for(auto&[p,pm]:L)for(auto&[q,qm]:R){int c[10]={},h[10]={};for(int i=0;i<33;i++){int k=table[p[i]][q[i]];c[k]++;h[k]+=minor[i];}int err=0,s=0,m=0,arity=0;for(int i=0;i<10;i++){err+=min(h[i],c[i]-h[i]);s+=c[i]==1;arity+=c[i]>0;if(h[i]&&h[i]<c[i])m+=c[i];}raw[err]+=pm*qm;quot[err]++;ar[err]=max(ar[err],arity);sing[err]=max(sing[err],s);mix[err]=min(mix[err],m);}
  for(int e=0;e<5;e++)if(raw[e])cout<<w<<" "<<e<<" "<<raw[e]<<" "<<quot[e]<<" "<<ar[e]<<" "<<sing[e]<<" "<<mix[e]<<"\n"<<flush;
 }
}
