// The actual 41-name hard reply of G04020. One specified pair must remain tied on every query until the pair is recognized.
#include "bank.hpp"
using U=uint64_t;int pc(U x){return __builtin_popcountll(x);}struct Q1{int k;string q;V lab;int h;};vector<Q1>fq[10],hp;V ids;U whole,ghost;int hid[129];long long tested=0,exactCount=0,reds=0,lcsTests=0;map<tuple<U,U,int>,string>lasts,b3s;map<pair<U,U>,pair<int,string>>paidM;
string node(int k,const string&q,string e=""){return "["+to_string(k)+",\""+q+"\",["+e+"]]";}
string edge(U m,string s){if(s.empty())abort();if(s=="null")return "";return "[\""+T[ids[__builtin_ctzll(m)]]+"\","+s+"]";}
vector<U>parts(const Q1&o,U g){U a[32]{};while(g){int i=__builtin_ctzll(g);a[o.lab[i]]|=1ull<<i;g&=g-1;}vector<U>x;for(int j=0;j<o.h;j++)if(a[j])x.push_back(a[j]);return x;}
bool equalpair(const Q1&o,U gh){return !gh||o.lab[__builtin_ctzll(gh)]==o.lab[__builtin_ctzll(gh&(gh-1))];}
bool cover(const Q1&o,U g,U gh){if(!equalpair(o,gh))return false;if(gh)g^=gh&-gh;unsigned mask=0;while(g){int b=1u<<o.lab[__builtin_ctzll(g)];if(mask&b)return false;mask|=b;g&=g-1;}return true;}
void add1(vector<Q1>&to,set<V>&seen,int k,const string&q){V l;map<int,int>d;for(int i:ids){int a=reply(k,q,i);l.push_back(d.try_emplace(a,d.size()).first->second);}if(d.size()>1&&seen.insert(l).second)to.push_back({k,q,l,(int)d.size()});}
string lastF(U g,U gh,int f){if(pc(g)==1)return "null";if(g==gh)return "[\"pass\"]";auto key=make_tuple(g,gh,f);if(lasts.count(key))return lasts[key];for(int w:{1,2,3})if(bit(w)&f)for(auto&o:fq[w]){if(o.h<pc(g)-bool(gh))break;if(cover(o,g,gh))return lasts[key]=node(o.k,o.q,gh?edge(gh,"[\"pass\"]"):"");}return lasts[key]="";}
struct Loc{
 V a;int n,r,pa=-1,pb=-1;string q=string(9,'0');unsigned gh=0;
 void init(U g,U keep){for(U m=g;m;m&=m-1){int i=__builtin_ctzll(m);if((keep>>i)&1){if(pa<0)pa=a.size();else pb=a.size();}a.push_back(ids[i]);}n=a.size();r=n-(pa>=0);if(pa>=0)gh=1u<<pa|1u<<pb;}
 bool valid(const int*l){if(pa>=0&&l[pa]!=l[pb])return false;int z[128]{};for(int i=0;i<n;i++)if(i!=pb&&z[l[i]]++)return false;return true;}
 bool good(unsigned x){return !(x&(x-1))||x==gh;}
 pair<int,string> find(){
 if(r>12)return {-1,""};exactCount++;assert(n<=13);vector<pair<char,U>>opts[9];for(int j=0;j<9;j++){map<U,char>d;for(char c='0';c<='9';c++){U mask=0;for(int i=0;i<n;i++)if(P[a[i]][c-48]==j)mask|=1ull<<(4*i);d.emplace(mask,c);}assert(d.count(0));for(auto[m,c]:d)opts[j].push_back({c,m});}
 for(int cut=1;cut<9;cut++){auto rec=[&](auto&&go,int j,U l,U v)->bool{if(j==9){int ar[14];for(int i=0;i<n;i++)ar[i]=10*(l>>(4*i)&15)+(v>>(4*i)&15);return valid(ar);}for(auto [c,m]:opts[j]){q[j]=c;if(go(go,j+1,l+(j<cut?m:0),v+(j>=cut?m:0)))return true;}return false;};if(rec(rec,0,0,0))return {128+cut,q};}
 // Every one of these 41 names is length nine, with exactly the same nine digits; yellow is constant.
 struct Half{U raw;string q;unsigned z,one,two,near,front,back;};
 for(int d=0;d<10;d++){vector<Half> h[2];for(int side:{0,1}){unordered_set<U> seen;for(int j=0;j<10000;j++){string s=to_string(j);s=string(4-s.size(),'0')+s;s=side?char('0'+d)+s:s+char('0'+d);U raw=0;for(int i=0;i<n;i++){int e=0;for(int k=0;k<4;k++)e|=adj[a[i]][(s[k]-48)*10+s[k+1]-48]<<k;raw|=U(e)<<(4*i);}if(!seen.insert(raw).second)continue;Half z{raw,s,0,0,0,0,0,0};for(int i=0;i<n;i++){int mask=raw>>(4*i)&15,ct=pc(mask);unsigned bit=1u<<i;if(!ct)z.z|=bit;else if(ct==1){z.one|=bit;if(mask&1)z.front|=bit;if(mask&8)z.back|=bit;}else if(ct==2){z.two|=bit;if(mask&(mask>>1))z.near|=bit;}}h[side].push_back(z);}}
 for(auto&l:h[0])for(auto&r:h[1]){reds++;if(!good(l.z&r.z)||!good((l.one&r.z)|(l.z&r.one)))continue;unsigned both=(l.two&r.z)|(l.z&r.two)|(l.one&r.one),near=(l.near&r.z)|(l.z&r.near)|(l.back&r.front);if(!good(near)||!good(both&~near))continue;int ar[14];for(int i=0;i<n;i++)ar[i]=runs[((l.raw>>(4*i))&15)|(((r.raw>>(4*i))&15)<<4)];if(valid(ar))return {139,l.q+r.q.substr(1)};}}
 if(r<=9){
  // Zero LCS implies every letter is 9, constant on the whole hard cell. Hence a nonconstant injection of r items must reach LCS >=r.
  if(r>=6){set<string>subs;for(int idx:a)for(int m=0;m<512;m++)if(pc(m)==r){string t;for(int j=0;j<9;j++)if(m>>j&1)t+=T[idx][j];subs.insert(t);}for(auto&s:subs)for(int m=0;m<512;m++)if(pc(m)==r){auto rec=[&](auto&&go,int j,int k)->bool{if(j==9){int l[14];for(int i=0;i<n;i++)l[i]=reply(138,q,a[i]);lcsTests++;return valid(l);}if(m>>j&1){q[j]=s[k];return go(go,j+1,k+1);}for(char d='0';d<='9';d++){q[j]=d;if(go(go,j+1,k))return true;}return false;};if(rec(rec,0,0))return {138,q};}}
  else{ // These tiny cases are NOT claimed negative: preserve an optimistic placeholder.
   return {-2,"possible"};}
 }
 return {-1,""};}
};
pair<int,string> pay(U g,U gh,bool optimistic){auto key=make_pair(g,gh);auto it=paidM.find(key);if(it!=paidM.end())return it->second;
 int need=pc(g)-bool(gh);for(auto&o:hp){if(o.h<need)break;if(cover(o,g,gh))return paidM[key]={o.k,o.q};}if(need>12)return paidM[key]={-1,""};if(optimistic)return {-2,"pending"};Loc s;s.init(g,gh);return paidM[key]=s.find();}
