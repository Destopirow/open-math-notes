#define main trainmain
#include "train.cpp"
#undef main
using U=uint32_t;int ct(U v){return __builtin_popcount(v);}int bit(U v){return __builtin_ctz(v);}
struct FAct{Q q;vector<U> groups;};
struct Rec{int lo,hi;string tree;};
struct Solver{
 vector<Target>X;int n,b0,M0,inc;vector<FAct> bank[10];vector<Q> rep;set<pair<int,string>>reps;
 map<tuple<U,int,int>,Rec> memo;U full,heavy; long long visited=0,neval=0;int dec(int k,int w){return k;}
 int W(U z){return ct(z)+ct(z&heavy);}int hold(U z,int b){return max(0,(b+1)*(1+!!(z&heavy))-W(z));}
 int one(U z,int b){return max(hold(z,b),(b-1)*W(z));}
 void gen(int w){set<vector<U>>sigs;
  auto put=[&](int k,const string&s){Q q(k,s);array<int,32>labs;vector<U>g;for(int i=0;i<n;i++){int y=obs(q,X[i]),j=0;for(;j<(int)g.size();j++)if(labs[j]==y)break;if(j==(int)g.size()){labs[j]=y;g.push_back(0);}g[j]|=1u<<i;}
  if(g.size()<2||!sigs.insert(g).second)return;bank[w].push_back({q,g});};
  if(w<=5){
  // Enumerate exact green response columns; local blank/equal column duplicates are removed separately at each position.
  vector<string>cols;for(int i=0;i<w;i++){set<U>seen;string c;for(char d='0';d<='9';d++){U z=0;for(int j=0;j<n;j++)if(i<X[j].n&&X[j].s[i]==d)z|=1u<<j;if(seen.insert(z).second)c+=d;}cols.push_back(c);}
  string q(w,'0');function<void(int)>green=[&](int i){if(i==w){for(int c=w==1?0:1;c<w;c++)put(128+c,q);return;}for(char d:cols[i]){q[i]=d;green(i+1);}};green(0);
  // Y, L, R: all words of this width. Collapsing two globally absent symbols is sound for all three on this C.
  string alph;bool absent=false;for(int d=0;d<10;d++){bool any=false;for(auto&t:X)any|=t.p[d]>=0;if(any||!absent)alph+=char(48+d);if(!any)absent=true;}
  function<void(int)>word=[&](int i){if(i==w){if(is_sorted(q.begin(),q.end()))put(137,q);put(138,q);if(w>=2)put(139,q);return;}for(char d:alph){q[i]=d;word(i+1);}};word(0);
  }else{for(auto&q:rep)if(q.n==w)put(q.k,q.w);}
  stable_sort(bank[w].begin(),bank[w].end(),[&](auto&a,auto&b){auto get=[&](auto&s){int u=0;for(U g:s.groups)if(ct(g)==1)u+=W(g);return make_pair(u,s.groups.size());};return get(a)>get(b);});
 }
 void rp(int k,const string&s){if(reps.emplace(k,s).second)rep.emplace_back(k,s);}
 void init(){
  full=(1u<<n)-1;heavy=0;for(int i=0;i<n;i++)if(X[i].wt==2)heavy|=1u<<i;
  for(auto&t:X)for(int w=1;w<=9;w++){string s=t.s.substr(0,w);while(int(s.size())<w)s+='9';for(int c=w==1?0:1;c<w;c++)rp(128+c,s);for(int k=137;k<=139;k++)rp(k,s);for(int l=0;l+w<=t.n;l++){auto a=t.s.substr(l,w);rp(138,a);rp(139,a);}}
  for(int w=4;w<=9;w++)for(int it=0;it<180;it++){string s;while((int)s.size()<w){auto&t=X[rng()%n];int l=2+rng()%3;s+=t.s.substr(rng()%(t.n-l+1),l);}s.resize(w);rp(139,s);rp(138,s);rp(129+rng()%(w-1),s);}
  for(int w=1;w<=9;w++)if(!(M0>>w&1))gen(w);
 }
 string node(const Q&q,const vector<pair<U,string>>&subs){string s="["+to_string(q.k)+",\""+q.w+"\",[";bool first=true;for(auto&[g,p]:subs)if(p!="null"){if(!first)s+=",";first=false;s+="[\""+X[bit(g)].s+"\","+p+"]";}return s+"]]";}
 Rec dp(U z,int b,int M){int h=hold(z,b),c=one(z,b),mass=W(z);if(c<=h)return{h,h,"null"};auto key=make_tuple(z,b,M);auto it=memo.find(key);if(it!=memo.end())return it->second;visited++;
 int idealRep=max(0,(b-2)*mass),lo=h,hi=h;string tree="null";
 // A *real* repeat and stop on each answer. Upper may instead name the target at its first repeated query.
 if(b>=2&&idealRep>lo){for(auto &q:rep)if(M>>q.n&1){array<int,32>lab{};array<U,32>g{};int ar=0;for(U u=z;u;u&=u-1){int i=bit(u),y=obs(q,X[i]),j=0;for(;j<ar;j++)if(lab[j]==y)break;if(j==ar)lab[ar++]=y;g[j]|=1u<<i;}if(ar<=1)continue;int v=0;for(int j=0;j<ar;j++)v+=hold(g[j],b-2);if(v>lo){lo=v;tree=node(q,{});if(lo==idealRep)break;}}}
 hi=max(hi,idealRep);for(int w=1;w<=9&&lo<c;w++){if(M>>w&1)continue;
  if(w>5)hi=max(hi,(b-1)*mass);
  for(auto&a:bank[w]){neval++;int cap=0,ar=0;for(U y:a.groups)if(U g=y&z){ar++;cap+=one(g,b-1);}if(ar<=1||cap<=lo)continue;
   int low=0,up=0;vector<pair<U,string>> children;for(U y:a.groups)if(U g=y&z){auto r=dp(g,b-1,M|1<<w);low+=r.lo;up+=r.hi;if(r.tree!="null")children.push_back({g,r.tree});}
   hi=max(hi,up);if(low>lo){lo=low;tree=node(a.q,children);if(lo==c)break;}
  }
 }hi=max(hi,lo);return memo[key]={lo,hi,tree};}
};
int main(int ac,char**av){ifstream in(av[1]);ofstream out(av[2]);string addr,head,s;int b,M,v,n;int num=0,gain=0,gap=0,exact=0;while(in>>addr>>head>>b>>M>>v>>n){if(n>=32)abort();rng.seed(56036);Solver A;A.n=n;A.b0=b;A.M0=M;A.inc=v;for(int i=0;i<n;i++){in>>s;A.X.emplace_back(s);}A.init();auto R=A.dp(A.full,b,M);int lo=max(v,R.lo);if(lo>R.hi){cerr<<"upper contradicted "<<addr<<"\n";abort();}gain+=lo-v;gap+=R.hi-lo;exact+=lo==R.hi;out<<addr<<"\t"<<head<<"\t"<<n<<"\t"<<b<<"\t"<<M<<"\t"<<v<<"\t"<<R.lo<<"\t"<<R.hi<<"\t"<<A.visited<<"\t"<<A.neval<<"\t"<<R.tree<<"\n";num++;if(num%20==0)cerr<<num<<": "<<gain<<" "<<gap<<" "<<exact<<"\n";}
 cerr<<"TOTAL "<<num<<" gain "<<gain<<" gap "<<gap<<" exact "<<exact<<"\n";}
