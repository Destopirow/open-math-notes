#include "wArena.hpp"
M plusMask(M all,M heavy){return shortPay>=longPay?heavy:all^heavy;}
int guard(M z,int n,int b,int W,int Hw);
struct State{int i=-1,v=0,u=0;};
struct Cand{int i,u;double sc;};
struct Solver:Board{
 using Board::Board;
 map<tuple<M,int,int>,State>memo;
 map<pair<M,int>,int>sepMemo;map<tuple<M,int,int>,int>sharpMemo;
 vector<array<int,2>>ranks[2][6];int tab[2][7][32][129]{},hist[6][4]{};
 int bit(int w){return w<=5?1<<(w-1):0;}
 void init(){
 for(int layer=0;layer<2;layer++)for(int w=1;w<=5;w++){auto&t=ranks[layer][w];t.resize(32);for(int i:by[w]){vector<int>d;for(M z:A[i].g){int a=cnt(z&(layer?plusMask(all,heavy):all));if(a)d.push_back(a);}sort(d.rbegin(),d.rend());int tail=0;for(int j=d.size()-1;j>=0;j--){tail+=d[j];t[j][0]=max(t[j][0],d[j]);t[j][1]=max(t[j][1],tail);}}while(!t.empty()&&!t.back()[0])t.pop_back();}
 for(int l=0;l<2;l++){int N=cnt(l?plusMask(all,heavy):all);for(int b=0;b<=6;b++)for(int F=0;F<32;F++){auto &v=tab[l][b][F];for(int m=1;m<=N;m++)v[m]=max({0,b+1-m,(b-2)*m});if(b<=1)continue;
 for(int w=1;w<=5;w++)if(F&bit(w)){auto &r=ranks[l][w];auto&child=tab[l][b-1][F^bit(w)];vector<int>z(N+1,-10000);z[0]=0;for(int j=r.size()-1;j>=0;j--){for(int m=min(N,r[j][1]);m>=1;m--){int top=min(r[j][0],m);for(int a=1;a<=top;a++)z[m]=max(z[m],z[m-a]+child[a]);}}
 for(int m=1;m<=N;m++)v[m]=max(v[m],z[m]);}}}
 }
 int base(M s,int b,int F){return min(longPay,shortPay)*tab[0][b][F][cnt(s)]+abs(shortPay-longPay)*tab[1][b][F][cnt(s&plusMask(all,heavy))];}
 int sep(M z,int w){auto key=make_pair(z,w);auto it=sepMemo.find(key);if(it!=sepMemo.end())return it->second;int n=cnt(z);for(int i:by[w]){auto &g=A[i].g;if(g.size()<n)break;bool ok=true;for(M t:g){M x=t&z;if(x&(x-1)){ok=false;break;}}if(ok)return sepMemo[key]=i;}return sepMemo[key]=-1;}
 int sharp(M z,int b,int F){if(cnt(z)<=1)return term(z,b);auto key=make_tuple(z,b,F);if(auto it=sharpMemo.find(key);it!=sharpMemo.end())return it->second;int u=max(term(z,b),(b-2)*mass(z)),ub=base(z,b,F);if(u>=ub)return ub;
 for(int w=1;w<=5;w++)if(F&bit(w)){int ix=F^bit(w);for(int i:by[w]){int v=0;for(M y:A[i].g)if(M t=y&z)v+=base(t,b-1,ix);u=max(v,u);if(u>=ub)return sharpMemo[key]=ub;}}
 return sharpMemo[key]=u;}
 State solve(M z,int b,int F){auto ky=make_tuple(z,b,F);if(auto it=memo.find(ky);it!=memo.end())return it->second;
 int W=mass(z),n=cnt(z),h=(n==1?term(z,b):0);State best{-1,h,h};if(n==1||b<=1||h>=(b-1)*W)return best;
 for(int w=1;w<=5;w++)if(F&bit(w)){int i=sep(z,w);if(i>=0)return memo[ky]={i,(b-1)*W,(b-1)*W};}
 int paid=guard(z,n,b,W,cnt(z&heavy));best.u=max(best.u,paid);
 if(paid==(b-2)*W&&paid>best.v)for(int w=1;w<=9;w++)if(!(F&bit(w))){int i=sep(z,w);if(i>=0){best.i=i;best.v=paid;break;}}
 vector<Cand>ds;for(int w=1;w<=5;w++)if(F&bit(w)){int ix=F^bit(w);for(int i:by[w]){int val=0,ub=0,nc=0;double e=0;for(M y:A[i].g)if(M t=y&z){++nc;val+=(cnt(t)==1?term(t,b-1):0);ub+=base(t,b-1,ix);e+=mass(t)*log2(cnt(t));}if(nc<=1)continue;if(val>best.v){best.v=val;best.i=i;}if(ub>best.v)ds.push_back({i,ub,e});}}
 sort(ds.begin(),ds.end(),[&](Cand&a,Cand&c){if(a.u!=c.u)return a.u>c.u;return a.sc<c.sc;});unordered_set<string>seen[6];for(auto q:ds){if(q.u<=best.v)break;auto&a=A[q.i];M cells[40];int m=0;for(M x:a.g)if(M t=x&z)cells[m++]=t;sort(cells,cells+m);if(!seen[a.w].emplace((char*)cells,m*sizeof(M)).second)continue;sort(cells,cells+m,[&](M x,M y){return cnt(x)>cnt(y);});
 int u=q.u,v=0,ix=F^bit(a.w),done=0;for(int j=0;j<m&&u>best.v;j++){M t=cells[j];State p=solve(t,b-1,ix);u+=p.u-base(t,b-1,ix);v+=p.v;done++;}
 if(done==m&&v>best.v)best.i=q.i,best.v=v;best.u=max(best.u,u);}
 best.u=max(best.u,best.v);return memo[ky]=best;}
 void emit(ostream&o,M s,int b,int F,int idx){if(idx<0){o<<"null";return;}auto&a=A[idx];o<<"["<<a.k<<",\""<<a.word<<"\",[";int b2=b-2+!!(F&bit(a.w)),ix=F&~bit(a.w);bool f=0;for(M p:a.g)if(M y=s&p){auto it=memo.find(make_tuple(y,b2,ix));if(it==memo.end()||it->second.i<0)continue;if(f)o<<',';f=1;o<<"[\""<<T[lo(y)]<<"\",";emit(o,y,b2,ix,it->second.i);o<<"]";}o<<"]]";}
};