string three(U g,U gh,int f,bool optimistic){if(pc(g)==1)return "null";if(g==gh)return "[\"pass\"]";if(pc(g)>24+bool(gh))return "";auto key=make_tuple(g,gh,f);if(!optimistic&&b3s.count(key))return b3s[key];
 for(int w:{1,2,3})if(bit(w)&f){int rem=f^bit(w),h=H[__builtin_ctz(rem)+1];for(auto&o:fq[w]){if(o.h*h+bool(gh)<pc(g))break;if(!equalpair(o,gh))continue;string ch;bool ok=true;for(auto p:parts(o,g)){string t=lastF(p,gh&p,rem);if(t.empty()){ok=false;break;}string e=edge(p,t);if(e.size())ch+=(ch.empty()?"":",")+e;}if(ok){string t=node(o.k,o.q,ch);if(!optimistic)b3s[key]=t;return t;}}}
 auto [k,q]=pay(g,gh,optimistic);string t=k==-2?"?":k<0?"":node(k,q,gh?edge(gh,"[\"pass\"]"):"");if(!optimistic)b3s[key]=t;return t;}
int main(){init();bank();int lab0=-1;map<int,V>gs;for(int i:all)gs[reply(129,"04020",i)].push_back(i);for(auto &[lab,g]:gs)if(g.size()==41)ids=g;assert(ids.size()==41);whole=(1ull<<41)-1;for(int i:ids)assert(T[i].size()==9);
 for(int w:{1,2,3}){set<V>s;for(int a:cheap[w])add1(fq[w],s,D[a].k,D[a].q);stable_sort(fq[w].begin(),fq[w].end(),[](auto&a,auto&b){return a.h>b.h;});}set<V>s;ifstream fs("work/high.tsv");int k,h;string q;while(fs>>k>>q>>h)add1(hp,s,k,q);stable_sort(hp.begin(),hp.end(),[](auto&a,auto&b){return a.h>b.h;});
 set<string>names;ifstream d0("inputs/r78/deletion-d.tsv");string l;while(getline(d0,l)){istringstream is(l);int j,sc,ok;string t;is>>j>>t>>sc>>ok;if(j==65&&ok)names.insert(t);}assert(names.size()==9);ofstream out("work/graph.tsv");
 int pos=0,neg=0,unk=0;for(int i=0;i<41;i++)if(names.count(T[ids[i]]))for(int j=i+1;j<41;j++)if(names.count(T[ids[j]])){U gh=(1ull<<i)|(1ull<<j);string found;int pending=0;
 for(int w:{1,2,3})for(auto&o:fq[w]){if(!found.empty())break;if(!equalpair(o,gh))continue;auto ps=parts(o,whole);sort(ps.begin(),ps.end(),[](U a,U b){return pc(a)>pc(b);});bool ok=true;for(auto p:ps)if(three(p,p&gh,7^bit(w),true).empty()){ok=false;break;}if(!ok)continue;
 string ch;bool uncertainty=false;for(auto p:ps){auto t=three(p,p&gh,7^bit(w),false);if(t=="?")uncertainty=true;if(t.empty()){ok=false;break;}auto e=edge(p,t);if(!e.empty())ch+=(ch.empty()?"":",")+e;}if(ok){if(uncertainty)pending++;else found=node(o.k,o.q,ch);}}
 int yes=!found.empty()?1:pending?-1:0;pos+=yes==1;neg+=yes==0;unk+=yes<0;out<<T[ids[i]]<<" "<<T[ids[j]]<<" "<<yes<<" "<<(found.empty()?"-":found)<<"\n";cerr<<T[ids[i]]<<" "<<T[ids[j]]<<" "<<yes<<" exact calls "<<exactCount<<" RED joins "<<reds<<"\n";}
 cout<<"all 36 pairs yes "<<pos<<" no "<<neg<<" unknown "<<unk<<" exact small paid "<<exactCount<<" complete RED joins "<<reds<<" literal LCS tests "<<lcsTests<<endl;}
