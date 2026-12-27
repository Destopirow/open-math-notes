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
 vector<Row> paid;struct V{int lo,hi,k=-1,ri=-1;};
 map<tuple<M,int,int>,V> memo;long long probes=0,prunes=0,perfect=0;int top=0;
 V val(M s,int b,int avail){
 if(!s)return {0,0};auto key=make_tuple(s,b,avail);auto it=memo.find(key);if(it!=memo.end())return it->second;int H=hold(s,b),c=cap(s,b),W=mass(s).W;
 V res={H,max(H,max(0,b-2)*W)};if(H==c||b<2)return memo[key]={H,H};
 vector<int>K;for(int k:widths)if(avail>>k&1)K.push_back(k);reverse(K.begin(),K.end());
 // Vector of actual named subsets; an upper bound achieved by a perfect fresh split.
 for(int k:K){auto &B=bank[k];for(int i=0;i<(int)B.size();i++){auto &p=B[i].p;if((int)p.size()<__builtin_popcountll(s))break;bool sep=true;for(auto z:p){z&=s;if(z&(z-1)){sep=false;break;}}if(sep){perfect++;return memo[key]={c,c,k,i};}}}
 if(b>=2&&(b-2)*W>res.lo){for(int i=0;i<(int)paid.size();i++){if((int)paid[i].p.size()<__builtin_popcountll(s))break;bool yes=true;for(M u:paid[i].p){u&=s;if(u&(u-1)){yes=false;break;}}if(yes){res.lo=(b-2)*W;res.k=-2;res.ri=i;break;}}}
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


uint32_t seed=18793;uint32_t draw(){seed^=seed<<13;seed^=seed>>17;return seed^=seed<<5;}
void emit(Engine&e,M s,int b,int a){auto v=e.val(s,b,a);if(v.k==-1){cout<<"null";return;}auto&r=v.k==-2?e.paid[v.ri]:e.bank[v.k][v.ri];int tag=r.q.o=='G'?128+r.q.c:r.q.o=='Y'?137:r.q.o=='R'?139:138;cout<<'['<<tag<<",\""<<r.q.q<<"\",[";bool f=true;if(v.k>=0)for(M t:r.p)if(t&s){M z=t&s;auto u=e.val(z,b-1,a^(1<<v.k));if(u.k==-1)continue;if(!f)cout<<",";f=false;cout<<"[\""<<e.C[__builtin_ctzll(z)]<<"\",";emit(e,z,b-1,a^(1<<v.k));cout<<"]";}cout<<"]]";}
int main(){int n,M0;cin>>n>>M0;vector<string>C(n);for(auto&t:C)cin>>t;Engine e(C,M0);e.build();int a=0;for(int k:e.widths)a|=1<<k;set<vector<M>>seen;
 auto add=[&](Q q){if(!(M0>>q.q.size()&1))return;auto p=literal(C,q);if(seen.insert(p).second)e.paid.push_back({p,q});};
 for(int z=0;z<20000;z++){int k=5+draw()%5;string q(k,'0');for(int i=0;i<k;i++){auto&t=C[draw()%n];q[i]=i<(int)t.size()&&z%3?t[i]:char('0'+draw()%10);}if(z%4==1){auto t=C[draw()%n];for(int i=0;i<k;i++)q[i]=t[i%t.size()];for(int i=0;i<2;i++)swap(q[draw()%k],q[draw()%k]);}add({'L',q,0});add({'R',q,0});add({'G',q,1+(int)(draw()%(k-1))});if(z%6==0)add({'Y',q,0});}
 stable_sort(e.paid.begin(),e.paid.end(),[](auto&a,auto&b){return a.p.size()>b.p.size();});int fu=0;for(int k:e.widths)for(auto&r:e.bank[k]){int u=0;for(M s:r.p)u+=e.val(s,4,a^(1<<k)).hi;fu=max(fu,u);}cerr<<"FRESHUP "<<fu<<"\n";auto v=e.val(e.all,5,a);cout<<"{\"lo\":"<<v.lo<<",\"hi\":"<<v.hi<<",\"paid\":"<<e.paid.size()<<",\"plan\":";emit(e,e.all,5,a);cout<<"}\n";}
