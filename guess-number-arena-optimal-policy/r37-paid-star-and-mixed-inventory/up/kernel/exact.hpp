#pragma once
#include "game.hpp"
struct Rec{int ub=9999,lb=-1;string p="null";};
unordered_map<U,Rec> ex[9][64];long long states=0,pricecalls=0,leaves=0,dom=0;
int paidRootCap=9999;int rootE=-2;U pmask;int pb=6,pF=62;bool logpay=false;
int valgs(vector<U>gs,Tab &z){int v=0;for(auto g:gs)v+=val(z,g);return v;}
int colourErr(vector<U>gs){int e=0;for(auto g:gs)e+=errbin(g);return e;}
int limL(U m){int D=0;for(U z=m;z;z&=z-1)for(U a=m;a;a&=a-1){int i=ix(z),j=ix(a);D=max(D,int(T[i].size())-obs(138,T[i],T[j]));}return D+1;}
// Enumerate a complete paying-root tail. Return immediately only when the caller already reaches its physical upper ceiling.
template<class CB> void tail(U m,int b,int F,int initial,CB visit){
int n=pc(m),ms=mass(m),t=b-2,loss=t*ms-initial,s=max(0,n-loss),rank=max(1,s+(s<n)),h=pc(m&heavy);
if(t>=2){int sw=ms-loss,z=0;while(z+min(z,h)<sw)z++;rank=max(rank,z+(z<n));s=max(s,z);}if(t<=0||loss<0)return;
while(rank<n&&val(alloc(t,F,rank),m)<initial)rank++;vector<int>I;for(U a=m;a;a&=a-1)I.push_back(ix(a));
set<vector<U>>seenparts;bool done=false;auto emit=[&](int k,string q,vector<U>gs){if(done||int(gs.size())<rank)return;int lost=0,iso=0;for(U g:gs){if(!(g&(g-1)))iso++;else {int h0=1+!!(g&heavy);lost+=min(mass(g),(t+1)*(mass(g)-h0));}}if(iso<s||lost>loss)return;sort(gs.begin(),gs.end());
#ifdef R36_MEMORY_BOUND
if(seenparts.size()<20000&&!seenparts.insert(gs).second)return;
#else
if(!seenparts.insert(gs).second)return;
#endif
leaves++;done=visit(k,q,gs);};
// Pinned short bank is exhaustive on widths <=5. Physical wide bank here is only a quick lower menu; full coverage follows.
for(int w=1;w<=9;w++)if(!(F>>w&1)){for(int id:bank[w]){if(done)return;if((int)R[id].bins.size()<rank)break;emit(R[id].k,R[id].q,cells(m,id));}}
array<U,120> o{};vector<int>ys;auto labels=[&](int k,const string&q,int *a){ys.clear();for(int i=0;i<n;i++){int v=a[i];if(!o[v])ys.push_back(v);o[v]|=U(1)<<I[i];}vector<U>g;for(int y:ys){g.push_back(o[y]);o[y]=0;}emit(k,q,g);};
int lr=limL(m),maxAbsent=0;set<string>inv;for(int i:I){maxAbsent=max(maxAbsent,10-int(T[i].size()));auto s=T[i];sort(s.begin(),s.end());inv.insert(s);}
int a[48]={};int dg[10]={};string q;for(int w=6;w<=9&&!done;w++){q=string(w,'0');
for(int cut=1;cut<w&&!done;cut++){if((cut+1)*(w-cut+1)<rank)continue;vector<vector<pair<int,U>>>cols(w);for(int j=0;j<w;j++){set<U> us;for(int d=0;d<10;d++){U v=0;for(int h=0;h<n;h++)if(pos[I[h]][d]==j+1)v|=U(1)<<h;U key=(pc(v)==n)?0:v;if(us.insert(key).second)cols[j].push_back({d,v});}}memset(a,0,sizeof(a));function<void(int)> rec=[&](int j){if(done)return;if(j==w){labels(128+cut,q,a);return;}int lvar=0,rvar=0;for(int h=j;h<w;h++)if(cols[h].size()>1){if(h<cut)lvar++;else rvar++;}if((lvar+1)*(rvar+1)<rank){bool ok[110]={};for(int i=0;i<n;i++)for(int ll=0;ll<=lvar;ll++)for(int rr=0;rr<=rvar;rr++)ok[a[i]+10*ll+rr]=true;if(count(ok,ok+110,true)<rank)return;}
for(auto [d,mask]:cols[j]){q[j]=char(48+d);U b=mask;int inc=j<cut?10:1;while(b){a[ix(b)]+=inc;b&=b-1;}rec(j+1);b=mask;while(b){a[ix(b)]-=inc;b&=b-1;}}};rec(0);}
if(done)return;
int sz=*max_element(lab[w],lab[w]+(1<<(w-1)))+1;array<array<U,512>,10> poss{};for(int j=0;j<w;j++)for(int v=0;v<1<<(w-1);v++)poss[j][v% (1<<j)]|=U(1)<<lab[w][v];
if(sz>=rank){int suc[48][10];for(int j=0;j<n;j++)for(int d=0;d<10;d++){int p=pos[I[j]][d];suc[j][d]=p&&p<(int)T[I[j]].size()?T[I[j]][p]-48:10;}
vector<unordered_set<string>> cache(w);int marks[48]={};function<void(int,int)> red=[&](int j,int last){if(done)return;if(j==w){for(int h=0;h<n;h++)a[h]=lab[w][marks[h]];labels(139,q,a);return;}
if(j){U doms[48],all=0;int fixed[64]={},blocked=0;for(int h=0;h<n;h++){int p=j-1+(suc[h][last]==10);U ds=poss[p][marks[h]];doms[h]=ds;all|=ds;if(!(ds&(ds-1))){int f=++fixed[ix(ds)];if(f==2)blocked+=2;else if(f>2)blocked++;}}if(n-blocked<s||pc(all)<rank)return;if(j>=2&&rank>=5){int used[64];fill(used,used+64,-1);U seen=0;function<bool(int)> aug=[&](int h){for(U a=doms[h]&~seen;a;a&=a-1){int k=ix(a);U bit=U(1)<<k;if(seen&bit)continue;seen|=bit;if(used[k]<0||aug(used[k])){used[k]=h;return true;}}return false;};int mat=0;for(int h=0;h<n;h++){seen=0;mat+=aug(h);if(mat>=rank)break;if(mat+n-h-1<rank)return;}}
if(j<=6){string key;key.reserve(2*n);for(int h=0;h<n;h++){key+=char(suc[h][last]);key+=char(marks[h]);}
#ifdef R36_MEMORY_BOUND
if(cache[j].size()<16000&&!cache[j].insert(key).second)return;
#else
if(!cache[j].insert(key).second)return;
#endif
}}
for(int d=0;d<10&&!done;d++){q[j]=char(48+d);int bit=j?1<<(j-1):0;for(int h=0;h<n;h++)if(j&&suc[h][last]==d)marks[h]|=bit;red(j+1,d);for(int h=0;h<n;h++)marks[h]&=bit-1;}};red(0,0);}
if(done)return;
if(int(inv.size())>=rank&&w+1>=rank){function<void(int,int)> y=[&](int j,int d){if(done)return;if(j==w){for(int h=0;h<n;h++)a[h]=obs(137,q,T[I[h]]);labels(137,q,a);return;}for(int i=d;i<10;i++){q[j]=char(48+i);y(j+1,i);}};y(0,0);}
if(done)return;
if(lr>=rank&&w+1>=rank&&val(alloc(t,F,min(lr,w+1)),m)>=initial){int req=rank-1+int(inv.size()==1||rank-1>maxAbsent);if(req<=w){set<string> subs;for(int i:I){string a;function<void(int)> sub=[&](int j){if(int(a.size())==req){subs.insert(a);return;}for(int k=j;k+req-int(a.size())<=int(T[i].size());k++){a+=T[i][k];sub(k+1);a.pop_back();}};sub(0);}

#ifdef R36_MEMORY_BOUND
vector<U> tagged((size_t(pow(10,w))+63)/64,0);auto firstword=[&](int code){U &v=tagged[code>>6],b=U(1)<<(code&63);if(v&b)return false;v|=b;return true;};
#else
unordered_set<int> dup;auto firstword=[&](int code){return dup.insert(code).second;};
#endif
for(auto z:subs){function<void(int,int,int)> words=[&](int j,int h,int code){if(done)return;if(j==w){if(!firstword(code))return;for(int h=0;h<n;h++)a[h]=obs(138,q,T[I[h]]);labels(138,q,a);return;}if(h<req){q[j]=z[h];words(j+1,h+1,code*10+z[h]-48);}if(w-j>req-h)for(int d=0;d<10&&!done;d++){q[j]=char(48+d);words(j+1,h,code*10+d);}};words(0,0,0);if(done)return;}}}
}}
int solve(U m,int b,int F,int goal,bool root=false){auto &mem=ex[b][F];auto &z=mem[m];int n=pc(m),ms=mass(m);int lb=root&&rootE!=-2?0:stop(m,b); // on a constrained FIRST move root, stopping is not one of its competitors
if(z.lb<lb)z.lb=lb;
if(n==1||b<2){z.ub=z.lb;return z.ub;}
int mx=min(z.ub,val(rt(b,F),m));if(mx<=z.lb||mx<goal)return z.ub=mx;
states++;auto take=[&](int k,const string&q,vector<U>gs,int famU){int w=q.size(),b1=b-fee(w,F),F1=F&~(1<<w);if(root&&rootE!=-2&&(rootE==-1?colourErr(gs)==0:colourErr(gs)!=rootE))return false;if((gs.size()==1)&&(!root||rootE==-2))return false;
int target=max(goal,z.lb+1);if(famU<target)return false;auto &tab=rt(b1,F1);int v=0;
sort(gs.begin(),gs.end(),[&](U x,U y){return val(tab,x)>val(tab,y);});vector<int> un;for(U g:gs){int u=min(val(tab,g),ex[b1][F1][g].ub);un.push_back(u);v+=u;}if(v<target)return false;
for(int i=0;i<int(gs.size());i++){U g=gs[i];int u=un[i],need=target-(v-u);int s=solve(g,b1,F1,need);v+=s-u;if(v<target)return false;}
if(v>=target){z.lb=v;string p="["+to_string(k)+",\""+q+"\",[";bool f=true;for(auto g:gs){auto &s=ex[b1][F1][g];if(s.lb!=s.ub){cerr<<"unresolved survivor";exit(11);}if(s.p!="null"){if(!f)p+=",";f=false;p+="[\""+T[ix(g)]+"\","+s.p+"]";}}z.p=p+"]]";}return z.lb==mx;};
vector<A>banked;for(int w=1;w<=5;w++)if(F>>w&1){int b1=b-1,F1=F^(1<<w);auto &t=rt(b1,F1);for(int r:bank[w]){auto &row=R[r];if(root&&rootE!=-2){int e=risk(m,r);if(rootE==-1?e==0:e!=rootE)continue;}int u=0,gcount=0,hold=0;for(U g:row.bins)if(g&=m){gcount++;u+=val(t,g);hold+=stop(g,b1);}if((gcount>1||root)&&hold>z.lb){z.lb=hold;z.p="["+to_string(row.k)+",\""+row.q+"\",[]]";if(hold==mx)return z.ub=mx;}
if((gcount>1||root)&&u>=goal&&u>z.lb)banked.push_back({u,hold,r,0});}}
sort(banked.begin(),banked.end(),[](A a,A b){return a.upper>b.upper||a.upper==b.upper&&a.price>b.price;});
set<pair<int,vector<U>>> seen;
for(auto a:banked){if(a.upper<max(goal,z.lb+1))break;auto &r=R[a.r];auto gs=cells(m,a.r);sort(gs.begin(),gs.end());if(!seen.emplace(r.w,gs).second)continue;if(take(r.k,r.q,gs,a.upper))return z.ub=mx;}
int pcap=min((b-2)*ms,root?paidRootCap:9999);if(pcap>=max(goal,z.lb+1)){int tg=max(goal,z.lb+1);if(logpay)cerr<<"pay "<<n<<"/"<<b<<"/"<<F<<" d="<<(b-2)*ms-tg<<"#"<<pricecalls<<endl;pricecalls++;tail(m,b,F,tg,[&](int k,const string&q,vector<U>gs){take(k,q,gs,pcap);return z.lb>=pcap;});}
z.ub=min(mx,max(goal-1,z.lb));return z.ub;}
