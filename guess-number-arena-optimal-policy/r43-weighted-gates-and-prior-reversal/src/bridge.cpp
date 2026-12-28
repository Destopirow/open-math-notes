// Independent verifier. No prior kernel, run masks, DP tables, pivot code or orbit machinery.
#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <fstream>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
int main(int ac,char**av){assert(ac==2);string y=av[1];ifstream src("work/s"+y+".in");string t;int a;vector<string>C;vector<int>W;
 while(src>>t>>a)C.push_back(t),W.push_back(a);int N=C.size();assert(N==134||N==105);
 unordered_map<string,vector<int>>occur;
 for(int i=0;i<N;i++)for(int d=2;d<=(int)C[i].size();d++)for(int j=0;j+d<=(int)C[i].size();j++)occur[C[i].substr(j,d)].push_back(i);
 int sizes[4]{};for(int w=5;w<=9;w++)for(int j=0;j<4;j++){if(w==7&&j<2)continue;string family=vector<string>{"p","gp","b","z"}[j];ifstream f("work/"+family+y+"-"+to_string(w)+".bin",ios::binary);assert(f);int h[2];vector<unsigned char>labels(N);int cnt=0;
 while(f.read((char*)h,8)){assert(f.read((char*)labels.data(),N));string q=to_string(h[0]);q=string(w-q.size(),'0')+q;array<int,192>resp{};
 if(j%2==0){for(int d=2,s=1;d<=w;d++,s*=10)for(int l=0;l+d<=w;l++){auto k=occur.find(q.substr(l,d));if(k!=occur.end())for(int i:k->second)resp[i]+=s;}}
 else{int cut=h[1]-2;assert(1<=cut&&cut<w);for(int i=0;i<N;i++)for(int l=0;l<w&&l<(int)C[i].size();l++)if(C[i][l]==q[l])resp[i]+=l<cut?10:1;}
 // Canonical ordered classes are determined by first target occurrence; target labels cannot permute.
 map<int,int>dict;for(int i=0;i<N;i++){int id=dict.emplace(resp[i],dict.size()).first->second;assert(id==labels[i]);}cnt++;}
 assert(f.eof());sizes[j]+=cnt;}
 cout<<"physical-named-rows "<<y<<" paid-red "<<sizes[0]<<" paid-green "<<sizes[1]<<" projected-red "<<sizes[2]<<" projected-green "<<sizes[3]<<"\n";
}
