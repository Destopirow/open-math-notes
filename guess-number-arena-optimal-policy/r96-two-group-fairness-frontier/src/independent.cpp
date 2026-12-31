// Independent cumulative-slack implementation; no inherited C++ headers or DP.
// Build the board from the named first-gate records and re-observe every question.
#include <bits/stdc++.h>
using namespace std;
using M=uint64_t;using L=long long;using Part=vector<M>;using Prof=array<L,36>;
const L NA=-1;vector<string>N;vector<pair<int,int>>pairs0;M all,twice;array<L,45>W;
int ix(M v){return __builtin_ctzll(v);}int sz(M v){return __builtin_popcountll(v);}
int mass(M m){return sz(m)+sz(m&twice);}
bool dirty(M m){for(auto[a,b]:pairs0)if((m>>a&1)&&(m>>b&1))return true;return false;}
long long resp(int k,const string&q,const string&s){
 if(k<=136){int a=0,b=0;for(int j=0;j<(int)min(s.size(),q.size());j++)if(q[j]==s[j])((j<k-128)?a:b)++;return a*16+b;}
 if(k==137){int n=0;for(char c:q)n+=s.find(c)!=string::npos;return n;}
 if(k==138){vector<unsigned>tails;for(char c:q){auto at=s.find(c);if(at!=string::npos){auto it=lower_bound(tails.begin(),tails.end(),at);if(it==tails.end())tails.push_back(at);else *it=at;}}return tails.size();}
 // Count occurrences of every substring length. With unique letters, a matched adjacent
 // pair fixes both positions, so consecutive true edges on the query glue into one run.
 int cnt[10]{},len=1;for(int i=1;i<=(int)q.size();i++){
  if(i<(int)q.size()&&s.find(q.substr(i-1,2))!=string::npos)len++;else{for(int k=2;k<=len;k++)cnt[k]+=len-k+1;len=1;}
 }
 L v=0;for(int k=2;k<=9;k++)v=10*v+cnt[k];return v;
}
Part proj(int k,string q){map<L,M>g;for(int i=0;i<(int)N.size();i++)g[resp(k,q,N[i])]|=M(1)<<i; Part v;for(auto[a,m]:g)v.push_back(m);sort(v.begin(),v.end());return v;}
Part shrink(const Part&p,M m){Part v;for(M x:p)if(x&m)v.push_back(x&m);sort(v.begin(),v.end());return v;}
set<Part>fresh[4],high;map<string,pair<int,Part>>roots;
map<pair<M,int>,vector<Part>>fc;map<M,vector<Part>>pc;
const vector<Part>& fq(M m,int w){auto k=pair{m,w};if(!fc.count(k)){set<Part>s;for(const Part&p:fresh[w])s.insert(shrink(p,m));fc[k]={s.begin(),s.end()};}return fc.at(k);}
const vector<Part>& pq(M m){if(!pc.count(m)){set<Part>s;if(sz(m)>12)for(const Part&p:high){Part v=shrink(p,m);if(v.size()>12)s.insert(v);}pc[m]={s.begin(),s.end()};}return pc.at(m);}
L best(M m){L a=0;for(;m;m&=m-1)a=max(a,W[ix(m)]);return a;}
L top(M m,int k){vector<L>v;for(;m;m&=m-1)v.push_back(W[ix(m)]);sort(v.rbegin(),v.rend());return accumulate(v.begin(),v.begin()+min(k,(int)v.size()),0ll);}
Prof start(int cost,L score){Prof p;for(int e=0;e<36;e++)p[e]=cost>e?NA:score;return p;}
Prof combine(const Prof&a,const Prof&b){Prof r;r.fill(NA);for(int c=0;c<=35;c++)for(int i=0;i<=c;i++)if(a[i]>=0&&b[c-i]>=0)r[c]=max(r[c],a[i]+b[c-i]);return r;}
map<pair<M,int>,Prof>memo2,memo3;
Prof two(M m,int f){
 auto k=pair{m,f};if(memo2.count(k))return memo2[k];
 int n=mass(m),d=dirty(m);Prof r=start(d*2*n,d?0:best(m));
 for(auto&p:fq(m,f)){int c=d*n;L s=0;for(auto z:p){if(dirty(z))c+=mass(z);else s+=best(z);}for(int e=c;e<=35;e++)r[e]=max(r[e],s);}
 return memo2[k]=r;
}
map<M,vector<Part>> local;
map<M,int>cutrank;
void banks(){
 ifstream cfg("work/banks.tsv");M m;int cutoff;while(cfg>>m>>cutoff){cutrank[m]=cutoff;ifstream in("work/bank-"+to_string(m)+".tsv");assert(in);int k,r;string q;while(in>>k>>q>>r){Part p;for(int j=0;j<r;j++){int x;in>>x;M z=0;int bit=1;for(M v=m;v;v&=v-1,bit*=2)if(x&bit)z|=v&-v;p.push_back(z);}sort(p.begin(),p.end());assert(shrink(proj(k,q),m)==p);local[m].push_back(p);}}
}
Prof three(M m,int f){
 auto k=pair{m,f};if(memo3.count(k))return memo3[k];int n=mass(m),d=dirty(m);
 Prof r=start(2*n*d,top(m,local.count(m)?cutrank[m]-1:12));
 if(2*n*d<=35)for(const auto&p:(local.count(m)?local.at(m):pq(m))){L score=0;int price=2*n*d;for(M z:p){if(dirty(z))price+=mass(z);else score+=best(z);}for(int e=price;e<=35;e++)r[e]=max(r[e],score);}
 for(int u=1;u<=3;u++)if(u!=f)for(auto&p:fq(m,u)){Prof a=start(d*n,0);for(M z:p)a=combine(a,two(z,6-f-u));for(int e=0;e<=35;e++)r[e]=max(r[e],a[e]);}
 return memo3[k]=r;
}
int main(int ac,char**av){assert(ac>1);set<string>want(av+1,av+ac);
 ifstream in("p86/cert/site.txt");string line;vector<string>H;
 while(getline(in,line)){istringstream row(line);int k;row>>k;if(k!=1)continue;string s;while(row>>s)H.push_back(s);}
 sort(H.begin(),H.end());assert(H.size()==129);for(auto&s:H)if(resp(139,"25046",s)==resp(139,"25046",H[0]))N.push_back(s);assert(N.size()==45);all=(1ull<<45)-1;
 int ii=0;for(auto&s:N){assert(s.size()>=7&&s.size()<=9);if(s.size()==7)twice|=1ull<<ii;ii++;}assert(mass(all)==47);
 for(auto[a,b]:vector<pair<int,int>>{{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}}){int i=find(N.begin(),N.end(),H[a])-N.begin(),j=find(N.begin(),N.end(),H[b])-N.begin();assert(i<45&&j<45);pairs0.push_back({i,j});}
 for(int w=1;w<=3;w++){for(int n=0;n<(int)pow(10,w);n++){string q=to_string(n);q=string(w-q.size(),'0')+q;vector<int>ks={137,138,139};for(int c=w==1?0:1;c<w;c++)ks.push_back(128+c);for(int k:ks){auto p=proj(k,q);fresh[w].insert(p);string label=to_string(k)+":"+q;if(want.count(label))roots[label]={w,p};}}}
 assert(roots.size()==want.size());ifstream bank("work/high.tsv");int t,k,lines=0;string q;while(bank>>k>>q>>t){++lines;auto p=proj(k,q);if(p.size()>12)high.insert(p);}assert(lines==146700);
 banks();int label;while(cin>>label){for(L&v:W)cin>>v;assert(*min_element(W.begin(),W.end())>=0);memo2.clear();memo3.clear();
 for(auto&[query,wp]:roots){auto&[w,p]=wp;Prof g=start(0,0);for(M z:p)g=combine(g,three(z,w));cout<<label<<" "<<query;for(L v:g)cout<<" "<<v;cout<<"\n";}
 }
}
