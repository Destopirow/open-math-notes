#include <bits/stdc++.h>
using namespace std;
struct Name {string s; int m[10]{},d[9], subs[10][9]{}; int len;};
vector<Name> T;
int lc(const Name&t,const vector<int>&q){unsigned S=0;for(int c:q){unsigned x=t.m[c]|S,y=(S<<1)|1;S=x&~(x-y);}return __builtin_popcount(S);}
int rlabel(const Name&t,const vector<int>&q){int z=0;for(int l=2;l<=q.size();l++){int ct=0;for(int i=0;i+l<=q.size();i++){int a=0;for(int j=i;j<i+l;j++)a=a*10+q[j];for(int j=0;j+l<=t.len;j++)if(t.subs[l][j]==a){ct++;break;}}z=z*8+ct;}return z;}
string sig(int k,string q){vector<int>Q;for(char c:q)Q.push_back(c-'0');unordered_map<int,int> mapv;int next=0;string res;for(auto&t:T){int z=0;if(k==137){for(int c:Q)z+=t.m[c]!=0;}else if(k==138)z=lc(t,Q);else if(k==139)z=rlabel(t,Q);else{for(int j=0;j<Q.size();j++)if(t.d[j]==Q[j])z+=j<k-128?10:1;}if(!mapv.count(z))mapv[z]=next++;res+=char(mapv[z]);}return res;}

