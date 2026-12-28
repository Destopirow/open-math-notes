#include <bits/stdc++.h>
using namespace std;int pw(int w){int n=1;while(w--)n*=10;return n;}
int main(int ac,char**av){ifstream a(av[1],ios::binary),b(av[2],ios::binary);assert(a&&b);for(int w=1;w<=6;w++){unordered_set<uint64_t>seen;int n=max(4,w+2);long long count=0;for(int q=0;q<pw(w);q++)for(int m=0;m<n;m++){int i,j;assert(a.read((char*)&i,4)&&b.read((char*)&j,4));uint64_t k=(uint64_t(uint32_t(i+1))<<32)+uint32_t(j+1);if(seen.insert(k).second)cout<<w<<" "<<i<<" "<<j<<" "<<q<<" "<<m<<"\n";count++;}cerr<<w<<" "<<count<<" "<<seen.size()<<endl;}char d;assert(!a.get(d)&&!b.get(d));}
