#include <algorithm>
#include <array>
#include <cassert>
#include <fstream>
#include <iostream>
#include <map>
#include <set>
#include <string>
#include <tuple>
#include <vector>
// Independent bound arithmetic, in coordinates (#ordinary,#heavy), with one-cell-at-a-time
// max-plus powers. Deliberately no source or intermediate table in common with kernel.hpp.
using namespace std; using T=vector<vector<int>>; int L,H;array<int,10>r;map<pair<int,int>,T> val;map<tuple<int,int,int>,T> powr;
T& V(int,int);
T& cells(int b,int f,int n){if(n==1)return V(b,f);auto key=make_tuple(b,f,n);if(powr.count(key))return powr[key];auto&a=cells(b,f,n-1);auto&c=V(b,f);auto&v=powr[key];v=T(L+1,vector<int>(H+1));for(int l=0;l<=L;l++)for(int h=0;h<=H;h++)for(int i=0;i<=l;i++)for(int j=0;j<=h;j++)v[l][h]=max(v[l][h],a[l-i][h-j]+c[i][j]);return v;}
T& V(int b,int f){auto k=make_pair(b,f);if(val.count(k))return val[k];auto&v=val[k];v=T(L+1,vector<int>(H+1));for(int l=0;l<=L;l++)for(int h=0;h<=H;h++)if(l+h)v[l][h]=max(0,(1+int(h>0))*(b+1)-l-2*h);
 for(int w=1;w<=9;w++){int c=(f>>w&1)?1:2;if(b-c<1)continue;auto&a=cells(b-c,f&~(1<<w),r[w]);for(int l=0;l<=L;l++)for(int h=0;h<=H;h++)v[l][h]=max(v[l][h],a[l][h]);}return v;}
int main(int argc,char**argv){string t;int wt;vector<string> a;set<string>ys;while(cin>>t>>wt){a.push_back(t);if(wt==1)L++;else {assert(wt==2);H++;}sort(t.begin(),t.end());ys.insert(t);}int d=0;for(auto&s:a)for(auto&t:a){int p[10][10]{};for(int i=0;i<(int)s.size();i++)for(int j=0;j<(int)t.size();j++)p[i+1][j+1]=max({p[i][j+1],p[i+1][j],p[i][j]+int(s[i]==t[j])});d=max(d,(int)max(s.size(),t.size())-p[s.size()][t.size()]);}
 for(int w=1;w<=9;w++){set<vector<int>>labels;for(int x=0;x<(1<<(w-1));x++){vector<int>v(w);for(int j=1;j<w;j++)for(int i=0;i+j<w;i++)v[j]+=((x>>i)&((1<<j)-1))==((1<<j)-1);labels.insert(v);}r[w]=max({(int)labels.size(),min(w,d)+1,min(w+1,(int)ys.size())});for(int j=(w==1?0:1);j<(w==1?1:w);j++){int l=1,h=1;for(int p=0;p<w;p++){set<int> zz;for(auto&t:a)zz.insert(p<(int)t.size()?int(t[p]):-1);if(zz.size()>1)(p<j?l:h)++;}r[w]=max(r[w],l*h);}}
 ifstream ranks(argv[1]);int w,z;while(ranks>>w>>z){assert(z<=r[w]);r[w]=z;}for(int j=1;j<=30;j++)cout<<"rate "<<j<<" "<<cells(4,158,j)[L][H]<<"\n";
}