using V=vector<int>;
using Fam=set<V>;
vector<string> cat[10],paid;
int widths[]={1,2,3,5};
int arity(string s){return *max_element(s.begin(),s.end())+1;}
vector<V> groups(const string&s,const V&g){map<int,V> p;for(int i:g)p[(unsigned char)s[i]].push_back(i);vector<V> out;for(auto&[c,v]:p)out.push_back(v);return out;}
map<pair<V,int>,bool> cache;
bool inject(const V&g,int avail){if(g.size()<=1)return true;auto key=make_pair(g,avail);auto it=cache.find(key);if(it!=cache.end())return it->second;for(int w:widths)if(avail & (1<<w))for(auto&s:cat[w]){if(arity(s)<g.size())break;unsigned seen=0;bool ok=true;for(int i:g){unsigned b=1u<<s[i];if(seen&b){ok=false;break;}seen|=b;}if(ok)return cache[key]=true;}return cache[key]=false;}
bool dominates(const V&a,const V&b){for(int j=0;j<a.size();j++)if(a[j]<b[j])return false;return true;}
void add(Fam&f,V x){for(auto&v:f)if(dominates(v,x))return;for(auto it=f.begin();it!=f.end();)if(dominates(x,*it))it=f.erase(it);else ++it;f.insert(x);}
const int F=(1<<1)|(1<<2)|(1<<3)|(1<<5);
struct M {Fam s,z,n;};
map<pair<V,int>,M> badcache;
M hard2(const V&g,int avail){auto key=make_pair(g,avail);if(badcache.count(key))return badcache[key];M out;int n=g.size();assert(n>=2&&!inject(g,avail));if(n==2){add(out.z,{0,0});add(out.n,{2,-1});add(out.n,{-1,2});}
for(int w:widths)if(avail&(1<<w))for(auto&s:cat[w]){if(arity(s)+1<n)break;auto p=groups(s,g);if(p.size()+1!=n)continue;for(auto&cell:p)if(cell.size()==2){int a=find(g.begin(),g.end(),cell[0])-g.begin(),b=find(g.begin(),g.end(),cell[1])-g.begin();V x(n,1);x[a]=x[b]=0;add(out.z,x);x[a]=-1;x[b]=1;add(out.n,x);x[a]=1;x[b]=-1;add(out.n,x);}}
return badcache[key]=out;}
map<V,M> allcache;
M menus(const V&g){if(allcache.count(g))return allcache[g];M out;int n=g.size();if(n==1){out.s.insert({3});return allcache[g]=out;}if(inject(g,F)){out.s.insert(V(n,2));return allcache[g]=out;}
for(auto&s:paid){if(arity(s)+1<n)break;auto p=groups(s,g);if(p.size()==n)add(out.s,V(n,1));if(p.size()+1==n){for(auto&cell:p)if(cell.size()==2){int a=find(g.begin(),g.end(),cell[0])-g.begin(),b=find(g.begin(),g.end(),cell[1])-g.begin();V x(n,1);x[a]=x[b]=0;add(out.z,x);x[a]=-1;x[b]=1;add(out.n,x);x[a]=1;x[b]=-1;add(out.n,x);}}}
for(int w:widths){int rest=F^(1<<w),cap=0;for(int j:widths)if(rest&(1<<j))cap=max(cap,arity(cat[j][0]));for(auto&s:cat[w]){if(arity(s)*cap+1<n)break;auto p=groups(s,g);if(p.size()*cap+1<n)continue;V x(n,1);V hard;bool skip=false;for(auto&cell:p){if(cell.size()==1){x[find(g.begin(),g.end(),cell[0])-g.begin()]=2;continue;}if(cell.size()>cap+1){skip=true;break;}if(!inject(cell,rest)){if(!hard.empty()){skip=true;break;}hard=cell;}}if(skip)continue;if(hard.empty()){add(out.s,x);continue;}auto b=hard2(hard,rest);for(int mode:{1,2})for(auto&y:mode==1?b.z:b.n){V z=x;for(int i=0;i<hard.size();i++)z[find(g.begin(),g.end(),hard[i])-g.begin()]=y[i];add(mode==1?out.z:out.n,z);}}}
if(!out.s.empty()){out.z.clear();out.n.clear();}else assert(n>=17&&!out.z.empty()&&!out.n.empty());return allcache[g]=out;}
int main(int argc,char**argv){assert(argc==2);ifstream f("inputs/parent4");string s;int a,b;f>>a>>b;while(f>>s>>a){Name t;t.s=s;t.len=s.size();fill(t.d,t.d+9,-1);for(int i=0;i<t.len;i++){t.d[i]=s[i]-'0';t.m[t.d[i]]|=1<<i;}for(int l=2;l<=9;l++)for(int i=0;i+l<=t.len;i++){int x=0;for(int j=i;j<i+l;j++)x=x*10+t.d[j];t.subs[l][i]=x;}T.push_back(t);}assert(T.size()==129);V all(129);iota(all.begin(),all.end(),0);
for(int w:widths){int n=1;for(int j=0;j<w;j++)n*=10;unordered_set<string> set0;V ks;for(int j=w==1?0:1;j<w;j++)ks.push_back(128+j);ks.insert(ks.end(),{137,138,139});for(int i=0;i<n;i++){string q=to_string(i);q=string(w-q.size(),'0')+q;for(int k:ks){auto p=sig(k,q);if(arity(p)>1)set0.insert(p);}}cat[w].assign(set0.begin(),set0.end());sort(cat[w].begin(),cat[w].end(),[](auto&a,auto&b){return arity(a)>arity(b);});cout<<"literal stock "<<w<<" "<<cat[w].size()<<" "<<arity(cat[w][0])<<endl;}
ifstream h(argv[1]);int k,n;string q;set<string> ps;while(h>>k>>q>>n)if(n>=16){auto p=sig(k,q);assert(arity(p)==n);ps.insert(p);}paid.assign(ps.begin(),ps.end());sort(paid.begin(),paid.end(),[](auto&a,auto&b){return arity(a)>arity(b);});cout<<"independent literal high bank "<<paid.size()<<endl;assert(paid.size()==4287);
map<pair<string,V>,M> expected;ifstream m("cert/menus.tsv");int mode;while(m>>q>>mode>>n){V g(n),v(n);for(int&i:g)m>>i;for(int&i:v)m>>i;getline(m,s);auto&x=expected[{q,g}];(mode==0?x.s:mode==1?x.z:x.n).insert(v);}
int rows=0;for(auto&[key,e]:expected){auto [q,g]=key;auto x=menus(g);assert(x.s==e.s&&x.z==e.z&&x.n==e.n);rows+=x.s.size()+x.z.size()+x.n.size();}cout<<"Exact independent paid menus "<<expected.size()<<" cells "<<rows<<" rows"<<endl;assert(rows==713);
map<tuple<int,string,int,int>,Fam> observed;ifstream c("cert/singleton-masks.tsv");while(getline(c,s)){istringstream i(s);int k,mode,first,j;string q;i>>k>>q>>mode>>first;V v;while(i>>j)v.push_back(j);observed[{k,q,mode,first}].insert(v);}
ifstream u("inputs/cheap-upper.tsv");getline(u,s);int z,si,st;int checks=0;
while(u>>k>>q>>st>>z>>si){if(max(z,si)<0)continue;int avail=F^(1<<q.size());for(auto&g:groups(sig(k,q),all)){if(g.size()<=2)continue;Fam fam[2];fam[0].insert(V{});fam[1].insert(V{});for(int w:widths)if(avail&(1<<w)){int p=1;for(int j:widths)if(j!=w&&(avail&(1<<j)))p*=arity(cat[j][0]);int cap=max(20,min(24,p));for(auto&s:cat[w]){auto parts=groups(s,g);V singles;int excess=0;for(auto&v:parts){excess+=max(0,(int)v.size()-cap);if(v.size()==1)singles.push_back(v[0]);}if(excess>1)continue;sort(singles.begin(),singles.end()); // use set containment rather than numeric domination
fam[0].insert(singles);fam[1].insert(singles);if(!excess)for(auto&v:parts)if(v.size()==2)for(int j:v){V x=singles;x.push_back(j);sort(x.begin(),x.end());fam[1].insert(x);}}}for(int mode:{1,2}){auto key=make_tuple(k,q,mode,g[0]);auto it=observed.find(key);assert(it!=observed.end());auto &f=fam[mode-1];for(auto&v:f){bool found=false;for(auto&x:it->second)if(includes(x.begin(),x.end(),v.begin(),v.end())){found=true;break;}assert(found);}for(auto&v:it->second)assert(f.count(v));checks++;observed.erase(it);}}}
assert(observed.empty());cout<<"independent cheap optimistic masks checked "<<checks<<" cells/contract"<<endl;
}
