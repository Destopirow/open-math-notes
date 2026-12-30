#include <bits/stdc++.h>
using namespace std;using M=unsigned;int pc(M m){return __builtin_popcount(m);}int lo(M m){return __builtin_ctz(m);}int bit(int w){return 1<<(w-1);}
struct Act{int k,w;string q;vector<M> rows;};
struct D{
 int id,B,F,n;M all=0,heavy=0;vector<string>T;vector<int>orig;vector<array<int,10>>pos;vector<Act>a;vector<int> by[10];unordered_set<string>seen[10];
 D(int i):id(i){ifstream f("work/late"+to_string(i));assert(f>>B>>F);string t;int v;while(f>>t>>v){int j=T.size();T.push_back(t);orig.push_back(v);array<int,10>p;p.fill(-2);for(int h=0;h<t.size();h++)p[t[h]-48]=h;pos.push_back(p);if(t.size()==7)heavy|=1U<<j;}n=T.size();assert(n>0&&n<=31);all=(1U<<n)-1;}
 int mass(M m){return pc(m)+pc(m&heavy);}
 int val(int k,string_view q,const array<int,10>&p){if(k<=136){int a=0,b=0;for(int t=0;t<q.size();t++)if(p[q[t]-48]==t)(t<k-128?a:b)++;return a*10+b;}if(k==137){int a=0;for(char c:q)a+=p[c-48]>=0;return a;}if(k==138){M z=0;for(char c:q){int j=p[c-48];M v=z|(j<0?0u:1u<<j);z=v&~(v-((z<<1)|1));}return pc(z);}int m=0,prev=-20,score=0;for(char c:q){int j=p[c-48];if(j>=0&&j==prev+1)m++;else {if(m)score+=1<<(3*(m-1));m=0;}prev=j;}return score+(m?(1<<(3*(m-1))):0);}
 void add(int k,const string&q){M rows[32]{};int labs[32],h=0,w=q.size();for(int j=0;j<n;j++){int v=val(k,q,pos[j]);int u=0;for(;u<h&&labs[u]!=v;u++);if(u==h)labs[h++]=v;rows[u]|=1u<<j;}if(h<2)return;sort(rows,rows+h);string key((char*)rows,h*sizeof(M));if(!seen[w].insert(key).second)return;by[w].push_back(a.size());a.push_back({k,w,q,{rows,rows+h}});}
 void build(){for(int w=1;w<=5;w++){if(!(F&bit(w)))continue;int N=pow(10,w);for(int i=0;i<N;i++){string q=to_string(i);q=string(w-q.size(),'0')+q;for(int c=(w==1?0:1);c<w;c++)add(128+c,q);for(int k=137;k<=139;k++)add(k,q);}}
 if(false)for(int w=6;w<=9;w++){string q(w,'0');auto rec=[&](auto&&self,int j)->void{if(j==w){for(int c=1;c<w;c++)add(128+c,q);return;}set<char>ds;for(auto&t:T)if(j<t.size())ds.insert(t[j]);for(char c='0';c<='9';c++)if(!ds.count(c)){ds.insert(c);break;}for(char c:ds){q[j]=c;self(self,j+1);}};rec(rec,0);}
 mt19937 rng(71091);for(int w=4;w<=9;w++)for(int i=0;i<5000;i++){string q;while(q.size()<w){auto&t=T[rng()%n];switch(i%5){case 0:q+=t;break;case 1:q+=t.substr(rng()%t.size(),2+rng()%3);break;case 2:q+=t[rng()%t.size()];break;case 3:q+=t[q.size()%t.size()];break;default:q+=char(48+rng()%10);}}q.resize(w);add(139,q);add(138,q);add(128+1+rng()%(w-1),q);}
 for(int w=1;w<=9;w++)stable_sort(by[w].begin(),by[w].end(),[&](int i,int j){return a[i].rows.size()>a[j].rows.size();});
 }
};
struct Solver:D{
 using D::D;int slack;bool relax,scoreonly;const int fail=-100000;
 struct Rec{int v,i;};map<tuple<M,int,int>,Rec> memo;array<M,11> req{};map<pair<M,int>,int> paircap;
 void set(int d,bool u,bool sc=false){slack=d;relax=u;scoreonly=sc;memo.clear();for(int b=0;b<=9;b++){req[b]=0;for(int j=0;j<n;j++)if(b<max(1,orig[j]-slack))req[b]|=1u<<j;}}
 int term(M z,int b){return max(0,(b+1)*(1+!!(z&heavy))-mass(z));}
 int upper(M z,int b){if(pc(z)==1)return scoreonly||!(z&req[b])?b*mass(z):fail;
 if(!scoreonly&&(b<=1||(z&req[b-1])))return fail;
 return max(scoreonly?term(z,b):fail,(b-1)*mass(z));}
 Rec get(M z,int b,int f){auto key=make_tuple(z,b,f);if(auto it=memo.find(key);it!=memo.end())return it->second;
 int ub=upper(z,b);if(ub==fail||pc(z)==1||b<=1)return {ub,-1};int best=scoreonly?term(z,b):fail;int witness=-1;
 if(relax&&!(z==all&&b==B)&&b>=2&&(scoreonly||!(req[b-2]&z))){int x=(b-2)*mass(z);/* no paid injective root, proved by obstruct.cpp */if(x>best){best=x;witness=-2;}}
 for(int phase=0;phase<2;phase++){for(int w=1;w<=9;w++){bool fresh=f&bit(w);if((phase==0)!=fresh||(!fresh&&(relax||(z==all&&b==B))))continue;int cost=fresh?1:2,bb=b-cost;if(bb<0||!scoreonly&&(req[bb]&z))continue;
 int G=f&~bit(w);
 for(int i:by[w]){if(best==ub)return memo[key]={best,witness};
 M rr[32];int h=0,up=0;bool ok=true;for(M full:a[i].rows){M u=z&full;if(!u)continue;int v=upper(u,bb);if(v==fail){ok=false;break;}rr[h++]=u;up+=v;}
 if(!ok||h<2||up<=best)continue;
 for(int j=0;j<h&&up>best;j++){M u=rr[j];int v=get(u,bb,G).v;if(v==fail){up=fail;break;}up+=v-upper(u,bb);}
 if(up>best){best=up;witness=i;}
 }
 }}return memo[key]={best,witness};
 }
 string tree(M z,int b,int f){auto x=get(z,b,f);if(x.i<0)return "null";auto &v=a[x.i];string t="["+to_string(v.k)+",\""+v.q+"\",[";bool first=true;for(M s:v.rows)if(M u=s&z){auto y=get(u,b-2+!!(f&bit(v.w)),f&~bit(v.w));if(y.i>=0){if(!first)t+=",";first=false;t+="[\""+T[lo(u)]+"\","+tree(u,b-2+!!(f&bit(v.w)),f&~bit(v.w))+"]";}}return t+"]]";}
};
int main(int argc,char**argv){for(int I=1;I<argc;I++){int id=atoi(argv[I]);Solver s(id);s.build();for(int safe:{0,1}){s.set(99,false,!safe);auto lo=s.get(s.all,s.B,s.F);auto tr=s.tree(s.all,s.B,s.F);s.set(99,true,!safe);auto up=s.get(s.all,s.B,s.F);cout<<id<<" "<<safe<<" "<<lo.v<<" "<<up.v<<" "<<tr<<endl;}}}
