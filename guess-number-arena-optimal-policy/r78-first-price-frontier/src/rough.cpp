#include "hiindex.hpp"
constexpr int NO=-9999; B heavy;int mass(B x){return nn(x)+nn(meet(heavy,x));}
struct Res{int v[3]={NO,NO,NO};};using A=pair<int,string>;
Res allv(int v){return {v,v,v};}void upd(Res&x,Res y){for(int i=0;i<3;i++)x.v[i]=max(x.v[i],y.v[i]);}
Res sumR(const Res*r,int n){int base=0,bad=0;for(int i=0;i<n;i++)if(r[i].v[0]==NO)bad++;else base+=r[i].v[0];Res z{};if(bad>1)return z;
 if(!bad)z=allv(base);for(int i=0;i<n;i++){if(bad&&r[i].v[0]!=NO)continue;for(int j=1;j<=2;j++)if(r[i].v[j]!=NO)z.v[j]=max(z.v[j],base-max(0,r[i].v[0])+r[i].v[j]);}return z;}
Res stop(B c,int b){if(nn(c)==1)return allv(b*mass(c));if(nn(c)==2){int h=nn(meet(c,heavy)),m=(h>0?2:1),l=(h==2?2:1);return {NO,0,b*m-l};}return {};}
bool beaten(int up,Res b){return all_of(b.v,b.v+3,[&](int z){return up<=z;});}
map<pair<B,int>,Res> twoMemo,threeMemo;map<pair<B,int>,bool>mp;
bool pay(B g,int d){int n=nn(g);if(n<=12+d)return true;if(n>20+d)return false;
 auto key=make_pair(g,d);if(auto it=mp.find(key);it!=mp.end())return it->second;V I=list_ids(g),keys;for(int k=1;k<n;k++)for(int j=k;j<n;j++)keys.push_back(I[j]*(I[j]-1)/2+I[j-k]);
 int mx=lim[n-d];for(int j=0;j*64<mx;j++){ll a=~0ull,b=~0ull;if(mx-j*64<64)a=b=(1ull<<(mx-j*64))-1;for(int k:keys){ll x=bad[k][j];if(d)b=(b&~x)|a;a&=~x;if(!(d?b:a))break;}if(d?b:a)return mp[key]=true;}return mp[key]=false;}

Res two(B g,int f){int n=nn(g),W=mass(g);Res best=stop(g,2);if(n<=1)return best;int cap=0;for(int w:{1,2,3,5})if(f&bit(w))cap=max(cap,H[w]);if(n>cap+1)return best;
 auto key=make_pair(g,f);if(auto it=twoMemo.find(key);it!=twoMemo.end())return it->second;
 if(one(g,f)>=0)return twoMemo[key]=allv(W);
 for(int w:{1,2,3,5})if(f&bit(w))for(int a:cheap[w]){auto &o=D[a];if(o.h<n-1)break;int p=-1,q=-1;for(auto b:parts[a]){B t=meet(g,b);int l=nn(t);if(l==2&&p<0){p=mass(t);q=nn(meet(t,heavy))==2?2:1;}else if(l>1){p=-2;break;}}if(p<0)continue;best.v[1]=max(best.v[1],W-p);best.v[2]=max(best.v[2],W-2*q);if(best.v[1]>=W-2&&best.v[2]>=W-2)return twoMemo[key]=best;}
 return twoMemo[key]=best;}
map<B,Res>exactP;set<B>unknown;
Res three(B g,int f){int n=nn(g),W=mass(g);auto key=make_pair(g,f);if(auto it=threeMemo.find(key);it!=threeMemo.end())return it->second;
 Res best=stop(g,3);if(n<=1||n>25)return best;if(one(g,f)>=0)return threeMemo[key]=allv(2*W);
 for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),h=H[__builtin_ctz(ff)+1];assert(__builtin_popcount(ff)==1);
 for(int a:cheap[w]){if(D[a].h*h<n-1)break;B vs[8];int ct=0,bad=0,up=W;
 for(auto b:parts[a]){B t=meet(g,b);int l=nn(t);if(l>h+(1-bad)){bad=2;break;}if(l>h)bad++;if(l==1)up+=mass(t);if(l)vs[ct++]=t;}if(bad>1||beaten(up,best))continue;
 Res r[8];bad=0;for(int j=0;j<ct;j++){r[j]=two(vs[j],ff);if(r[j].v[0]==NO&&++bad>1)break;}if(bad<=1)upd(best,sumR(r,ct));}}
 if(!beaten(W,best)){if(exactP.count(g))upd(best,exactP.at(g));else {unknown.insert(g);if(pay(g,0))upd(best,allv(W));else if(pay(g,1))upd(best,Res{NO,W-2,W-2});}}
 return threeMemo[key]=best;}
