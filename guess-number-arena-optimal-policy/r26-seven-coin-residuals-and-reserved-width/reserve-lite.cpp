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
struct Cand{Q q;vector<M> masks;int roof,iso,ss;};
int main(int argc,char**argv){
 int n,M0,c,B=stoi(argv[1]);string o,old;cin>>n>>M0>>o>>old>>c;vector<string>C(n);for(auto&s:C)cin>>s;assert(n<63&&!(M0>>7&1));
 Engine e(C,M0|(1<<7));e.build();int a=0;for(int k:e.widths)a|=1<<k;
 vector<Cand>pool;map<vector<M>,int>dict;int N=0;uint32_t seed=7261345;auto rnd=[&](){seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;return seed;};
 int red[64],pop[512];for(int i=0;i<512;i++)pop[i]=__builtin_popcount(i);for(int m=0;m<64;m++)red[m]=Engine::rlabel(m,7);map<int,int>codes;for(int&m:red){auto [it,ok]=codes.emplace(m,codes.size());m=it->second;}
 auto add=[&](Q q){if(q.q.size()!=7)return;N++;M cells[100]={};int ix[64],h=0;
 for(int i=0;i<n;i++){int lab=0,adj=0,prev=-3,mask=0,lc=0;
 for(int j=0;j<7;j++){int p=e.pos[q.q[j]-'0'][i];if(q.o=='R'){if(p>=0&&p==prev+1)adj|=(j?1<<(j-1):0);prev=p<0?-3:p;}else if(q.o=='G'){if(p==j)mask|=1<<j;}else if(q.o=='L'){int z=lc|(p<0?0:1<<p);lc=z&~(z-((lc<<1)|1));}else lab+=p>=0;}
 if(q.o=='R')lab=red[adj];if(q.o=='G'){int m=(1<<q.c)-1;lab=10*pop[mask&m]+pop[mask&~m];}if(q.o=='L')lab=pop[lc];
 if(!cells[lab])ix[h++]=lab;cells[lab]|=1ull<<i;}
 vector<M> row;int roof=0,iso=0,ss=0;for(int j=0;j<h;j++){M s=cells[ix[j]];int w=e.mass(s).W;roof+=e.cap(s,5);iso+=(!(s&(s-1)))*w;ss+=w*w;row.push_back(s);}if(roof<=B||h<2)return;sort(row.begin(),row.end());auto[it,ok]=dict.emplace(row,pool.size());if(!ok)return;pool.push_back({q,row,roof,iso,ss});};
 add({o[0],old,c});string q(7,'0');vector<string>edge[10];for(auto&t:C)for(int j=1;j<(int)t.size();j++)edge[t[j-1]-'0'].push_back(t.substr(j-1,2));
 for(int k=0;k<18000;k++){int d=rnd()%10;for(int i=0;i<7;i++){if(k%4<=1){auto&v=edge[d];if(v.size()&&rnd()%8)d=v[rnd()%v.size()][1]-'0';else d=rnd()%10;}else{auto &t=C[rnd()%n];d=i<(int)t.size()?t[i]-'0':rnd()%10;}q[i]='0'+d;}
  add({'R',q,0});if(k%3==0)add({'L',q,0});if(k%2==0)add({'G',q,1+(int)(rnd()%6)});}
 for(auto&t:C)for(auto&u:C)for(int j=1;j<7;j++){auto q=(t.substr(0,j)+u.substr(j)).substr(0,7);if(q.size()==7){add({'R',q,0});add({'L',q,0});for(int c=1;c<7;c++)add({'G',q,c});}}
 vector<int>I(pool.size());iota(I.begin(),I.end(),0);set<int>vis;int best=B,idx=-1,checked=0;for(int kind=-1;kind<3;kind++){
 if(kind!=-1)sort(I.begin(),I.end(),[&](int i,int j){auto&v=pool[i],&w=pool[j];auto key=[&](auto&r){return kind==0?-r.ss:kind==1?50*r.iso-r.ss:3*(int)r.masks.size()*n-r.ss;};return key(v)!=key(w)?key(v)>key(w):i<j;});
 for(int u=0;u<min(kind==-1?1:32,(int)I.size());u++){int i=I[u];if(!vis.insert(i).second||pool[i].roof<=best)continue;int l=0;for(M s:pool[i].masks)l+=e.val(s,5,a).lo;checked++;if(l>best){best=l;idx=i;if(argc>2){ofstream out(string(argv[2])+to_string(l)+".txt");auto* prev=cout.rdbuf(out.rdbuf());auto&r=pool[idx];cout<<"NODE 0 "<<e.all<<" 6 "<<(a|(1<<7))<<" "<<best<<" "<<e.cap(e.all,6)<<" "<<r.q<<"\n";for(M h:r.masks)e.plan(h,5,a,1);cout<<"END\n";cout.flush();cout.rdbuf(prev);}}}}
 cout<<"RESERVED "<<N<<" "<<pool.size()<<" "<<checked<<" "<<B<<" "<<best<<"\n";
 if(idx>=0){auto&r=pool[idx];cout<<"NODE 0 "<<e.all<<" 6 "<<(a|(1<<7))<<" "<<best<<" "<<e.cap(e.all,6)<<" "<<r.q<<"\n";for(M s:r.masks)e.plan(s,5,a,1);cout<<"END\n";}
}
