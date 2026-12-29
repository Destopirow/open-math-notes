#include <bits/stdc++.h>
using namespace std;using I=uint64_t;
int main(int ac,char**av){ifstream a(av[1],ios::binary),b(av[2],ios::binary),c(av[3],ios::binary);assert(a&&b&&c);int power=1;for(int w=1;w<=6;w++){unordered_set<I> seen;power*=10;for(int q=0;q<power;q++)for(int m=0;m<max(4,w+2);m++){int i,j,k;assert(a.read((char*)&i,4)&&b.read((char*)&j,4)&&c.read((char*)&k,4));for(auto z:{i,j,k})assert(z>=-1&&z<(1<<21)-1);I key=((I(i+1)<<21)+j+1)<<21;key+=k+1;
 if(seen.insert(key).second)cout<<w<<" "<<i<<" "<<j<<" "<<k<<" "<<q<<" "<<m<<"\n";}cerr<<w<<" "<<seen.size()<<endl;}char z;assert(!a.get(z)&&!b.get(z)&&!c.get(z));}
