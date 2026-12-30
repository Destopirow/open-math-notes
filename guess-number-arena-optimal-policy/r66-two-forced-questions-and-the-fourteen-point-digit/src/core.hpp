#include "arena.hpp"
struct State{int i=-1,v=0,u=0;};
struct Cand{int i,u;double sc;};
struct Solver:Board{
 using Board::Board;
 map<tuple<M,int,int>,State>memo;
 map<pair<M,int>,int>sepMemo;map<tuple<M,int,int>,int>sharpMemo;
 vector<array<int,2>>ranks[2][6];int tab[2][7][32][65]{},hist[6][4]{};
 int lowpack[2][7][32][65]{},fullpack[2][7][32][65]{};vector<int>longs,shorts; int maxColor(){return grp?18:15;}int K(){return grp?12:11;}
 void loadHigh(){for(int d=0;d<2;d++){ifstream in("work/high"+to_string(grp)+to_string(d));assert(in.good());string q;int k;while(in>>k>>q)add(k,q);}
 for(int w=1;w<=9;w++){for(int i:by[w])if(A[i].g.size()>=K())(w<=5?shorts:longs).push_back(i);}
 cerr<<"strong "<<shorts.size()<<" "<<longs.size()<<endl;}
 int bit(int w){return w<=5?1<<(w-1):0;}
 void init(){
 for(int layer=0;layer<2;layer++)for(int w=1;w<=5;w++){auto&t=ranks[layer][w];t.resize(32);for(int i:by[w]){vector<int>d;for(M z:A[i].g){int a=cnt(z&(layer?heavy:all));if(a)d.push_back(a);}sort(d.rbegin(),d.rend());int tail=0;for(int j=d.size()-1;j>=0;j--){tail+=d[j];t[j][0]=max(t[j][0],d[j]);t[j][1]=max(t[j][1],tail);}}while(!t.empty()&&!t.back()[0])t.pop_back();}
 for(int l=0;l<2;l++){int N=cnt(l?heavy:all);for(int b=0;b<=6;b++)for(int F=0;F<32;F++){auto &v=tab[l][b][F];for(int m=1;m<=N;m++)v[m]=max(0,b+1-m);if(b<=1)continue;
 vector<int> pd(N+1,-99999);pd[0]=0;for(int j=1;j<=maxColor();j++){for(int m=N;m>=1;m--)for(int x=1;x<=m;x++)pd[m]=max(pd[m],pd[m-x]+tab[l][b-2][F][x]);if(j==K()-1)copy(pd.begin(),pd.end(),lowpack[l][b][F]);}copy(pd.begin(),pd.end(),fullpack[l][b][F]);for(int m=1;m<=N;m++)v[m]=max(v[m],pd[m]);
 for(int w=1;w<=5;w++)if(F&bit(w)){auto &r=ranks[l][w];auto&child=tab[l][b-1][F^bit(w)];vector<int>z(N+1,-10000);z[0]=0;for(int j=r.size()-1;j>=0;j--){for(int m=min(N,r[j][1]);m>=1;m--){int top=min(r[j][0],m);for(int a=1;a<=top;a++)z[m]=max(z[m],z[m-a]+child[a]);}}
 for(int m=1;m<=N;m++)v[m]=max(v[m],z[m]);}}}
 }
 int base(M s,int b,int F){return tab[0][b][F][cnt(s)]+tab[1][b][F][cnt(s&heavy)];}
 int sep(M z,int w){auto key=make_pair(z,w);auto it=sepMemo.find(key);if(it!=sepMemo.end())return it->second;int n=cnt(z);for(int i:by[w]){auto &g=A[i].g;if(g.size()<n)break;bool ok=true;for(M t:g){M x=t&z;if(x&(x-1)){ok=false;break;}}if(ok)return sepMemo[key]=i;}return sepMemo[key]=-1;}
 int paidpack(M s,int b,int F){return fullpack[0][b][F][cnt(s)]+fullpack[1][b][F][cnt(s&heavy)];}
 map<tuple<M,int,int>,int>pm;
 int paidtight(M s,int b,int F){int top=paidpack(s,b,F),minp=lowpack[0][b][F][cnt(s)]+lowpack[1][b][F][cnt(s&heavy)];if(top==minp)return top;
 auto ky=make_tuple(s,b,F);if(auto it=pm.find(ky);it!=pm.end())return it->second;int cap=minp;
 auto scan=[&](const vector<int>&bank){for(int i:bank){auto&a=A[i];if(F&bit(a.w))continue;int score=0;for(M y:a.g)if(M u=s&y)score+=base(u,b-2,F);cap=max(score,cap);if(cap>=top)return;}};scan(shorts);if(cap<top)scan(longs);return pm[ky]=min(top,cap);}
 int sharp(M z,int b,int F){if(cnt(z)<=1)return term(z,b);auto key=make_tuple(z,b,F);if(auto it=sharpMemo.find(key);it!=sharpMemo.end())return it->second;int u=term(z,b),ub=base(z,b,F);if(u>=ub)return ub;
 for(int w=1;w<=5;w++)if(F&bit(w)){int ix=F^bit(w);for(int i:by[w]){int v=0;for(M y:A[i].g)if(M t=y&z)v+=base(t,b-1,ix);u=max(v,u);if(u>=ub)return sharpMemo[key]=ub;}}
 if(paidpack(z,b,F)>u)u=max(u,paidtight(z,b,F));return sharpMemo[key]=u;}
 State solve(M z,int b,int F){auto ky=make_tuple(z,b,F);if(auto it=memo.find(ky);it!=memo.end())return it->second;
 int W=mass(z),n=cnt(z),h=term(z,b);State best{-1,h,h};if(n==1||b<=1||h>=(b-1)*W)return best;
 for(int w=1;w<=5;w++)if(F&bit(w)){int i=sep(z,w);if(i>=0)return memo[ky]={i,(b-1)*W,(b-1)*W};}
 int paid=(b-2)*W;
 if(paid>best.v)for(int w=1;w<=9;w++)if(!(F&bit(w))){int i=sep(z,w);if(i>=0){best.i=i;best.v=paid;break;}}
 vector<Cand>ds;for(int w=1;w<=5;w++)if(F&bit(w)){int ix=F^bit(w);for(int i:by[w]){int val=0,ub=0,nc=0;double e=0;for(M y:A[i].g)if(M t=y&z){++nc;val+=term(t,b-1);ub+=base(t,b-1,ix);e+=mass(t)*log2(cnt(t));}if(nc<=1)continue;if(val>best.v){best.v=val;best.i=i;}if(ub>best.v)ds.push_back({i,ub,e});}}
 sort(ds.begin(),ds.end(),[&](Cand&a,Cand&c){if(a.u!=c.u)return a.u>c.u;return a.sc<c.sc;});unordered_set<string>seen[6];for(auto q:ds){if(q.u<=best.v)break;auto&a=A[q.i];M cells[40];int m=0;for(M x:a.g)if(M t=x&z)cells[m++]=t;sort(cells,cells+m);if(!seen[a.w].emplace((char*)cells,m*sizeof(M)).second)continue;sort(cells,cells+m,[&](M x,M y){return cnt(x)>cnt(y);});
 int u=q.u,v=0,ix=F^bit(a.w),done=0;for(int j=0;j<m&&u>best.v;j++){M t=cells[j];State p=solve(t,b-1,ix);u+=p.u-base(t,b-1,ix);v+=p.v;done++;}
 if(done==m&&v>best.v)best.i=q.i,best.v=v;best.u=max(best.u,u);}
#ifdef PRICE_HIGH
 if(paidpack(z,b,F)>best.v){int prev=paidtight(z,b,F);if(prev>best.v){int ub=lowpack[0][b][F][cnt(z)]+lowpack[1][b][F][cnt(z&heavy)];
 auto tryPaid=[&](const vector<int>&set){for(int id:set){auto &q=A[id];if(F&bit(q.w))continue;int vu=0,v=0;for(M y:q.g)if(M t=z&y)vu+=base(t,b-2,F);if(vu<=best.v)continue;bool fin=true;for(M y:q.g)if(M t=z&y){auto sub=solve(t,b-2,F);v+=sub.v;vu+=sub.u-base(t,b-2,F);if(vu<=best.v){fin=false;break;}}
 if(fin&&v>best.v){best.i=id;best.v=v;}ub=max(ub,vu);}};tryPaid(shorts);tryPaid(longs);best.u=max(best.u,min(prev,ub));}}
#else
 if(paidpack(z,b,F)>best.v)best.u=max(best.u,paidtight(z,b,F));
#endif
 best.u=min(base(z,b,F),max(best.u,best.v));assert(best.v<=best.u);return memo[ky]=best;}
 // Every future query is evaluated only on subsets of the current real named board.
 State localSolve(M z,int b,int F){if(cnt(z)<=5)return solve(z,b,F);
 vector<int> saved[10],oldlong,oldshort;swap(longs,oldlong);swap(shorts,oldshort);
 for(int w=1;w<=9;w++){swap(by[w],saved[w]);unordered_set<string>seen;
 for(int i:saved[w]){auto&a=A[i];M x[40];int m=0;for(M g:a.g)if(M t=g&z)x[m++]=t;if(m<=1)continue;sort(x,x+m);string k((char*)x,m*sizeof(M));if(!seen.insert(k).second)continue;by[w].push_back(i);
 if(m>=K())(w<=5?shorts:longs).push_back(i);}stable_sort(by[w].begin(),by[w].end(),[&](int i,int j){return A[i].g.size()>A[j].g.size();});}
 auto ret=solve(z,b,F);for(int w=1;w<=9;w++)swap(by[w],saved[w]);swap(longs,oldlong);swap(shorts,oldshort);return ret;
 }
 void emit(ostream&o,M s,int b,int F,int idx){if(idx<0){o<<"null";return;}auto&a=A[idx];o<<"["<<a.k<<",\""<<a.word<<"\",[";int b2=b-2+!!(F&bit(a.w)),ix=F&~bit(a.w);bool f=0;for(M p:a.g)if(M y=s&p){auto it=memo.find(make_tuple(y,b2,ix));if(it==memo.end()||it->second.i<0)continue;if(f)o<<',';f=1;o<<"[\""<<T[lo(y)]<<"\",";emit(o,y,b2,ix,it->second.i);o<<"]";}o<<"]]";}
};
