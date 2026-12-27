#include <bits/stdc++.h>
using namespace std;
using A=array<unsigned char,40>;
int main(){
 int j,n,r,label[256]={};map<vector<int>,int> ids;
 for(int q=0;q<256;q++){vector<int>v;for(int l=1;l<=8;l++){int t=0;for(int i=0;i<=8-l;i++)t+=((q>>i)&((1<<l)-1))==((1<<l)-1);v.push_back(t);}if(!ids.count(v))ids[v]=ids.size();label[q]=ids.at(v);}
 while(cin>>j>>n>>r){
 vector<string>C(n);for(auto&t:C)cin>>t;
 A E[100]={};for(int i=0;i<100;i++)for(int z=0;z<n;z++)E[i][z]=C[z].find(to_string(100+i).substr(1))!=string::npos;
 int best=0;long long pairs=0;
 for(int d=0;d<10;d++){
 set<A>X,Y;
 for(int h=0;h<10000;h++)for(int s=0;s<2;s++){
 int w=s?10000*d+h:10*h+d;A a={};
 for(int b=3;b>=0;b--,w/=10)for(int i=0;i<n;i++)a[i]|=E[w%100][i]<<(b+4*s);
 (s?Y:X).insert(a);}
 vector<A>V(Y.begin(),Y.end());pairs+=X.size()*V.size();
 for(auto&x:X)for(auto&y:V){unsigned char c[64]={};int v=0;
 for(int i=0;i<n;i++){int k=c[label[x[i]|y[i]]]++;v+=k==0?2:(k>=2&&k<r);}
 best=max(best,v);}
 }
 cout<<j<<" "<<pairs<<" "<<best<<endl;
 }
}
