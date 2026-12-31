#include "coverfake.hpp"
#undef main
int main(){initialize();map<pair<int,string>,int>extra;for(string f:{"c585a","cap071","cap357"}){ifstream in("p91/cert/"+f+".tsv");M m;int k;string q;while(in>>m>>k>>q)extra[{k,q}]=1;}for(auto&[a,_]:extra)paid.push_back(project(a.first,a.second));
long long W[45];while(cin>>W[0]){for(int i=1;i<45;i++)cin>>W[i];for(M m:{34763729490503ull,7266908626505ull}){for(auto [i,j]:E)assert(!((m>>i&1)&&(m>>j&1))); vector<long long>w;for(M u=m;u;u&=u-1)w.push_back(W[first(u)]);sort(w.rbegin(),w.rend());long long tail=accumulate(w.begin(),w.begin()+min(12,(int)w.size()),0ll),best=-1;string a;for(auto&q:paid){long long t=0;for(M c:q.p){long long v=0;for(M n=c&m;n;n&=n-1)v=max(v,W[first(n)]);t+=v;}if(t>best){best=t;a=repr(q);}}
cout<<m<<" "<<w.size()<<" "<<tail<<" "<<best<<" "<<max(tail,best)<<" "<<a<<endl;}}}
