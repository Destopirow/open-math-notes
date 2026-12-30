#include <bits/stdc++.h>
using namespace std;
vector<string>T;
string canon(const vector<int>&v){map<int,int> M;string s;for(int x:v){int j=M.try_emplace(x,M.size()).first->second;s+=char(j);}return s;}
int lcs(const string&q,const string&t){int a[10]{},b[10]{};for(char c:q){for(int j=0;j<t.size();j++)b[j+1]=max({a[j+1],b[j],a[j]+(c==t[j])});copy(b,b+t.size()+1,a);}return a[t.size()];}
int sub(const string&q,const string&t){int z=0;for(int w=2;w<=q.size();w++){int v=0;for(int j=0;j+w<=q.size();j++)v+=(t.find(q.substr(j,w))!=string::npos);z=8*z+v;}return z;}
int label(int k,const string&q,const string&t){if(k==139)return sub(q,t);if(k==138)return lcs(q,t);if(k==137){int z=0;for(char c:q)z+=t.find(c)!=string::npos;return z;}int a=0,b=0;for(int j=0;j<q.size()&&j<t.size();j++)if(q[j]==t[j]){if(j<k-128)a++;else b++;}return 10*a+b;}
int main(){ifstream in("inputs/parent4");int x,y;string t;in>>x>>y;while(in>>t>>x)T.push_back(t);assert(T.size()==129);ifstream b("cert/cheap-upper.tsv");string hdr;getline(b,hdr);int k,v0,v1,v2;string q;map<int,map<string,tuple<int,string,int,int>>>known;while(b>>k>>q>>v0>>v1>>v2){vector<int>v;for(auto&t:T)v.push_back(label(k,q,t));known[q.size()][canon(v)]={k,q,v1,v2};}
 ofstream out("cert/cheap-alias.tsv");int total=0,counts[2]{};for(int w:{1,2,3,5}){int N=pow(10,w),raw=0,flat=0,mn=130,pass=0;set<string>sets;for(int z=0;z<N;z++){string q=to_string(z);q=string(w-q.size(),'0')+q;vector<int>ks;for(int c=w==1?0:1;c<w;c++)ks.push_back(128+c);for(int k:{137,138,139})ks.push_back(k);
 for(int k:ks){vector<int>v;v.reserve(129);for(auto&t:T)v.push_back(label(k,q,t));auto s=canon(v);raw++;if(s==string(129,0)){flat++;continue;}int cnt[32]{};for(unsigned char a:s)cnt[a]++;mn=min(mn,*max_element(cnt,cnt+32));sets.insert(s);if(auto it=known[w].find(s);it!=known[w].end()){auto [kk,qq,a,b]=it->second;out<<w<<" "<<k<<" "<<q<<" "<<kk<<" "<<qq<<" "<<a<<" "<<b<<"\n";pass++;counts[0]+=(a==174);counts[1]+=(b==175);}}}
 assert(mn>25);cout<<"width "<<w<<" physical "<<raw<<" constant "<<flat<<" canonical nonconstant "<<sets.size()<<" minimum largest reply "<<mn<<" surviving physical upper screens "<<pass<<endl;total+=raw;}
 cout<<"literal cheap universe "<<total<<" twozero optimal physical "<<counts[0]<<" signed optimal physical "<<counts[1]<<endl;assert(total==705440);}

