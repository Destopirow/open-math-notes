#include <bits/stdc++.h>
using namespace std;
int chi(int u,int x){return __builtin_parity((unsigned)(u&x))?-1:1;}
bool freq(int n,const vector<int>&S,const vector<int>&T,int k,int h){for(int u=1;u<n;u++){int s=0,t=0;for(int j:S)s+=chi(u,j);for(int j:T)t+=chi(u,j);int den=s+k*t,num=-8*(s+h*t);if(den==0){if(num!=0)return false;}else if(num%den||abs(num/den)>8||(num/den)&1)return false;}return true;}
int main(){
 for(vector<int>T: {vector<int>{0,1,2,3},vector<int>{0,1,2,4}}){long long tested=0,pass=0;vector<int>S;function<void(int)>dfs=[&](int j){if(S.size()==6){tested++;pass+=freq(32,S,T,4,1);return;}for(int k=j;k<32;k++)if(find(T.begin(),T.end(),k)==T.end()){S.push_back(k);dfs(k+1);S.pop_back();}};dfs(0);cout<<"plane small B T "<<T[3]<<" tests "<<tested<<" pass "<<pass<<"\n";}
 vector<int>B={0,1,2,4};map<pair<int,int>,int>pop;
 for(int code=0;code<6561;code++){int c=code;vector<int>C,D;for(int j=0;j<8;j++){if(c%3==1)C.push_back(j);if(c%3==2)D.push_back(j);c/=3;}int Y[8]={},V[8]={};for(int b:B){for(int x:C)V[b^x]++;for(int x:D)Y[b^x]++;}bool good=true;for(int j=0;j<8;j++)if((Y[j]!=0&&Y[j]!=2)||V[j]>1||Y[j]*V[j])good=false;if(good)pop[{C.size(),D.size()}]++;}
 for(auto [x,m]:pop)cout<<"block "<<x.first<<" "<<x.second<<" "<<m<<"\n";
 vector<int>S,T={0,1};long long tested=0,pass=0;function<void(int,int)>dfs=[&](int j,int rem){if(rem==0){tested++;pass+=freq(16,S,T,8,2);return;}if(j==16)return;for(int k=0;k<=min(2,rem);k++){for(int z=0;z<k;z++)S.push_back(j);dfs(j+1,rem-k);for(int z=0;z<k;z++)S.pop_back();}};dfs(2,6);cout<<"tetra tests "<<tested<<" pass "<<pass<<"\n";
}
