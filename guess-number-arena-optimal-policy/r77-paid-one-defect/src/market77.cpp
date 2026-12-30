#include <bits/stdc++.h>
using namespace std;using Word=uint64_t;
#ifdef WIDE
using U=unsigned __int128;const int minN=64,maxN=127;
#else
using U=Word;const int minN=0,maxN=63;
#endif
using V=vector<int>;
int pc(U x){return __builtin_popcountll((Word)x)
#ifdef WIDE
+__builtin_popcountll((Word)(x>>64))
#endif
;}int low(U x){
#ifdef WIDE
if(!(Word)x)return 64+__builtin_ctzll((Word)(x>>64));
#endif
return __builtin_ctzll((Word)x);}int wb(int w){return 1<<(w-1);}
struct Op{int k;string q;vector<U>p;};struct Sol{int sc=-1000000;int id=-1;};struct Ct{int id,n,b,F;vector<string>T;U heavy=0,full=0;vector<array<int,10>>pos;vector<Op>D;vector<int>by[10];set<vector<U>>seen[10];map<U,array<int,10>>inj;vector<vector<Word>>ok;int M=0;map<tuple<U,int,int>,Sol> memo;map<pair<int,U>,vector<U>>unused;
 int wt(U x){return pc(x)+pc(x&heavy);}
 int lab(int k,const string&q,const array<int,10>&p){if(k<=136){int a=0,b=0;for(int j=0;j<q.size();j++)if(p[q[j]-48]==j)(j<k-128?a:b)++;return 10*a+b;}if(k==137){int v=0;for(char c:q)v+=p[c-48]>=0;return v;}if(k==138){unsigned s=0;for(char c:q){int j=p[c-48];unsigned u=s|(j>=0?1u<<j:0u);s=u&~(u-(2*s+1));}return pc(s);}
 int z=0,r=0,prev=-30;for(char c:q){int x=p[c-48];if(x>=0&&x==prev+1)r++;else{if(r)z+=1<<(3*(r-1));r=0;}prev=x;}return z+(r?1<<(3*(r-1)):0);}
 void add(int k,const string&q){int l[64],h=0;U a[64]{};for(int i=0;i<n;i++){int z=lab(k,q,pos[i]),j=0;while(j<h&&l[j]!=z)j++;if(j==h)l[h++]=z;a[j]|=U(1)<<i;}if(h<2)return;sort(a,a+h);vector<U> pp(a,a+h);int w=q.size();if(!seen[w].insert(pp).second)return;by[w].push_back(D.size());D.push_back({k,q,pp});}
 void init(){full=(U(1)<<n)-1;for(int i=0;i<n;i++){auto&t=T[i];assert(t.size()>=7);heavy|=U(t.size()==7)<<i;array<int,10>p;p.fill(-20);for(int j=0;j<t.size();j++)p[t[j]-48]=j;pos.push_back(p);}
 ifstream is("work/inherited");int k;string q;vector<pair<int,string>>pool;while(is>>k>>q)pool.emplace_back(k,q);
 // Actual ancestor policies first; an aligned gap (digit 9) or a duplicate neighbor changes a physical width while preserving many outputs.
 for(auto [k,q]:pool)add(k,q);
 for(auto [k,q]:pool){int l=q.size();if(l<9){if(k==138||k==139){add(k,q+q.back());add(k,q.front()+q);}if(k<=136&&k>128){add(k,q+"9");if(k-128<l)add(k,"9"+q.substr(1)+"9");}}
 if(l>=3){if(k>=137)add(k,q.substr(1)),add(k,q.substr(0,l-1));else if(k-128<l-1)add(k,q.substr(0,l-1));}}
 for(int w=1;w<=3;w++){int end=pow(10,w);for(int j=0;j<end;j++){q=to_string(j);q=string(w-q.size(),'0')+q;for(int c=w==1?0:1;c<w;c++)add(128+c,q);for(int k:{137,138,139})add(k,q);}}
 // Literal cyclic paths through an observed name, prefixes and insertions of one adjacent edge. They can reveal distant groups with high return.
 for(auto&t:T)for(int a=0;a<t.size();a++)for(int d:{-1,1}){string q;for(int w=1;w<=9;w++){q+=t[(a+18*t.size()+d*(w-1))%t.size()];if(w<4)continue;add(138,q);add(139,q);for(int c=1;c<w;c++)add(128+c,q);}}
 // Additional fresh-width five reads, fixed deterministic sample. No optimality inference.
 uint64_t seed=220771;auto draw=[&](){seed=seed*6364136223846793005ull+1442695040888963407ull;return seed>>32;};for(int j=0;j<15000;j++){int w=(j%4?5:4);string q(w,'0');for(char&c:q)c=48+draw()%9;int cut=1+draw()%(w-1);add(128+cut,q);add(139,q);add(138,q);}
 // Index sorted by width, then arity. collided[i,j] obtains physical word bitsets that distinguish this actual pair.
 vector<Op>E;for(int w=1;w<=9;w++){auto&v=by[w];stable_sort(v.begin(),v.end(),[&](int a,int b){return D[a].p.size()>D[b].p.size();});vector<int>v2;for(int a:v){v2.push_back(E.size());E.push_back(move(D[a]));}v.swap(v2);}D.swap(E);M=(D.size()+63)/64;ok.assign(n*n,vector<Word>(M,~0ull));for(int j=0;j<D.size();j++)for(U p:D[j].p)for(U x=p;x;x&=x-1){int i=low(x);for(U y=x&(x-1);y;y&=y-1)ok[i*n+low(y)][j/64]&=~(1ull<<(j%64));}}
 array<int,10>&get(U z){auto [it,new0]=inj.try_emplace(z);if(!new0)return it->second;auto&r=it->second;r.fill(-1);int n0=pc(z);V pairs;for(U x=z;x;x&=x-1)for(U y=x&(x-1);y;y&=y-1)pairs.push_back(low(x)*n+low(y));for(int w=1;w<=9;w++){auto&v=by[w];if(v.empty())continue;auto it=partition_point(v.begin(),v.end(),[&](int a){return D[a].p.size()>=n0;});if(it==v.begin())continue;int s=*v.begin(),e=*(it-1);for(int j=s/64;j<=e/64;j++){Word m=~0ull;if(j==s/64)m&=~0ull<<(s%64);if(j==e/64&&e%64!=63)m&=(1ull<<(e%64+1))-1;for(int t:pairs)if(!(m&=ok[t][j]))break;if(m){r[w]=j*64+low(m);break;}}}return r;}
 int one(U z,int f){auto&v=get(z);for(int w=1;w<=9;w++)if((f&wb(w))&&v[w]>=0)return v[w];return -1;}
 Sol solve2(U z,int b,int f){int W=wt(z);if(!(z&(z-1)))return {b*W,-1};if(b<2)return {};int j=one(z,f);if(j>=0)return {(b-1)*W,j};if(b<3)return {};auto key=make_tuple(z,b,f);auto [it,newv]=memo.try_emplace(key);if(!newv)return it->second;Sol&best=it->second;j=one(z,511^f);if(j>=0)best={(b-2)*W,j};
 for(int w=1;w<=9;w++){int rem=b-2+bool(f&wb(w)),ff=f&~wb(w);if(rem<2)continue;for(int a:by[w]){int up=(rem-1)*W;U gg[64];int h=0;for(U p:D[a].p){U x=p&z;if(!(x&(x-1)))up+=wt(x);else gg[h++]=x;}if(up<=best.sc)continue;int sc=up;for(int j=0;j<h;j++){U g=gg[j];if(one(g,ff)>=0)continue;if(rem>=3&&one(g,511^ff)>=0){sc-=wt(g);if(sc<=best.sc)break;}else{sc=-1000000;break;}}if(sc>best.sc)best={sc,a};}}
 return best;}
 string node(int a,string c=""){return "["+to_string(D[a].k)+",\""+D[a].q+"\",["+c+"]]";}
 void addch(string&s,U g,string t){if(t=="null")return;if(s.size())s+=",";s+="[\""+T[low(g)]+"\","+t+"]";}
 string tree2(U z,int b,int f,Sol s){if(s.id<0)return "null";auto&o=D[s.id];int w=o.q.size(),rem=b-2+bool(f&wb(w)),ff=f&~wb(w);string ch;for(U p:o.p){U g=p&z;if(!(g&(g-1)))continue;int j=one(g,ff);if(j<0&&rem>=3)j=one(g,511^ff);assert(j>=0);addch(ch,g,node(j));}return node(s.id,ch);}
 void work(int old,int cap){int best=old;string ans;using Rank=tuple<int,int,int>;vector<Rank>r[2];int W=wt(full);for(int a=0;a<D.size();a++){auto&o=D[a];int w=o.q.size(),f=F&~wb(w),rem=b-2+bool(F&wb(w));if(rem<2)continue;int up=(rem-1)*W,est=0,sq=0;for(U g:o.p){int s=pc(g);sq+=s*s;if(s==1){up+=wt(g);continue;}if(one(g,f)>=0)continue;est+=wt(g);if(rem<3||one(g,511^f)<0)est+=wt(g)/3;}if(up<=best)continue;r[bool(F&wb(w))].emplace_back(est-up,sq,a);}
 for(auto&v:r){sort(v.begin(),v.end());int todo=min(cap,(int)v.size());for(int j=0;j<todo;j++){auto [_,__,a]=v[j];auto&o=D[a];int w=o.q.size(),f=F&~wb(w),rem=b-2+bool(F&wb(w));vector<U>g=o.p;sort(g.begin(),g.end(),[&](U x,U y){return pc(x)>pc(y);});int up=(rem-1)*W;for(U x:g)if(!(x&(x-1)))up+=wt(x);if(up<=best)continue;string ch;for(U x:g){if(!(x&(x-1)))continue;auto z=solve2(x,rem,f);if(z.sc<0){up=-1000000;break;}up+=z.sc-(rem-1)*wt(x);if(up<=best)break;addch(ch,x,tree2(x,rem,f,z));}if(up>best){best=up;ans=node(a,ch);ofstream("work/p-"+to_string(id)+".json")<<ans<<"\n";cout<<"board "<<id<<" n "<<n<<" old "<<old<<" new "<<best<<" first "<<o.k<<":"<<o.q<<" dict "<<D.size()<<endl;}}}
 cerr<<"done "<<id<<" "<<old<<" -> "<<best<<" inv "<<D.size()<<" cached "<<memo.size()<<endl;}
};
int main(int ac,char**av){int lo=ac>1?atoi(av[1]):0,hi=ac>2?atoi(av[2]):10000,cap=ac>3?atoi(av[3]):65;map<int,int>score;ifstream v("work/scores");string m;int i,z;while(v>>m>>i>>z)score[i]=score.count(i)?min(score[i],z):z;ifstream f("work/boards");int id,b,F,n;while(f>>id>>b>>F>>n){Ct x;x.id=id;x.n=n;x.b=b;x.F=F;x.T.resize(n);for(auto&t:x.T)f>>t;if(id<lo||id>=hi||n>maxN||n<minN)continue;x.init();x.work(score[id],cap);}}
