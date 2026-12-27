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
vector<M> literal(vector<string>C,Q q) {
 map<vector<int>,M> grp;auto w=q.q;int k=w.size(),d=q.c;
 for(int i=0;i<(int)C.size();i++){auto t=C[i];vector<int> h;
 if(q.o=='Y'){int v=0;for(char c:w)v+=t.find(c)!=string::npos;h={v};}
 if(q.o=='G'){h=(k==1)?vector<int>(1):vector<int>(2);for(int j=0;j<min(w.size(),t.size());j++)if(w[j]==t[j])h[(k!=1&&j>=d)]++;}
 if(q.o=='R'){for(int a=k;a>=2;a--){int v=0;for(int j=0;j+a<=k;j++)v+=t.find(w.substr(j,a))!=string::npos;h.push_back(v);}}
 if(q.o=='L'){vector<int>r(t.size()+1);for(char c:w){int p=0;for(int j=0;j<(int)t.size();j++){int x=r[j+1];r[j+1]=max({r[j],x,p+(c==t[j])});p=x;}}h={r.back()};}
 grp[h]|=1ull<<i;
 }vector<M> p;for(auto &x:grp)p.push_back(x.second);sort(p.begin(),p.end());return p;
}
int main(int argc,char **argv){int n,M0,cut;char op;string word;cin>>n>>M0>>op>>word>>cut;vector<string>C(n);for(auto&s:C)cin>>s;Engine e(C,M0);e.build();int a=0;for(int k:e.widths)a|=1<<k;Q base={op,word,cut};int k0=word.size(),first=-1;
 auto p=literal(C,base);for(int i=0;i<(int)e.bank[k0].size();i++){auto t=e.bank[k0][i].p;sort(t.begin(),t.end());if(t==p){first=i;break;}}assert(first>=0);
 auto actual=[&](vector<M>p,int k){int l=0,h=0;for(M s:p){auto v=e.val(s,5,a^(1<<k));l+=v.lo;h+=v.hi;}return make_pair(l,h);};
 auto held=actual(p,k0);cerr<<"HELD "<<held.first<<" "<<held.second<<" states "<<e.memo.size()<<"\n";auto [l,h]=held;int W=e.mass(e.all).W,ub=max({e.hold(e.all,6),4*W,h}),bk=k0,bi=first;cout<<"HELD "<<n<<" "<<l<<" "<<h<<" PAID-CAP "<<4*W<<"\n";for(auto s:p){auto v=e.val(s,5,a^(1<<k0));cout<<"CELL "<<s<<" "<<v.lo<<" "<<v.hi<<"\n";}
 if(argc>1){cout<<"CERTIFIED-FIXED "<<n<<" "<<l<<" "<<h<<"\n";for(auto z:p)e.plan(z,5,a^(1<<k0),1);return 0;} struct T{int u,bal,k,i;};vector<T>rows;map<int,map<int,int>> hist;map<int,int> mu,nn;map<int,array<int,3>> threat;
 for(int k:e.widths){auto &B=e.bank[k];for(int i=0;i<(int)B.size();i++){int u=0,x=0;for(auto s:B[i].p){u+=e.cap(s,5);int m=e.mass(s).W;x+=m*m;}hist[k][u]++;mu[k]=max(mu[k],u);if(u>l)rows.push_back({u,x,k,i});}}
 sort(rows.begin(),rows.end(),[](T a,T b){return tie(a.u,b.bal)>tie(b.u,a.bal);});
 for(auto r:rows){if(r.u<=l)break;int k=r.k,i=r.i;auto t=e.bank[k][i].p;int roof=r.u,score=0,seen=0;sort(t.begin(),t.end(),[&](M x,M y){return e.mass(x).W>e.mass(y).W;});
 for(auto s:t){auto v=e.val(s,5,a^(1<<k));score+=v.lo;roof+=v.hi-e.cap(s,5);seen++;if(roof<=l)break;}
 threat[k][0]++;threat[k][1]+=(roof<=l);threat[k][2]+=(int)t.size()-seen;
 if(roof<=l)continue;assert(seen==(int)t.size());ub=max(ub,roof);if(score>l){l=score;bk=k;bi=i;cerr<<"IMPROVE "<<score<<" "<<roof<<" "<<e.bank[k][i].q<<"\n";}}
 ub=max(ub,l);cout<<"OPT "<<n<<" "<<M0<<" "<<l<<" "<<ub<<" states "<<e.memo.size()<<" "<<e.perfect<<" "<<e.probes<<" "<<e.prunes<<"\n";
 for(int k:e.widths){cout<<"GATE "<<k<<" "<<e.raw[k]<<" "<<e.bank[k].size()<<" "<<mu[k]<<" "<<threat[k][0]<<" "<<threat[k][1]<<" "<<threat[k][2];for(auto [u,count]:hist[k])cout<<" "<<u<<":"<<count;cout<<"\n";}
 auto row=e.bank[bk][bi];cout<<"NODE 0 "<<e.all<<" 6 "<<a<<" "<<l<<" "<<ub<<" "<<row.q<<"\n";for(auto s:row.p)e.plan(s,5,a^(1<<bk),1);cout<<"END\n";}
