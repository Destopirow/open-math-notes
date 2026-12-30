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
 // 0 = resolved, 1 = one pair, 2 = one triple, 3 = two pairs. 9 = rank loss exceeds 2.
 struct X{int c=9;string t;bool fake=false;};map<pair<M,int>,X> mem2,mem3;
 X bin(M g){int n=cnt(g);return n==1?X{0,"null"}:n==2?X{1,"[\"cluster\"]"}:n==3?X{2,"[\"cluster\"]"}:X{};}
 int add(int a,int b){if(!a)return b;if(!b)return a;return a==1&&b==1?3:9;}
 void keep(X&z,int c,string t,bool fake=false){if(c<9&&(c<z.c||c==z.c&&z.fake&&!fake))z={c,move(t),fake};}
 void eval(int a,M g,X&z,int next,int f){int c=0;bool fake=false;vector<pair<M,X>>rr;
 for(M p:bank[a].p){M l=p&g;if(!l)continue;X r=next==1?bin(l):next==2?twoD(l,f):threeD(l,f);c=add(c,r.c);if(c>z.c||c>=9)return;fake|=r.fake;if(r.t!="null")rr.push_back({l,move(r)});}
 if(c==z.c&&(!z.fake||fake))return;string ch;for(auto&[v,r]:rr){if(!ch.empty())ch+=",";ch+=edge(v,r.t);}keep(z,c,node(a,ch),fake);}
 X twoD(M g,int f){auto key=make_pair(g,f);if(mem2.count(key))return mem2[key];X z=bin(g);int n=cnt(g);
 for(int w:freshW)if(bit(w)&f&&H[w]+2>=n)for(int a:fresh[w]){if(z.c==0)return mem2[key]=z;if(bank[a].p.size()+2<n)break;eval(a,g,z,1,0);}return mem2[key]=z;}
 X threeD(M g,int f){auto key=make_pair(g,f);if(mem3.count(key))return mem3[key];X z=bin(g);int n=cnt(g);
 for(int w:freshW)if(bit(w)&f){int rem=f^bit(w),cap=1;for(int t:freshW)if(rem&bit(t))cap=max(cap,H[t]);for(int a:fresh[w]){if(z.c==0)return mem3[key]=z;if(bank[a].p.size()*cap+2<n)break;int df=0;for(M p:bank[a].p)df+=max(0,cnt(p&g)-cap);if(df<=2)eval(a,g,z,2,rem);}}
 for(int a:paid){if(z.c==0)break;if(bank[a].p.size()+2<n)break;eval(a,g,z,1,0);}
 if(opt&&!doneLocal.count(g)&&n<=14)keep(z,n<=12?0:n==13?1:2,"[\"relax\","+to_string(g)+"]",true);return mem3[key]=z;}
 X fourD(bool fr){X z;int cap=fr?20:4;V ls=paid;if(fr){ls.clear();for(int w:freshW)ls.insert(ls.end(),fresh[w].begin(),fresh[w].end());}
 for(int a:ls){if(bank[a].p.size()*cap+2<n)continue;int df=0;for(M p:bank[a].p)df+=max(0,cnt(p)-cap);if(df>2)continue;X v;eval(a,full,v,fr?3:2,fr?stock^bit(bank[a].q.size()):stock);if(v.c<9&&n>=37)cout<<"action "<<label<<" "<<opt<<" "<<fr<<" "<<bank[a].k<<" "<<bank[a].q<<" "<<v.c<<" "<<v.fake<<" "<<v.t<<endl;if(v.c<z.c||v.c==z.c&&z.fake&&!v.fake)z=v;if(n<37&&z.c==0&&!z.fake)break;}return z;}
};
int main(int argc,char**argv){assert(argc==3);opening="02080";init();bank();stock=23^bit(5);for(int i=1;i<=9;i++)if(stock&bit(i))freshW.push_back(i);int l=atoi(argv[1]);V ids;for(int i:all)if(reply(130,opening,i)==l)ids.push_back(i);Ctx c;c.setup(ids,l);c.opt=atoi(argv[2]);int k;string q;while(cin>>k>>q){assert(stock&bit(q.size()));map<int,M>parts;for(int j=0;j<c.n;j++)parts[reply(k,q,ids[j])]|=1ull<<j;vector<M>ps;for(auto[u,v]:parts)ps.push_back(v);sort(ps.begin(),ps.end());int a=c.bank.size();c.bank.push_back({k,q,move(ps)});Ctx::X v;c.eval(a,c.full,v,3,stock^bit(q.size()));cout<<"forced "<<l<<" "<<k<<" "<<q<<" "<<v.c<<" "<<v.fake<<" "<<(v.t.empty()?"null":v.t)<<endl;c.bank.pop_back();}}
