#include <bits/stdc++.h>
using namespace std;using U=uint64_t;using V=vector<int>;
int pc(U x){return __builtin_popcountll(x);}int lo(U x){return __builtin_ctzll(x);}int bit(int w){return 1<<(w-1);}
struct O{int k;string q;vector<U>p;};struct Sol{int v,a;};
struct Board{int id,b,f,n,goal;vector<string>T;V weight;vector<array<int,10>>pos;vector<O>ops;V ix[10];unordered_set<string> seen[10];map<tuple<U,int,int>,Sol>memo;map<pair<U,int>,int>ones;U all,heavy[8]{};mt19937 rng;
 int mass(U z){int v=0;while(z){int i=lo(z);v+=weight[i];z&=z-1;}return v;}
 int val(int k,string_view q,const array<int,10>&p){if(k<=136){int a=0,h=0;for(int j=0;j<q.size();j++)if(p[q[j]-48]==j)(j<k-128?a:h)++;return a*10+h;}
 if(k==137){int h=0;for(char c:q)h+=p[c-48]>=0;return h;}
 if(k==138){unsigned s=0;for(char c:q){int j=p[c-48];unsigned u=s|(j<0?0u:1u<<j);s=u&~(u-(2*s+1));}return pc(s);}
 int m=0,pr=-30,z=0;for(char c:q){int j=p[c-48];if(j>=0&&j==pr+1)m++;else {if(m)z+=1<<(3*(m-1));m=0;}pr=j;}return z+(m?1<<(3*(m-1)):0);}
 void add(int k,const string&q){int w=q.size(),h=0;int labels[50];U a[50]{};for(int i=0;i<n;i++){int z=val(k,q,pos[i]),j=0;while(j<h&&labels[j]!=z)j++;if(j==h)labels[h++]=z;a[j]|=1ULL<<i;}if(h<2)return;sort(a,a+h);if(!seen[w].insert(string((char*)a,h*8)).second)return;ix[w].push_back(ops.size());ops.push_back({k,q,{a,a+h}});}
 void build(){all=(1ULL<<n)-1;rng.seed(8319+id);int fact[10]{1};for(int k=1;k<10;k++)fact[k]=k*fact[k-1];for(auto&t:T){array<int,10>pp;pp.fill(-30);for(int i=0;i<t.size();i++)pp[t[i]-48]=i;pos.push_back(pp);weight.push_back(fact[9-t.size()]);}
 for(int w=1;w<=9;w++){set<string>C;for(auto&t:T){for(int j=0;j+w<=t.size();j++)C.insert(t.substr(j,w));string q=t;q.resize(w,'9');C.insert(q);}
 for(int j=0;j<(w==1?10:w==2?100:w==3?1000:1800);j++){string q;if(w<=3){q=to_string(j);q=string(w-q.size(),'0')+q;}else while(q.size()<w){auto&t=T[rng()%n];switch(j%5){case 0:q+=t[q.size()%t.size()];break;case 1:q+=t.substr(rng()%t.size(),1+rng()%4);break;case 2:q+=t[rng()%t.size()];break;case 3:q+=t.substr(q.size()%t.size(),1+rng()%4);break;default:q+=char(48+rng()%10);}}q.resize(w);C.insert(q);}
 for(auto&q:C){for(int c=(w==1?0:1);c<w;c++)add(128+c,q);for(int k:{139,138,137})add(k,q);}sort(ix[w].begin(),ix[w].end(),[&](int a,int z){if(ops[a].p.size()!=ops[z].p.size())return ops[a].p.size()>ops[z].p.size();return a<z;});}}
 int inject(U z,int F){if(pc(z)<2)return -1;auto key=make_pair(z,F);if(auto it=ones.find(key);it!=ones.end())return it->second;int n=pc(z);for(int w=1;w<=9;w++)if(F&bit(w))for(int a:ix[w]){if(ops[a].p.size()<n)break;bool ok=true;for(U p:ops[a].p){U g=z&p;if(g&(g-1)){ok=false;break;}}if(ok)return ones[key]=a;}return ones[key]=-1;}
 Sol solve(U z,int b,int F,int deep){if(pc(z)==1)return {b*mass(z),-1};int W=mass(z);if(b<=1)return {-99999,-1};int j=inject(z,F);if(j>=0)return {(b-1)*W,j};if(b==2)return {-99999,-1};
 auto key=make_tuple(z,b,F);if(auto it=memo.find(key);it!=memo.end())return it->second;
 j=inject(z,511^F);Sol r={j<0?-99999:(b-2)*W,j};
 using Rank=pair<array<int,3>,int>;vector<Rank> cand[2];
 auto test=[&](int a,int bb,int ff,bool rec){int up=0,sq=0;vector<U>gr;for(U e:ops[a].p){U g=z&e;if(!g)continue;if(g==z)return;if(g&(g-1))gr.push_back(g),up+=(bb-1)*mass(g),sq+=pc(g)*pc(g);else up+=bb*mass(g);}if(up<=r.v)return;int sc=up,est=up;bool poss=true;for(U g:gr){int k=inject(g,ff);if(k>=0)continue;est-=max(1,mass(g)/2);if(bb>=3&&inject(g,511^ff)>=0)sc-=mass(g);else poss=false;}if(poss&&sc>r.v)r={sc,a};if(rec&&bb>=3&&up>r.v)cand[bool(F&bit(ops[a].q.size()))].push_back({{-est,sq,-up},a});};
 for(int w=1;w<=9;w++)if(F&bit(w))for(int a:ix[w])test(a,b-1,F&~bit(w),deep==0);
 if(b>=4)for(int w=1;w<=9;w++)if(!(F&bit(w)))for(int a:ix[w])test(a,b-2,F,deep==0);
 if(deep==0)for(auto&v:cand){sort(v.begin(),v.end());set<pair<int,vector<U>>>se;int count=0;for(auto [rk,a]:v){if(-rk[2]<=max(r.v,goal))continue;int w=ops[a].q.size(),bb=b-2+bool(F&bit(w)),ff=F&~bit(w);vector<U>g;for(U p:ops[a].p)if(p&z)g.push_back(p&z);sort(g.begin(),g.end());if(!se.emplace(ff,g).second)continue;int sc=0;for(auto c:g){auto x=solve(c,bb,ff,1);if(x.v<0){sc=-99999;break;}sc+=x.v;}if(sc>r.v)r={sc,a};if(++count>=50)break;}}
 return memo[key]=r;}
 string tree(U z,int b,int F,Sol v){if(v.a<0)return "null";auto&o=ops[v.a];int bb=b-2+bool(F&bit(o.q.size())),ff=F&~bit(o.q.size());string s="["+to_string(o.k)+",\""+o.q+"\",[";bool first=true;for(U p:o.p){U g=z&p;if(!(g&(g-1)))continue;auto t=solve(g,bb,ff,1);assert(t.v>=0);if(!first)s+=",";first=false;s+="[\""+T[lo(g)]+"\","+tree(g,bb,ff,t)+"]";}return s+"]]";}
};
int main(int ac,char**av){int l=ac>1?atoi(av[1]):0,r=ac>2?atoi(av[2]):9999;map<int,int>goals;int id,s;string mode;ifstream b("work/targets");while(b>>mode>>id>>s){goals[id]=goals.count(id)?min(s,goals[id]):s;}ifstream in("work/little");int B,F,n;while(in>>id>>B>>F>>n){Board a;a.id=id;a.n=n;a.b=B;a.f=F;a.goal=goals[id];a.T.resize(n);for(auto&t:a.T)in>>t;if(id<l||id>=r)continue;a.build();auto v=a.solve(a.all,B,F,0);if(v.v>a.goal){ofstream o("work/extra/patch-"+to_string(id)+".json");o<<a.tree(a.all,B,F,v)<<'\n';cout<<"board "<<id<<" b "<<B<<" n "<<n<<" old "<<a.goal<<" witness "<<v.v<<endl;}if(id%50==0)cerr<<id<<endl;}}
