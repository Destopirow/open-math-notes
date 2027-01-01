#include <bits/stdc++.h>
using namespace std;using M=uint64_t;M Dbl=0,H=((1ull<<45)-1)^4095;int mass(M u){return __builtin_popcountll(u)+__builtin_popcountll(u&Dbl);}
int main(){Dbl=(1ull<<22)|(1ull<<31);unordered_set<M>L;M u;int j;while(cin>>u>>j){assert(!(u&4095)&&!(u&~H)&&mass(u)==9);L.insert(u);}assert(L.size()==13300);vector<M>v(L.begin(),L.end());sort(v.begin(),v.end());mt19937_64 rng(19980915);shuffle(v.begin(),v.end(),rng);vector<M> bloom(1<<23);auto loc=[](M x){x^=x>>23;x*=0x9e3779b97f4a7c15ull;x^=x>>31;x*=0xbf58476d1ce4e5b9ull;return int(x>>35);};
auto setb=[&](int i){bloom[i>>6]|=1ull<<(i&63);};auto has=[&](int i){return bool((bloom[i>>6]>>(i&63))&1);};
auto mark=[&](M x){setb(loc(x));setb(loc(~x));};auto possible=[&](M x){return has(loc(x))&&has(loc(~x));};
for(int i=0;i<v.size();i++)for(int j=0;j<i;j++)if(!(v[i]&v[j]))mark(v[i]|v[j]);cerr<<"policies "<<v.size()<<" Bloom words "<<bloom.size()<<endl;
long long inp=0,trip=0;for(M A:v)for(M B:v){M I=A&B;if(mass(I)!=1)continue;M U=A|B;if(!possible(H^U))continue;++inp;
 M u5=A^I,u4=B^I;
 for(M r1=u5;r1;r1=(r1-1)&u5)if(mass(r1)==5)
 for(M r5=u4;r5;r5=(r5-1)&u4)if(mass(r5)==4){
  M C=r1|r5,F=r1|(u4^r5);
  if(!L.count(C)||!L.count(F))continue;++trip;
  M w4=u4^r5,r2=u5^r1;
  for(M s=w4;s;s=(s-1)&w4){M x=r2|r5|s,y=r2|r5|(w4^s);if(!L.count(x)||!L.count(y))continue;
   M sat=0;for(M x:v)if(!(x&U)&&L.count(H^U^x)){sat=x;break;}if(!sat)continue;cout<<sat<<" "<<((H^U)^sat)<<" "<<A<<" "<<B<<" "<<F<<" "<<x<<" "<<y<<" "<<C<<endl;cerr<<"found after "<<inp<<" pair and "<<trip<<" quadruple reversals"<<endl;return 0;}
 }}
cerr<<"no witness in this menu; "<<inp<<" "<<trip<<endl;return 0;}
