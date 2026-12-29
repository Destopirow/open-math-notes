#include <bits/stdc++.h>
using namespace std;
int main(int ac,char**av){
 ifstream in(av[1]);string s;getline(in,s);int tests=0;while(getline(in,s)){
  istringstream is(s);string q,h;int n,k;is>>q>>n>>k>>h;vector<int>ref;istringstream iv(h);while(getline(iv,h,','))if(h.size())ref.push_back(stoi(h));
  map<array<int,8>,int> H;string t="012345678";do{
   array<int,8>r{};for(int a=0;a<8;a++){auto p=t.find(q[a]);if(p==string::npos)continue;for(int b=a+1;b<9&&p+(b-a)<9&&t[p+b-a]==q[b];b++)r[b-a-1]++;}H[r]++;
  }while(next_permutation(t.begin(),t.end()));vector<int>hs;for(auto z:H)hs.push_back(z.second);sort(hs.begin(),hs.end());assert(hs==ref);tests++;
 }assert(tests==13);cout<<"Literal substring counts, all 362880 long permutations, match all 13 large-arity orbits.\n";
}
