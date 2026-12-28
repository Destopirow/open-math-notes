#include <bits/stdc++.h>
using namespace std;int pw(int w){int n=1;while(w--)n*=10;return n;}
int main(int ac,char**av){ifstream a(av[1],ios::binary),b(av[2],ios::binary);assert(a&&b);set<tuple<int,int,int>>want;int w,i,j;while(cin>>w>>i>>j)want.emplace(w,i,j);for(w=1;w<=6;w++)for(int q=0;q<pw(w);q++)for(int m=0;m<max(4,w+2);m++){assert(a.read((char*)&i,4)&&b.read((char*)&j,4));if(want.count({w,i,j}))cout<<w<<" "<<i<<" "<<j<<" "<<m<<" "<<q<<endl;}}
