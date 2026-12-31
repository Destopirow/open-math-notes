#include "coverfake.hpp"
#undef main
int main(){initialize();long long w[45];for(auto&v:w)cin>>v;
 for(M m:{29592358285895ull,5592009670688ull,8375387488672ull,26808984535040ull}){
  int cut=m==5592009670688ull?9:12;vector<int> ww;for(int i=0;i<45;i++)if(m>>i&1)ww.push_back(w[i]);sort(ww.rbegin(),ww.rend());long long tail=accumulate(ww.begin(),ww.begin()+min(cut,(int)ww.size()),0ll),best=0;string act;
  auto scan=[&](Q0 const&q){long long val=0;for(M s:q.p){long long hi=0;for(M a=m&s;a;a&=a-1)hi=max(hi,w[first(a)]);val+=hi;}if(val>best){best=val;act=repr(q);}};
  for(auto&q:paid)scan(q);
  if(cut==9){ifstream f("p91/cert/cap071.tsv");M s;int k;string q;while(f>>s>>k>>q)scan(project(k,q));}
  cout<<m<<" "<<accumulate(ww.begin(),ww.end(),0ll)<<" "<<cut<<" "<<tail<<" "<<best<<" "<<max(tail,best)<<" "<<act<<endl;
 }}
