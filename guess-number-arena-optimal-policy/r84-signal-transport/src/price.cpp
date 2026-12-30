#include "bank.hpp"
using M=uint64_t;int cnt(M a){return __builtin_popcountll(a);}int first(M a){return __builtin_ctzll(a);}struct Q{int k;string q;vector<M> p;};struct R{int v=-100000000;string t;bool fake=false;};using O=array<R,3>;
int stock; string opening; vector<int> freshW;
struct Ctx{
 V ids;int n;M full;vector<Q> bank;V fresh[10],paid;vector<int>x;bool opt;int which;set<M>doneLocal;
 int weight(M m){int s=0;while(m){int j=first(m);s+=x[j];m&=m-1;}return s;}
 string name(M m){return T[ids[first(m)]];}string sg(M one){return "[\"guess\",\""+name(one)+"\"]";}
 void put(R&r,int s,string t,bool fake=false){if(s>r.v||(s==r.v&&r.fake&&!fake))r={s,move(t),fake};}
 string node(int a,const string&ch){return "["+to_string(bank[a].k)+",\""+bank[a].q+"\",["+ch+"]]";}
 string edge(M g,string t){return t.empty()||t=="null"?"":"[\""+name(g)+"\","+t+"]";}
 O stop(M g,int b){O z;if(cnt(g)==1){for(auto&r:z)r={b*weight(g),"null"};}else if(cnt(g)==2){z[1]={0,"[\"pass\"]"};for(M i=g;i;i&=i-1){M j=i&-i;put(z[2],b*weight(j)-weight(g^j),sg(j));}}return z;}
 void addq(int k,const string&q,V&list,set<vector<M>>&seen){map<int,M>o;for(int j=0;j<n;j++)o[reply(k,q,ids[j])]|=1ull<<j;vector<M>ps;for(auto [l,m]:o)ps.push_back(m);sort(ps.begin(),ps.end());if(ps.size()<2)return;if(&list==&paid){int de=0;for(M v:ps)de+=max(0,cnt(v)-7);if(de>1){/* Still needed as a paid LAST query on a smaller three-coin cell: do not drop. */}}if(!seen.insert(ps).second)return;list.push_back(bank.size());bank.push_back({k,q,move(ps)});}
 int label=0;
 void setup(V ii,int l){label=l;ids=ii;n=ids.size();assert(n<64);full=(1ull<<n)-1;
 for(int w:freshW){set<vector<M>>seen;for(int a:cheap[w])addq(D[a].k,D[a].q,fresh[w],seen);stable_sort(fresh[w].begin(),fresh[w].end(),[&](int a,int b){return bank[a].p.size()>bank[b].p.size();});}
 set<vector<M>>seen;ifstream f("work/high.tsv");int k,h;string q;assert(f);while(f>>k>>q>>h)addq(k,q,paid,seen);
 ifstream more("work/more.tsv");while(more>>k>>q)if(!(stock&bit(q.size())))addq(k,q,paid,seen);
 ifstream lo("work/low-"+opening+"-"+to_string(label)+".tsv");while(lo>>k>>q){assert(!(stock&bit(q.size())));addq(k,q,paid,seen);}
 ifstream fi("work/refined-"+opening+"-"+to_string(label)+".tsv");string line;while(getline(fi,line)){istringstream z(line);M g;long long red,lcs;int complete,ct;z>>g>>complete>>red>>lcs>>ct;if(complete)doneLocal.insert(g);while(ct--){z>>k>>q;assert(!(stock&bit(q.size())));addq(k,q,paid,seen);}}
 stable_sort(paid.begin(),paid.end(),[&](int a,int b){return bank[a].p.size()>bank[b].p.size();});}
 map<pair<M,int>,O> m2,m3;
 O two(M g,int f){auto key=make_pair(g,f);if(auto it=m2.find(key);it!=m2.end())return it->second;const int n=cnt(g),W=weight(g);O z=stop(g,2);if(n==1)return z;
 set<M>pairs;for(int w:freshW)if(bit(w)&f)for(int a:fresh[w]){auto&ps=bank[a].p;if(ps.size()<n-1)break;M pair=0;bool ok=true;for(M b:ps){M l=b&g;if(l&(l-1)){if(pair||cnt(l)!=2){ok=false;break;}pair=l;}}if(!ok)continue;if(!pair){for(auto&r:z)put(r,W,node(a,""));return m2[key]=z;}
 if(!pairs.insert(pair).second)continue;put(z[1],W-weight(pair),node(a,edge(pair,"[\"pass\"]")));for(M i=pair;i;i&=i-1){M j=i&-i;put(z[2],W-2*weight(j),node(a,edge(pair,sg(pair^j))));}}
 return m2[key]=z;}
 void combine(int a,const vector<pair<M,O>>&rows,O&z){int base=0,holes=0;for(auto &[g,r]:rows){if(r[0].v<0)holes++;else base+=r[0].v;}if(holes>1)return;
 auto upd=[&](int md,int j,int sc){if(sc<z[md].v)return;string ch;bool fake=false;for(int i=0;i<rows.size();i++){auto&[g,r]=rows[i];auto t=r[i==j?md:0];fake|=t.fake;string e=edge(g,t.t);if(!e.empty())ch+=(ch.empty()?"":",")+e;}put(z[md],sc,node(a,ch),fake);};
 if(!holes)for(int md=0;md<=which;md++)upd(md,-1,base);
 for(int j=0;j<rows.size();j++){auto &r=rows[j].second;if(holes&&r[0].v>=0)continue;for(int md=1;md<=which;md++)if(r[md].v>=0)upd(md,j,base-max(0,r[0].v)+r[md].v);}}
 O three(M g,int f){auto key=make_pair(g,f);if(auto it=m3.find(key);it!=m3.end())return it->second;int n=cnt(g),W=weight(g);O z=stop(g,3);if(n<=1)return z;
 // An injection immediately pays 2 on every name, dominating every non-stop alternative.
 for(int w:freshW)if(bit(w)&f)for(int a:fresh[w]){if(bank[a].p.size()<n)break;bool good=true;for(M p:bank[a].p){auto t=p&g;if(t&(t-1)){good=false;break;}}if(good){for(auto&r:z)put(r,2*W,node(a,""));return m3[key]=z;}}
 for(int w:freshW)if(bit(w)&f){int rem=f^bit(w),cap=0;for(int t:freshW)if(rem&bit(t))cap=max(cap,H[t]);for(int a:fresh[w]){auto&ps=bank[a].p;if(ps.size()*cap+1<n)break;vector<pair<M,O>>rows;int ov=0;for(M p:ps){M v=p&g;if(!v)continue;if((ov+=max(0,cnt(v)-cap))>1)break;rows.push_back({v,{}});}if(ov>1)continue;int holes=0;for(auto&[v,r]:rows){r=two(v,rem);if(r[0].v<0&&++holes>1)break;}if(holes<=1)combine(a,rows,z);}}
 if(z[0].v>=W)return m3[key]=z; // all paid profiles <= all ones in support
 for(int a:paid){auto&ps=bank[a].p;if(ps.size()<n-1)break;M pair=0;bool ok=true;for(auto p:ps){M t=p&g;if(t&(t-1)){if(pair||cnt(t)!=2){ok=false;break;}pair=t;}}if(!ok)continue;if(!pair){for(auto&r:z)put(r,W,node(a,""));return m3[key]=z;}put(z[1],W-weight(pair),node(a,edge(pair,"[\"pass\"]")));for(M i=pair;i;i&=i-1){M j=i&-i;put(z[2],W-2*weight(j),node(a,edge(pair,sg(pair^j))));}}
 if(opt&&!doneLocal.count(g)){if(n<=12){for(auto&r:z)put(r,W,"[\"relax\","+to_string(g)+","+to_string(f)+"]",true);}else if(n==13){for(int md:{1,2})put(z[md],W,"[\"relax\","+to_string(g)+","+to_string(f)+"]",true);}}
 return m3[key]=z;}
 O four(bool cheapMode){O z;int n=cnt(full),W=weight(full);vector<int>qs;if(cheapMode)for(int w:freshW)qs.insert(qs.end(),fresh[w].begin(),fresh[w].end());else qs=paid;
 for(int a:qs){auto&ps=bank[a].p;int w=bank[a].q.size(),f=cheapMode?stock^bit(w):stock;int product=1;for(int t:freshW)if(f&bit(t))product*=H[t];int cap=cheapMode?max(20,product):7;if(ps.size()*cap+1<n)continue;
 int ov=0;for(auto p:ps)ov+=max(0,cnt(p)-cap);if(ov>1)continue;vector<pair<M,O>>rows;int holes=0;for(auto p:ps){auto r=cheapMode?three(p,f):two(p,f);if(r[0].v<0&&++holes>1)break;rows.push_back({p,move(r)});}if(holes<=1)combine(a,rows,z);}
 return z;}
};
int main(int argc,char**argv){assert(argc>=2);opening=argv[1];init();bank();stock=23^bit(opening.size());for(int i=1;i<=9;i++)if(stock&bit(i))freshW.push_back(i);map<int,V>cells;for(int i:all)cells[reply(138,opening,i)].push_back(i);map<int,Ctx>ctx;for(auto&[r,ids]:cells){if(argc>=3&&r!=atoi(argv[2]))continue;ctx[r].setup(ids,r);cerr<<"cell "<<r<<" n "<<ids.size()<<" physical partitions "<<ctx[r].bank.size()<<endl;}
 // Each input line contains query id, mode, optimism flag and 129 nonnegative integer tilted weights.
 int which,md,opt;while(cin>>which>>md>>opt){V u(129);for(auto&v:u){cin>>v;assert(v>0);}for(auto&[r,c]:ctx){c.which=md;c.opt=opt;c.m2.clear();c.m3.clear();c.x.clear();for(int i:c.ids)c.x.push_back(u[i]);for(int cheapMode:{0,1}){auto z=c.four(cheapMode);for(int m:{0,md})cout<<which<<" "<<r<<" "<<cheapMode<<" "<<m<<" "<<z[m].v<<" "<<z[m].fake<<" "<<(z[m].t.empty()?"-":z[m].t)<<"\n";}}cout.flush();}return 0;}
