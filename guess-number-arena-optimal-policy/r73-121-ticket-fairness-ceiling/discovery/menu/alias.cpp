#include <bits/stdc++.h>
using namespace std;using M=unsigned;unsigned pc(unsigned m){return __builtin_popcount(m);}int val(int k,string_view q,const array<int,10>&p){
 if(k<=136){int x=0,y=0;for(int i=0;i<q.size();i++)if(p[q[i]-48]==i)(i<k-128?x:y)++;return 10*x+y;}
 if(k==137){int x=0;for(char c:q)x+=p[c-48]>=0;return x;}if(k==138){unsigned z=0;for(char c:q){int j=p[c-48];auto v=z|(j<0?0u:1u<<j);z=v&~(v-((z<<1)|1));}return pc(z);}
 int m=0,pr=-20,sc=0;for(char c:q){int j=p[c-48];if(j>=0&&j==pr+1)m++;else{if(m)sc+=1<<(3*(m-1));m=0;}pr=j;}return sc+(m?1<<(3*(m-1)):0);}
struct Site{int n,h;vector<string>T;vector<int>lbl;vector<array<int,10>>pos;vector<pair<int,string>>qs;array<pair<int,string>,10>match;int deb[256];unordered_map<int,int>back;mt19937 rng;
bool tryq(int k,const string&q){int w=q.size();if(match[w].first)return true;if(h>100)return false;fill(deb,deb+h,-1);back.clear();for(int i=0;i<n;i++){int v=val(k,q,pos[i]),j=lbl[i];if(deb[j]!=-1){if(deb[j]!=v)return false;}else{if(!back.emplace(v,j).second)return false;deb[j]=v;}}match[w]={k,q};return true;}
bool word(const string&q){int w=q.size();for(int j=w==1?0:1;j<w;j++)if(tryq(128+j,q))return true;for(int k:{139,138,137})if(tryq(k,q))return true;return false;}
void run(int id){rng.seed(20261230);for(auto [k,q]:qs)assert(tryq(k,q));for(int w=1;w<=9;w++)if(!match[w].first){for(auto [k,q]:qs){int v=q.size();if(v>=w){for(int j=0;j+w<=v&&!match[w].first;j++)word(q.substr(j,w));}else{for(int dig=0;dig<10&&!match[w].first;dig++){auto z=string(w-v,char(48+dig));word(q+z);word(z+q);}for(int it=0;it<60&&!match[w].first;it++){string z;while(z.size()<w-v)z+=char(48+rng()%10);word(q+z);}}if(match[w].first)break;}if(match[w].first)continue;
 for(const auto&t:T){if(t.size()>=w){for(int j=0;j+w<=t.size()&&!match[w].first;j++)word(t.substr(j,w));}if(match[w].first)break;if(n>60)break;}
 int lim=(w<=2?pow(10,w):w==3?1000:n<=30?700:100);
 for(int j=0;j<lim&&!match[w].first;j++){string q;if(w<=3){q=to_string(j);q=string(w-q.size(),'0')+q;}else{while(q.size()<w){auto&t=T[rng()%n];int a=rng()%t.size();if(j%3==0)q+=char(48+rng()%10);else if(j%3==1)q+=t[q.size()%t.size()];else q+=t.substr(a,1+rng()%4);}q.resize(w);}word(q);}}
 cout<<id;for(int w=1;w<=9;w++)if(match[w].first)cout<<" "<<match[w].first<<":"<<match[w].second;cout<<'\n';}
};int main(){ifstream f("work/app");int n,m,h,id=0;while(f>>n>>m>>h){Site s;s.n=n;s.h=h;for(int i=0;i<n;i++){string t;int j;f>>t>>j;s.T.push_back(t);s.lbl.push_back(j);array<int,10>p;p.fill(-2);for(int j=0;j<t.size();j++)p[t[j]-48]=j;s.pos.push_back(p);}for(int j=0;j<m;j++){int k;string q;f>>k>>q;s.qs.emplace_back(k,q);}s.run(id++);}}