Res paid4(B c,int F,const Lab&l,int hn,int cap,Res bb){B gr[32]{};int ct[32]{},w1[32]{},mx=0,bad=0,up=mass(c);for(int j=0;j<3;j++){auto t=c[j];while(t){int o=__builtin_ctzll(t),i=64*j+o,lab=l[i],wt=T[i].size()==7?2:1;gr[lab][j]|=1ull<<o;
 if(!ct[lab])up+=wt,w1[lab]=wt;else if(ct[lab]==1)up-=w1[lab];if(++ct[lab]>cap&&++bad>1)return {};mx=max(mx,lab);t&=t-1;}}if(beaten(up,bb))return {};
 Res r[32];int nn0=0;bad=0;for(int j=0;j<=mx;j++)if(ct[j]){r[nn0]=two(gr[j],F);if(r[nn0++].v[0]==NO&&++bad>1)return {};}return sumR(r,nn0);}
Res cheap4(B c,int f,Res best){int n=nn(c),W=mass(c);upd(best,stop(c,4));for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),cap=1;for(int t:{1,2,3,5})if(ff&bit(t))cap*=H[t];cap=max(20,min(24,cap));for(int a:cheap[w]){if(D[a].h*cap<n-1)break;int bad=0,up=2*W;B v[8];int ct=0;for(auto p:parts[a]){B g=meet(c,p);int l=nn(g);if(l>cap+(1-bad)){bad=2;break;}if(l>cap)bad++;if(l==1)up+=mass(g);if(l)v[ct++]=g;}if(bad>1||beaten(up,best))continue;
 Res rr[8];bad=0;for(int j=0;j<ct;j++){rr[j]=three(v[j],ff);if(rr[j].v[0]==NO&&++bad>1)break;}if(bad<=1)upd(best,sumR(rr,ct));}}return best;}
struct Row{B c;int F;Res base,upper;int ix;};vector<Row>R;map<pair<B,int>,int> ix;
int arb(int n,int W,int h,int r,int d){int S=NO;for(int s=0;s<=n;s++)if(s+(max(0,n-s-d)+h-1)/h<=r)S=max(S,W+s+min(s,W-n));return S;}
int main(){loadHi();assert(hi.size()==146700);for(int i:all)if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);
 ifstream e("work/exactP.tsv");B c;Res z;while(e>>hex>>c[0]>>c[1]>>c[2]>>dec>>z.v[0]>>z.v[1]>>z.v[2])exactP[c]=z;
 ifstream f("work/roots.tsv"),p("work/paid-cells.tsv"),pr("work/exact4.tsv");map<pair<B,int>,int> cm;int F,n,ok,k;string q;
 while(p>>F>>n>>hex>>c[0]>>c[1]>>c[2]>>dec>>ok){if(ok)p>>k>>q;cm[{c,F}]=ok;}
 map<pair<B,int>,Res> refin;while(pr>>F>>hex>>c[0]>>c[1]>>c[2]>>dec>>z.v[0]>>z.v[1]>>z.v[2])refin[{c,F}]=z;
 map<A,int> di;for(int w:{1,2,3,5})for(int a:cheap[w])di[{D[a].k,D[a].q}]=a;
 vector<pair<int,V>> roots;int w,term,j;while(f>>w>>k>>q>>term>>j>>n>>hex>>c[0]>>c[1]>>c[2]>>dec){F=23^bit(w);if(term==2||term==1&&!cm.at({c,F}))continue;
 int a=di.at({k,q});V ix0;for(B b:parts[a]){auto [it,nw]=ix.emplace(make_pair(b,F),R.size());if(nw)R.push_back({b,F,{},{},(int)R.size()});ix0.push_back(it->second);}roots.emplace_back(a,ix0);}
 ofstream out("work/rough.tsv");for(auto&r:R){int h=r.F&16?7:4,n0=nn(r.c),W=mass(r.c);Res best=stop(r.c,4);
 bool ban=cm.count({r.c,r.F})&&!cm.at({r.c,r.F});if(n0>1&&!ban){for(auto&o:hi)upd(best,paid4(r.c,r.F,o.l,o.h,h,best));}r.base=cheap4(r.c,r.F,best);r.upper=r.base;
 if(refin.count({r.c,r.F}))upd(r.upper,refin.at({r.c,r.F}));else if(!ban){for(int j=0;j<3;j++)r.upper.v[j]=max(r.upper.v[j],arb(n0,W,h,12,j>0));}
 out<<r.ix<<" "<<r.F<<" "<<n0<<" "<<W;for(auto x:r.c)out<<" "<<hex<<x;out<<dec;for(int x:best.v)out<<" "<<x;for(int x:r.base.v)out<<" "<<x;for(int x:r.upper.v)out<<" "<<x;out<<endl;}
 ofstream o("work/front.tsv");for(auto [a,vs]:roots){o<<D[a].k<<" "<<D[a].q;for(int t:{0,1}){Res s[8];for(int j=0;j<vs.size();j++)s[j]=(t?R[vs[j]].upper:R[vs[j]].base);for(int x:sumR(s,vs.size()).v)o<<" "<<x;}o<<" rows";for(int v:vs)o<<" "<<v;o<<endl;}
 ofstream u("work/obligations.tsv");for(B gg:unknown){u<<nn(gg);for(auto x:gg)u<<" "<<hex<<x;u<<dec<<"\n";}cout<<"rows "<<R.size()<<" roots "<<roots.size()<<" unknown pay3 cells "<<unknown.size()<<" cache2 "<<twoMemo.size()<<" cache3 "<<threeMemo.size()<<endl;}

