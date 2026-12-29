#include <algorithm>
#include <array>
#include <cassert>
#include <fstream>
#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;
int main(int argc,char**argv){
 vector<string> P; string p; ifstream is(argv[1]);while(getline(is,p))P.push_back(p);assert(P.size()==65);
 map<string,array<int,2>> count;
 for(int w=8;w<=9;w++)for(int code=0;code<(1<<(2*w));code++){
  array<unsigned,4> mask{}; for(int j=0;j<w;j++)mask[(code>>(2*j))&3]|=1u<<j;
  if(any_of(mask.begin(),mask.end(),[](unsigned i){return !i;}))continue;
  string key;
  for(auto&t:P){unsigned S=0;for(char c:t){unsigned x=mask[c-'0']|S;S=x&~(x-((S<<1)|1));}key+=char('0'+__builtin_popcount(S));}
  count[key][w-8]++;
 }
 ifstream in(argv[2]);int x,y,n=0;string q,k;long totalx=0,totaly=0;
 while(in>>k>>x>>y>>q){assert(count.count(k));assert(count[k][0]==x&&count[k][1]==y);count.erase(k);n++;totalx+=x;totaly+=y;}
 assert(count.empty()&&n==5376);cout<<n<<" all shape multiplicities independently matched, "<<totalx<<"/"<<totaly<<" normalized spellings\n";
}
