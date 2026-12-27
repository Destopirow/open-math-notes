// Independent direct canonical partition census (not an entrant or solver submission).
#include <iostream>
#include <fstream>
#include <vector>
#include <array>
#include <set>
#include <map>
#include <algorithm>
#include <cstdint>
#include <cassert>
#include <string>
using namespace std;
using Mask=uint64_t; using Part=vector<Mask>;
int main(int argc,char**argv){ifstream in(argv[1]);int n,m,c;string mode,w;in>>n>>m>>mode>>w>>c;assert(n==39&&m==960);vector<string>T(n);for(auto& t:T)in>>t;
 for(int k=1,lim=10;k<=5;k++,lim*=10){set<Part> seen;for(int i=0;i<lim;i++){
 string q=to_string(i);q=string(k-q.size(),'0')+q;vector<map<int,Mask>> groups(3+max(1,k-1));
 for(int j=0;j<n;j++) {auto&t=T[j];Mask bit=Mask(1)<<j;int Y=0;int L[10][10]={};for(int a=1;a<=k;a++){Y+=t.find(q[a-1])!=string::npos;for(int b=1;b<=(int)t.size();b++)L[a][b]=max({L[a-1][b],L[a][b-1],L[a-1][b-1]+(q[a-1]==t[b-1])});}
 int R=0;for(int z=k;z>=2;z--){int ct=0;for(int a=0;a+z<=k;a++)ct+=t.find(q.substr(a,z))!=string::npos;R=R*10+ct;}groups[0][Y]|=bit;groups[1][L[k][t.size()]]|=bit;groups[2][R]|=bit;
 for(int cut=k==1?0:1;cut<k;cut++){int left=0,right=0;for(int a=0;a<k&&a<(int)t.size();a++)if(q[a]==t[a]){if(a<cut)left++;else right++;}groups[3+(k==1?0:cut-1)][10*left+right]|=bit;}}
 for(auto &g:groups){Part p;for(auto&x:g)p.push_back(x.second);sort(p.begin(),p.end());seen.insert(p);}}
 int expected[]={0,5,61,317,1642,8589};assert((int)seen.size()==expected[k]);cout<<"DIRECT BANK "<<k<<" "<<seen.size()<<"\n";}
}
