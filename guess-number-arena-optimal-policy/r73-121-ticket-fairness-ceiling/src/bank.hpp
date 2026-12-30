#include <bits/stdc++.h>
using namespace std;using M=unsigned;int pc(M m){return __builtin_popcount(m);}int lo(M m){return __builtin_ctz(m);}int bit(int w){return 1<<(w-1);}
struct Act{int k,w;string q;vector<M> rows;};
struct D{
 int id,B,F,n;M all=0,heavy=0;vector<string>T;vector<int>orig;vector<array<int,10>>pos;vector<Act>a;vector<int> by[10];unordered_set<string>seen[10];
 D(int i):id(i){ifstream f("work/node"+to_string(i));assert(f>>B>>F);string t;int v;while(f>>t>>v){int j=T.size();T.push_back(t);orig.push_back(v);array<int,10>p;p.fill(-2);for(int h=0;h<t.size();h++)p[t[h]-48]=h;pos.push_back(p);if(t.size()==7)heavy|=1U<<j;}n=T.size();assert(n>0&&n<=31);all=(1U<<n)-1;}
 int mass(M m){return pc(m)+pc(m&heavy);}
 int val(int k,string_view q,const array<int,10>&p){if(k<=136){int a=0,b=0;for(int t=0;t<q.size();t++)if(p[q[t]-48]==t)(t<k-128?a:b)++;return a*10+b;}if(k==137){int a=0;for(char c:q)a+=p[c-48]>=0;return a;}if(k==138){M z=0;for(char c:q){int j=p[c-48];M v=z|(j<0?0u:1u<<j);z=v&~(v-((z<<1)|1));}return pc(z);}int m=0,prev=-20,score=0;for(char c:q){int j=p[c-48];if(j>=0&&j==prev+1)m++;else {if(m)score+=1<<(3*(m-1));m=0;}prev=j;}return score+(m?(1<<(3*(m-1))):0);}
 void add(int k,const string&q){M rows[32]{};int labs[32],h=0,w=q.size();for(int j=0;j<n;j++){int v=val(k,q,pos[j]);int u=0;for(;u<h&&labs[u]!=v;u++);if(u==h)labs[h++]=v;rows[u]|=1u<<j;}if(h<2)return;sort(rows,rows+h);string key((char*)rows,h*sizeof(M));if(!seen[w].insert(key).second)return;by[w].push_back(a.size());a.push_back({k,w,q,{rows,rows+h}});}
 void build(){for(int w=1;w<=5;w++){if(!(F&bit(w)))continue;int N=pow(10,w);for(int i=0;i<N;i++){string q=to_string(i);q=string(w-q.size(),'0')+q;for(int c=(w==1?0:1);c<w;c++)add(128+c,q);for(int k=137;k<=139;k++)add(k,q);}}
 for(int w=1;w<=9;w++)stable_sort(by[w].begin(),by[w].end(),[&](int i,int j){return a[i].rows.size()>a[j].rows.size();});
 }
};
