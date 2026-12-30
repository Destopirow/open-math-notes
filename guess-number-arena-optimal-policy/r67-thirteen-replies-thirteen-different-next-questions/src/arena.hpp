#include <bits/stdc++.h>
using namespace std;using M=uint64_t;
int cnt(M z){return __builtin_popcountll(z);}int lo(M z){return __builtin_ctzll(z);}
struct Action{int k,w;string word;vector<M> g;};
struct Board{
 vector<string>T;vector<array<int,10>> pos;M heavy=0,all=0;vector<Action>A;vector<int>by[10];unordered_set<string>seen[10];int n,grp;
 Board(int g):grp(g){ifstream f("inputs/names.txt");string t;while(f>>t){int a=0,b=0;for(int j=0;j<6;j++)if(t[j]=="841457"[j]) (j<3?a:b)++;static const int ab[]={21,12,2,10,20,22,31,13,23,30,32}; if(a*10+b!=ab[g])continue;
 array<int,10>p;p.fill(-2);for(int j=0;j<t.size();j++)p[t[j]-48]=j;if(t.size()==7)heavy|=M(1)<<T.size();T.push_back(t);pos.push_back(p);}
 n=T.size();static const int nn[]={33,31,14,23,19,21,11,4,4,4,4};assert(n==nn[g]);all=(M(1)<<n)-1;}
 int mass(M s){return cnt(s)+cnt(s&heavy);}
 int term(M s,int b){return max(0,(b+1)*(1+bool(s&heavy))-mass(s));}
 int label(int k,const string&q,const array<int,10>&p){
 if(k<=136){int v=0;for(int j=0;j<q.size();j++)if(p[q[j]-48]==j)v+=(j<k-128?10:1);return v;}
 if(k==137){int v=0;for(char c:q)v+=p[c-48]>=0;return v;}
 if(k==138){unsigned z=0;for(char c:q){int j=p[c-48];unsigned a=z|(j>=0?1U<<j:0);z=a&~(a-((z<<1)|1));}return cnt(z);}
 int run=0,prev=-20,score=0;for(char c:q){int j=p[c-48];if(j>=0&&j==prev+1)++run;else{if(run)score+=1<<(3*(run-1));run=0;}prev=j;}if(run)score+=1<<(3*(run-1));return score;
 }
 void add(int k,const string&q){int w=q.size();int lab[64],m=0;M v[64]{};for(int i=0;i<n;i++){int a=label(k,q,pos[i]);int j=0;while(j<m&&lab[j]!=a)++j;if(j==m)lab[m++]=a;v[j]|=M(1)<<i;}
 if(m<=1)return;sort(v,v+m);string s((char*)v,m*sizeof(M));if(!seen[w].insert(s).second)return;by[w].push_back(A.size());A.push_back({k,w,q,vector<M>(v,v+m)});}
 void build(int bound=5){for(int w=1;w<=bound;w++){int h=1;for(int j=0;j<w;j++)h*=10;for(int i=0;i<h;i++){string s=to_string(i);s=string(w-s.size(),'0')+s;for(int j=w==1?0:1;j<w;j++)add(128+j,s);for(int k=137;k<=139;k++)add(k,s);}cerr<<grp<<" width "<<w<<" "<<by[w].size()<<endl;}
 // Paid witnesses only; no exclusion inferred from this small bank.
 mt19937 r(66001);for(int w=6;w<=9;w++)for(int i=0;i<1500;i++){string q;while(q.size()<w){auto &s=T[r()%n];switch(i%5){case 0:q+=s.substr(r()%s.size(),2+r()%4);break;case 1:q+=s[q.size()%s.size()];break;case 2:q+=s;break;case 3:q+=char(48+r()%10);break;default:q+=s.substr(r()%s.size(),1);}}q.resize(w);int k=128+1+r()%(w-1);add(k,q);add(139,q);add(138,q);}
 for(int w=1;w<=9;w++)stable_sort(by[w].begin(),by[w].end(),[&](int i,int j){return A[i].g.size()>A[j].g.size();});}
};
