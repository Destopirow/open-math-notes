#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <map>
#include <numeric>
#include <string>
#include <unordered_map>
#include <vector>
using namespace std;
using A=array<int,10>;using H=vector<pair<int,int>>;
int fact[10]={1,1,2,6,24,120,720,5040,40320,362880},comb[10][10];
vector<A> compositions(int n){vector<A> out;A a{};auto rec=[&](auto&& self,int i,int r)->void{if(i==9){a[i]=r;out.push_back(a);return;}for(int k=0;k<=r;k++){a[i]=k;self(self,i+1,r-k);}};rec(rec,0,n);return out;}
int perm(const A& a,int n){int r=fact[n];for(int x:a)r/=fact[x];return r;}
string key(const A&a,const A&b,const A&last){
 string l,s,e;
 for(int i=0;i<9;i++)l.push_back(char(a[i]*16+b[i]+last[i]));
 for(int i:{0,3,4,5,6,8})s.push_back(char(a[i]*16+b[i]));
 int aa=a[1]+a[2]+a[9],bb=b[1]+b[2]+b[9];
 sort(l.begin(),l.end());sort(s.begin(),s.end());return l+s+char(aa*16+bb);
}
array<long long,100> solve(const A&a,const A&b,const vector<int>&support){int n=support.size();long long dp[10][10]={};dp[0][0]=1;for(int digit:support)for(int i=9;i>=0;i--)for(int j=9-i;j>=0;j--){if(i)dp[i][j]+=a[digit]*dp[i-1][j];if(j)dp[i][j]+=b[digit]*dp[i][j-1];}
 array<long long,100> o{};for(int i=0;i<=n&&i<=9;i++)for(int j=0;j<=n-i&&i+j<=9;j++)if(dp[i][j])for(int x=0;x<=i;x++)for(int y=0;y<=j;y++)o[x*10+y]+=(((i+j-x-y)&1)?-1:1)*dp[i][j]*fact[n-i-j]*comb[i][x]*comb[j][y];
 assert(accumulate(o.begin(),o.end(),0LL)==fact[n]);return o;}
H histogram(const A&a,const A&b,const A&last){A rhs=b;for(int i=0;i<10;i++)rhs[i]+=last[i];auto l=solve(a,rhs,{0,1,2,3,4,5,6,7,8});array<long long,100>s{};for(int ext:{1,2,9}){auto u=solve(a,b,{0,3,4,5,6,8,ext});for(int i=0;i<100;i++)s[i]+=u[i];}H h;for(int i=0;i<100;i++)if(l[i]||s[i])h.emplace_back(l[i],s[i]);sort(h.begin(),h.end());return h;}
int main(){for(int i=0;i<=9;i++){comb[i][0]=comb[i][i]=1;for(int j=1;j<i;j++)comb[i][j]=comb[i-1][j-1]+comb[i-1][j];}
 A a{},b{};string q="80655437";for(int i=0;i<4;i++)a[q[i]-'0']++;for(int i=4;i<7;i++)b[q[i]-'0']++;A tail{};tail[7]=1;tail[9]=1;auto H0=histogram(a,b,tail);assert(H0.size()==24);
 unordered_map<string,int> memo;long long checked=0;auto tails=compositions(2);for(int c:{2,3,4,5,6,7}){auto as=compositions(c),bs=compositions(7-c);long long total=0,pass=0;for(const auto&x:as){int px=perm(x,c);for(const auto&y:bs){int py=perm(y,7-c);for(const auto&z:tails){long long weight=px*py*perm(z,2);total+=weight;auto k=key(x,y,z);auto it=memo.find(k);if(it==memo.end()){
 auto h=histogram(x,y,z);int ok=h==H0;
 if(!ok && h.size()>=H0.size()) {H src,dst;std::set_difference(h.begin(),h.end(),H0.begin(),H0.end(),back_inserter(src));std::set_difference(H0.begin(),H0.end(),h.begin(),h.end(),back_inserter(dst));assert(src.size()<2*dst.size());checked++;}
 it=memo.emplace(k,ok).first;}if(it->second)pass+=weight;}}}
 cout<<c<<" direct ordered words "<<total<<" admitted "<<pass<<" keys-so-far "<<memo.size()<<"\n"<<flush;assert(total==1000000000&&pass==(c==4?51840:0));}
 cout<<"finer keys "<<memo.size()<<" canceled surplus rejected "<<checked<<"\n";
}
