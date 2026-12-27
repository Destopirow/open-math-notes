#include <bits/stdc++.h>
using namespace std; using M=uint64_t;
struct Q{char o='Z';string q;int c=0;};
ostream&operator<<(ostream&o,Q q){return o<<q.o<<" "<<(q.q.empty()?"-":q.q)<<" "<<q.c;}
struct Row {vector<M> p; Q q;};
struct State{uint16_t lcs=0;uint16_t hits=0;uint16_t adj=0;uint8_t y=0;};
struct Engine{
 int n,mask,maxw=0; vector<string>C; vector<int>w,pos[10],wm;vector<vector<Row>> bank; vector<int>widths;
 struct Mass{int W,h;};unordered_map<M,Mass>wh;
 M all;
 Engine(vector<string>c,int stock):n(c.size()),mask(stock),C(c){assert(n<63);all=(1ull<<n)-1;int F=1;vector<int>fact={1};for(int i=1;i<=9;i++){F*=i;fact.push_back(F);}for(auto&t:C)w.push_back(fact[9-t.size()]);for(int k=1;k<=9;k++)if(!(mask>>k&1)){widths.push_back(k);maxw=max(k,maxw);}bank.resize(maxw+1);wm.resize(maxw+1);for(int k:widths)wm[k]=1;for(int d=0;d<10;d++){pos[d].resize(n,-1);for(int i=0;i<n;i++){auto p=C[i].find('0'+d);if(p!=string::npos)pos[d][i]=p;}}}
 Mass mass(M s){if(!s)return {0,0};auto it=wh.find(s);if(it!=wh.end())return it->second;auto a=mass(s&(s-1));int h=w[__builtin_ctzll(s)];return wh[s]={a.W+h,max(a.h,h)};}
 int hold(M s,int b){auto [t,h]=mass(s);return max(0,(b+1)*h-t);}
 int cap(M s,int b){return max(hold(s,b),max(0,b-1)*mass(s).W);}
 static int rlabel(int adj,int k){int r=0;for(int a=1;a<k;a++){int ct=0;for(int j=0;j+a<k;j++)ct+=(adj>>j&((1<<a)-1))==((1<<a)-1);r=10*r+ct;}return r;}
 vector<unordered_map<string,int>> reg;long long raw[10]{};int R[10][512]{};
 void build(){
 reg.resize(maxw+1);for(int l=1;l<=maxw;l++){map<int,int> enc;for(int a=0;a<1<<(l-1);a++){int r=rlabel(a,l);if(!enc.count(r))enc[r]=enc.size();R[l][a]=enc[r];}}
 array<State,62> tmp{}; string q;dfs(0,q,-1,tmp);for(int k:widths){sort(bank[k].begin(),bank[k].end(),[](auto&a,auto&b){return a.p.size()>b.p.size();});cerr<<"BANK "<<k<<" "<<raw[k]<<" "<<bank[k].size()<<"\n";}
 reg.clear();
 }
 void add(int k,int op,const string&q,int cut,const array<State,62>&S){
 string lab(n,0);int prev[128];fill(prev,prev+128,-1);int num=0;for(int i=0;i<n;i++){int y=0;switch(op){case'Y':y=S[i].y;break;case'L':y=__builtin_popcount(S[i].lcs);break;case'R':y=R[k][S[i].adj];break;case'G':{int part=(1<<cut)-1;y=10*__builtin_popcount(S[i].hits&part)+__builtin_popcount(S[i].hits&~part);break;}}if(prev[y]<0)prev[y]=num++;lab[i]=prev[y];}
 ++raw[k];if(reg[k].emplace(lab,bank[k].size()).second){vector<M>p(num);for(int i=0;i<n;i++)p[lab[i]]|=1ull<<i;bank[k].push_back({p,{(char)op,q,cut}});}
 }
 void dfs(int k,string&q,int old,const array<State,62>&s){
 if(k&&wm[k]){add(k,'Y',q,0,s);add(k,'L',q,0,s);add(k,'R',q,0,s);for(int h=(k==1?0:1);h<k;h++)add(k,'G',q,h,s);}
 if(k==maxw)return;
 for(int d=0;d<10;d++){array<State,62> a;for(int i=0;i<n;i++){int p=pos[d][i],bit=p<0?0:1<<p;unsigned x=s[i].lcs|bit;a[i].lcs=x&~(x-((s[i].lcs<<1)|1u));a[i].hits=s[i].hits | (p==k?1<<k:0);a[i].adj=s[i].adj|((k&&p>0&&pos[old][i]==p-1)?(1<<(k-1)):0);a[i].y=s[i].y+(p>=0);}q.push_back('0'+d);dfs(k+1,q,d,a);q.pop_back();}}
 struct V{int lo,hi,k=-1,ri=-1;};
 map<tuple<M,int,int>,V> memo;long long probes=0,prunes=0,perfect=0;int top=0;
 V val(M s,int b,int avail){
 if(!s)return {0,0};auto key=make_tuple(s,b,avail);auto it=memo.find(key);if(it!=memo.end())return it->second;int H=hold(s,b),c=cap(s,b),W=mass(s).W;
 V res={H,max(H,max(0,b-2)*W)};if(H==c||b<2)return memo[key]={H,H};
 vector<int>K;for(int k:widths)if(avail>>k&1)K.push_back(k);reverse(K.begin(),K.end());
 // Vector of actual named subsets; an upper bound achieved by a perfect fresh split.
 for(int k:K){auto &B=bank[k];for(int i=0;i<(int)B.size();i++){auto &p=B[i].p;if((int)p.size()<__builtin_popcountll(s))break;bool sep=true;for(auto z:p){z&=s;if(z&(z-1)){sep=false;break;}}if(sep){perfect++;return memo[key]={c,c,k,i};}}}
 // Nonclairvoyant first-word search. Reject only if a universal upper cannot beat incumbent.
 for(int k:K){
  auto &B=bank[k];int next=avail^(1<<k);set<vector<M>> seen;
  for(int i=0;i<(int)B.size();i++){auto&r=B[i];vector<M>actual;int roof=0;for(M x:r.p)if(x&s){actual.push_back(x&s);roof+=cap(x&s,b-1);}
   if(roof<=res.lo){prunes++;continue;}sort(actual.begin(),actual.end());if(!seen.insert(actual).second)continue;
   int l=0,h=0;for(M z:actual){V d=val(z,b-1,next);l+=d.lo;h+=d.hi;}probes++;if(l>res.lo){res.lo=l;res.k=k;res.ri=i;}res.hi=max(res.hi,h);if(res.lo==c){res.hi=c;return memo[key]=res;}
  }}
 res.hi=min(c,res.hi);return memo[key]=res;
 }
 void plan(M s,int b,int a,int dep){V v=val(s,b,a);cout<<"NODE "<<dep<<" "<<s<<" "<<b<<" "<<a<<" "<<v.lo<<" "<<v.hi<<" ";if(v.k<0){cout<<"Z - 0\n";return;}auto&r=bank[v.k][v.ri];cout<<r.q<<"\n";for(auto z:r.p)if(z&s)plan(z&s,b-1,a^(1<<v.k),dep+1);}
};
struct Look{
 struct R{M solo;vector<M> multi;int labs;};vector<vector<R>> F;Engine&e;M heavy=0;map<pair<M,int>,int> mem;
 Look(Engine&d):e(d),F(d.bank.size()){for(auto w:e.w)assert(w==1||w==2);for(int i=0;i<e.n;i++)if(e.w[i]==2)heavy|=1ull<<i;
 for(int k:e.widths)for(auto&r:e.bank[k]){R z{0,{},(int)r.p.size()};for(M b:r.p)if(b&(b-1))z.multi.push_back(b);else z.solo|=b;F[k].push_back(z);}}
 int up(M s,int a){auto key=make_pair(s,a);auto it=mem.find(key);if(it!=mem.end())return it->second;int n=__builtin_popcountll(s),h=__builtin_popcountll(s&heavy),w=n+h;if(n==1)return 5*w;int best=0;
 // For any non-singleton child, H4 <= 3W (p_max <= 2/3), so cap4 = 3W exactly. Every singleton adds its mass.
 for(auto I=e.widths.rbegin();I!=e.widths.rend();++I){int k=*I;if(!(a>>k&1))continue;for(auto&r:F[k]){
 int kmax=n<=r.labs?n:r.labs-1;if(kmax+min(h,kmax)<=best)break;
 M ss=s&r.solo;for(M z:r.multi){M y=s&z;if(!(y&(y-1)))ss|=y;}int v=__builtin_popcountll(ss)+__builtin_popcountll(ss&heavy);if(v>best){best=v;if(v==w)return mem[key]=4*w;}}}
 return mem[key]=3*w+best;}
};
int main(int argc,char**argv){int n,M0,cut,B=stoi(argv[1]);string op,word;cin>>n>>M0>>op>>word>>cut;vector<string>C(n);for(auto&s:C)cin>>s;Engine e(C,M0);e.build();int a=0;for(int k:e.widths)a|=1<<k;Look u{e};struct R{int u,g,k,i;};vector<R>host;map<int,int> U;for(int k:e.widths){if(argc>2&&stoi(argv[2])!=0&&k!=stoi(argv[2]))continue;int t=0;for(int i=0;i<(int)e.bank[k].size();i++){auto&r=e.bank[k][i];int hi=0,g=0;for(auto s:r.p){hi+=e.cap(s,5);g+=e.mass(s).W*e.mass(s).W;}if(hi<=B)continue;for(M s:r.p){hi+=u.up(s,a^(1<<k))-e.cap(s,5);if(hi<=B)break;}if(hi>B){host.push_back({hi,g,k,i});U[hi]++;t++;}}cerr<<"WINDOW "<<k<<" "<<t<<" states "<<u.mem.size()<<"\n";}
 sort(host.begin(),host.end(),[](auto&x,auto&y){return tie(x.u,y.g)>tie(y.u,x.g);});int hi=host.size()?host[0].u:B;cout<<"WINDOW "<<n<<" seed "<<B<<" allowed "<<host.size()<<" freshUB "<<hi<<" paidUB "<<4*e.mass(e.all).W<<"\n";for(auto [v,ct]:U)cout<<"DIST "<<v<<" "<<ct<<"\n";cout<<flush;
 int best=B,idx=-1,uk=0;for(int i=0;i<(int)host.size();i++){auto r=host[i];if(r.u<=best)break;auto t=e.bank[r.k][r.i].p;int a1=a^(1<<r.k),lo=0,ub=r.u;sort(t.begin(),t.end(),[&](M s,M p){return e.mass(s).W>e.mass(p).W;});for(auto s:t){auto v=e.val(s,5,a1);lo+=v.lo;ub+=v.hi-u.up(s,a1);if(ub<=best)break;}if(ub<=best)continue;uk=max(uk,ub);if(lo>best){best=lo;idx=i; if(argc>3){ofstream out(string(argv[3])+"-"+to_string(lo)+".txt");auto *saved=cout.rdbuf(out.rdbuf());auto &row=e.bank[r.k][r.i];cout<<"NODE 0 "<<e.all<<" 6 "<<a<<" "<<lo<<" "<<hi<<" "<<row.q<<"\n";for(M s:row.p)e.plan(s,5,a^(1<<r.k),1);cout<<"END\n";cout.flush();cout.rdbuf(saved);}cout<<"WIN "<<lo<<" "<<ub<<" "<<e.bank[r.k][r.i].q<<"\n"<<flush;}}
 cout<<"WINDOW-END "<<best<<" "<<max({best,uk,4*e.mass(e.all).W})<<"\n";if(idx<0)return 0;auto r=host[idx];auto &row=e.bank[r.k][r.i];cout<<"NODE 0 "<<e.all<<" 6 "<<a<<" "<<best<<" "<<hi<<" "<<row.q<<"\n";for(M s:row.p)e.plan(s,5,a^(1<<r.k),1);cout<<"END\n";}
