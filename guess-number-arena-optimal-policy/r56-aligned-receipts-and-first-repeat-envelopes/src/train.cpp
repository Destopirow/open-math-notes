#include <bits/stdc++.h>
using namespace std;using V=vector<int>;using u64=uint64_t;
struct Target{string s;int n,wt,mask;array<int,10>p;Target(string t):s(t),n(t.size()),wt(n==7?2:1),mask(0){p.fill(-1);for(int i=0;i<n;i++){p[t[i]-48]=i;mask|=1<<(t[i]-48);}}};
struct Q{int k,n;string w;int d[9];Q(int k0,string s):k(k0),n(s.size()),w(s){for(int i=0;i<n;i++)d[i]=s[i]-48;}};
int obs(const Q&q,const Target&t){
 if(q.k<137){int a=0,b=0,c=q.k-128;for(int i=0;i<q.n;i++)if(t.p[q.d[i]]==i)(i<c?a:b)++;return a*10+b;}
 if(q.k==137){int a=0;for(int i=0;i<q.n;i++)a+=t.p[q.d[i]]>=0;return a;}
 if(q.k==138){unsigned r=0;for(int i=0;i<q.n;i++){int j=t.p[q.d[i]];unsigned x=r|(j<0?0u:1u<<j);r=x&~(x-((r<<1)|1));}return __builtin_popcount(r);}
 int h=0,prev=-3,run=0;int cnt[9]{};for(int i=0;i<q.n;i++){int p=t.p[q.d[i]];run=(p>=0&&p==prev+1)?run+1:(p>=0);prev=p>=0?p:-3;for(int j=2;j<=run;j++)cnt[j-2]++;}for(int j=q.n-2;j>=0;j--)h=(h<<4)+cnt[j];return h;
}
mt19937 rng(56036);vector<Target>T;int N;vector<Q>A;vector<vector<unsigned char>>L;map<pair<int,string>,int>uniqueA;map<vector<int>,pair<int,int>>inc;map<vector<int>,int>incq;
void add(int k,const string&s){auto key=make_pair(k,s);if(uniqueA.count(key))return;int id=A.size();uniqueA[key]=id;A.emplace_back(k,s);}
void bank(int nrand){
 for(int n=1;n<=3;n++)for(int i=0;i<int(pow(10,n));i++){auto w=to_string(i);w=string(n-w.size(),'0')+w;for(int k=max(0,(n>1)?1:0);k<n;k++) add(128+k,w);for(int k=137;k<=139;k++)add(k,w);}
 for(int n=4;n<=9;n++){for(int j=0;j<nrand;j++){string s;auto pick=[&]()->const string&{return T[rng()%N].s;};
   if(j%7==0){for(int i=0;i<n;i++)s+=char(48+rng()%10);}else if(j%7==1){for(int i=0;i<n;i++){auto&x=pick();s+=i<int(x.size())?x[i]:char(48+rng()%10);}}else if(j%7==2){auto a=pick(),b=pick();int c=1+rng()%(n-1);s=a.substr(0,c)+b.substr(min(c,(int)b.size()),n-c);}
   else if(j%7==3){auto a=pick();s=a.substr(0,n);if(rng()%2)s[rng()%s.size()]=48+rng()%10;}
   else if(j%7==4||j%7==5){while(int(s.size())<n){auto&x=pick();int len=2+rng()%4;s+=x.substr(rng()%(x.size()-len+1),len);}}
   else{auto a=pick();int z=rng()%a.size();rotate(a.begin(),a.begin()+z,a.end());s=a.substr(0,n);}
   while(int(s.size())<n)s+=char(48+rng()%10);s.resize(n);
   if(j%7<=3){int c=1+rng()%(n-1);add(128+c,s);if(j%3==0)for(int d=1;d<n;d++)add(128+d,s);}
   add(138,s);add(139,s);if(j%17==0)add(137,s);
 }}
 L.reserve(A.size());for(auto&q:A){vector<unsigned char>v(N);unordered_map<int,int> h;int hsmall[100];fill(hsmall,hsmall+100,-1);int na=0;
 for(int j=0;j<N;j++){int z=obs(q,T[j]);if(q.k<139){if(hsmall[z]<0)hsmall[z]=na++;v[j]=hsmall[z];}else{auto it=h.emplace(z,h.size()).first;assert(it->second<255);v[j]=it->second;}}
 L.emplace_back(move(v));}
}
struct Step{int a,v;vector<pair<int,shared_ptr<Step>>>ch;};using S=shared_ptr<Step>;
struct Cand{double merit;int i,ub,solo,ar;u64 sig;};int BREADTH=3;long long calls=0;vector<double>pot; 
map<tuple<V,int,int,int>,S>memo;
S policy(const V&C,int b,int M,int level){
 int mass=0,hi=0;for(int x:C){mass+=T[x].wt;hi=max(hi,T[x].wt);}int h=max(0,(b+1)*hi-mass);S win=make_shared<Step>(Step{-1,h,{}});if(C.size()<=1||b<=0||h>=(b-1)*mass)return win;
 auto key=make_tuple(C,b,M,level);auto it=memo.find(key);if(it!=memo.end())return it->second;calls++;
 vector<Cand>K;const int n=C.size();K.reserve(20);int hist[255]{},sumw[255]{},maxw[255]{},gr[255];u64 mix[255]{};int count=0;
 for(int i=0;i<(int)A.size();i++){int width=A[i].n,fee=1+((M>>width)&1);if(fee>b|| (b-fee)*mass<=win->v)continue;int ar=0;auto&lab=L[i];for(int x:C){int j=lab[x];if(!hist[j])gr[ar++]=j;hist[j]++;sumw[j]+=T[x].wt;maxw[j]=max(maxw[j],T[x].wt);mix[j]+=0x9e3779b97f4a7c15ULL*(x+19)*(x+193); }
 double risk=0;int ub=0,solo=0;u64 sig=0;for(int u=0;u<ar;u++){int j=gr[u],sz=hist[j],m=sumw[j],b2=b-fee;
  risk+=m*pot[sz];ub+=max({0,(b2+1)*maxw[j]-m,(b2-1)*m});if(sz==1)solo+=m;sig+=mix[j]*mix[j];hist[j]=sumw[j]=maxw[j]=0;mix[j]=0;}
 if(ar<=1||ub<=win->v)continue;
 if(ar==n){int sc=(b-fee)*mass;if(sc>win->v)win=make_shared<Step>(Step{i,sc,{}});if(fee==1)break;continue;}
 // Estimate net saved coins, with rare-width cost. Class and width alternatives retained.
 double merit=-(fee*mass+risk)+0.003*mass*width;
 int limit=level?BREADTH:1;if((int)K.size()==limit&&merit<=K.back().merit)continue;bool dup=false;for(auto&c:K)if(c.sig==sig&&A[c.i].n==width){dup=true;break;}if(dup)continue;
 Cand z{merit,i,ub,solo,ar,sig};auto pos=lower_bound(K.begin(),K.end(),z,[](auto&a,auto&b){return a.merit>b.merit;});K.insert(pos,z);if((int)K.size()>limit)K.pop_back();
 }
 if(win->v<(b-1)*mass){for(auto &k:K){if(k.ub<=win->v)continue;int a=k.i,w=A[a].n,b2=b-1-((M>>w)&1);map<int,V>g;for(int x:C)g[L[a][x]].push_back(x);
 int sc=0;vector<pair<int,S>>z;for(auto&[y,v]:g){auto p=policy(v,b2,M|1<<w,max(0,level-1));sc+=p->v;if(p->a>=0)z.push_back({v[0],p});}if(sc>win->v)win=make_shared<Step>(Step{a,sc,move(z)});}
 }
 memo[key]=win;return win;
}
void emit(ostream&o,S p){if(!p||p->a<0){o<<"null";return;}auto&q=A[p->a];o<<"["<<q.k<<",\""<<q.w<<"\",[";bool first=true;for(auto&[j,s]:p->ch){if(!first)o<<",";first=false;o<<"[\""<<T[j].s<<"\",";emit(o,s);o<<"]";}o<<"]]";}
int main(int ac,char**av){if(ac<5)return 1;ifstream in(av[1]);in>>N;for(int j=0;j<N;j++){string s;in>>s;T.emplace_back(s);}int b,M,v,k,n;string w;struct Node{int b,M,v,k;string q;V c;};vector<Node>nodes;while(in>>b>>M>>v>>k>>w>>n){V c(n);for(int&i:c)in>>i;nodes.push_back({b,M,v,k,w,c});add(k,w);}
 bank(atoi(av[3]));BREADTH=atoi(av[4]);pot.resize(N+1);for(int j=2;j<=N;j++)pot[j]=1.+max(0.,log(j/4.)/log(5.));V all(N);iota(all.begin(),all.end(),0);ofstream of(av[2]);int idx=-1,wins=0;for(auto&z:nodes){idx++;if(z.c.size()<4)continue;int level=(z.c.size()>=15);S p=policy(z.c,z.b,z.M,level);if(p->v>z.v){of<<idx<<"\t"<<p->v<<"\t";emit(of,p);of<<"\n";wins++;}if(!idx)cerr<<"whole "<<z.v<<" -> "<<p->v<<" bank="<<A.size()<<"\n";}
 cerr<<N<<" names, nodes "<<nodes.size()<<" trained "<<calls<<" raw wins "<<wins<<"\n";}
