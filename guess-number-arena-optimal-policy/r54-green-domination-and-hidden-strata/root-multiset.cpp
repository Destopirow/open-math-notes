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
string key(const A&a,const A&b,int last){
 string l,s,e;
 for(int i=0;i<9;i++)l.push_back(char(a[i]*16+b[i]+(i==last)));
 for(int i:{0,3,4,5,6,8})s.push_back(char(a[i]*16+b[i]));
 int aa=a[1]+a[2]+a[9],bb=b[1]+b[2]+b[9];
 sort(l.begin(),l.end());sort(s.begin(),s.end());return l+s+char(aa*16+bb);
}
array<long long,81> solve(const A&a,const A&b,const vector<int>&support){int n=support.size();long long dp[9][9]={};dp[0][0]=1;for(int digit:support)for(int i=8;i>=0;i--)for(int j=8-i;j>=0;j--){if(i)dp[i][j]+=a[digit]*dp[i-1][j];if(j)dp[i][j]+=b[digit]*dp[i][j-1];}
 array<long long,81> o{};for(int i=0;i<=n&&i<=8;i++)for(int j=0;j<=n-i&&i+j<=8;j++)if(dp[i][j])for(int x=0;x<=i;x++)for(int y=0;y<=j;y++)o[x*9+y]+=(((i+j-x-y)&1)?-1:1)*dp[i][j]*fact[n-i-j]*comb[i][x]*comb[j][y];
 assert(accumulate(o.begin(),o.end(),0LL)==fact[n]);return o;}
H histogram(const A&a,const A&b,int last){A rhs=b;rhs[last]++;auto l=solve(a,rhs,{0,1,2,3,4,5,6,7,8});array<long long,81>s{};for(int ext:{1,2,9}){auto u=solve(a,b,{0,3,4,5,6,8,ext});for(int i=0;i<81;i++)s[i]+=u[i];}H h;for(int i=0;i<81;i++)if(l[i]||s[i])h.emplace_back(l[i],s[i]);sort(h.begin(),h.end());return h;}
int main(){for(int i=0;i<=9;i++){comb[i][0]=comb[i][i]=1;for(int j=1;j<i;j++)comb[i][j]=comb[i-1][j-1]+comb[i-1][j];}
 A a{},b{};string q="80655437";for(int i=0;i<4;i++)a[q[i]-'0']++;for(int i=4;i<7;i++)b[q[i]-'0']++;auto H0=histogram(a,b,7);assert(H0.size()==24);
 unordered_map<string,int> memo;long long n25=0,merged=0;for(int c:{3,4,5}){auto as=compositions(c),bs=compositions(7-c);long long total=0,pass=0;for(const auto&x:as){int px=perm(x,c);for(const auto&y:bs){int py=perm(y,7-c);for(int z=0;z<10;z++){long long weight=px*py;total+=weight;auto k=key(x,y,z);auto it=memo.find(k);if(it==memo.end()){
 auto h=histogram(x,y,z);int ok=h==H0;
 if(h.size()==25){n25++;for(int i=0;i<25;i++)for(int j=i+1;j<25;j++){H g=h;g[i].first+=g[j].first;g[i].second+=g[j].second;g.erase(g.begin()+j);sort(g.begin(),g.end());if(g==H0)ok=1;}merged+=ok;}
 it=memo.emplace(k,ok).first;}if(it->second)pass+=weight;}}}
 cout<<c<<" direct ordered words "<<total<<" admitted "<<pass<<" keys-so-far "<<memo.size()<<"\n"<<flush;assert(total==100000000&&pass==(c==4?25920:0));}
 cout<<"keys "<<memo.size()<<" 25-cell "<<n25<<" merging "<<merged<<"\n";assert(merged==0);
}
