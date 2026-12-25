#include <bits/stdc++.h>
using namespace std; using A=array<int,3>; const int INF=1e8;
int wt(string s){int w[]={362880,40320,5040,720,120,24,6,2,1,1};return w[s.size()];}
vector<vector<int>> shapes; vector<int> shapeid(256);
void init(){map<vector<int>,int> idx;for(int mask=0;mask<256;mask++){vector<int> r;for(int i=0;i<8;){if(!(mask>>i&1)){i++;continue;}int j=i;while(j<8&&(mask>>j&1))j++;r.push_back(j-i);i=j;}sort(r.begin(),r.end());if(!idx.count(r)){idx[r]=shapes.size();shapes.push_back(r);}shapeid[mask]=idx[r];}}
int cost(int z,int b,int t){return t==0?max(0,z-b):t==1?max(0,b-z):abs(z-b);}
struct Line {int a,b,d,c;}; map<vector<int>,vector<Line>> cache;
int price(vector<int> cs,int K,int n,int rho,int B){sort(cs.begin(),cs.end());cs.resize(min({rho,n,(int)cs.size()}));K=min(K,n);vector<int> key=cs;key.insert(key.begin(),K);auto it=cache.find(key);if(it==cache.end()){vector<Line> lines;set<array<int,3>> seen;int D=max(1,K-1);vector<int> ys={2*D,K==1?2:K-2},u=cs;u.erase(unique(u.begin(),u.end()),u.end());auto add=[&](int a,int b,int d){if(a<0||b<0||d<=0)return;int g=gcd(gcd(a,b),d);a/=g;b/=g;d/=g;if(!seen.insert({a,b,d}).second)return;int c=0;for(int t:cs){int x=a+b*t;c+=max({0,2*d-x,K*(d-x)});}lines.push_back({a,b,d,c});};
add(0,0,1);for(int y:ys){add(y,0,D);for(int x:u)if(x)add(0,y,D*x);}for(int x:u)for(int z:u)if(x<z)for(int y:ys)for(int v:ys)add(y*z-v*x,v-y,D*(z-x));it=cache.emplace(key,move(lines)).first;}int best=INF;for(auto l:it->second)best=min(best,(l.a*n+l.b*B+l.c)/l.d);return best;}
vector<A> window(const vector<string>&T,int k){unordered_map<string,int> f;set<string>S={""};for(auto&t:T)for(int i=0;i<(int)t.size();i++)for(int l=1;l<=k&&i+l<=(int)t.size();l++){string p=t.substr(i,l);if(l<k)S.insert(p);else f[p]++;}
vector<string> ss(S.begin(),S.end());unordered_map<string,int> id;for(int i=0;i<(int)ss.size();i++)id[ss[i]]=i;
struct E{int to,b,x,y;};vector<vector<E>> E0(ss.size());int n=T.size();
for(int i=0;i<(int)ss.size();i++){set<array<int,4>> seen;for(char d='0';d<='9';d++){string v=ss[i]+d;int c=f.count(v)?f[v]:0,b=2*c>n,x=b?0:c,y=b?n-c:0;while(!id.count(v))v.erase(0,1);int to=id[v];if(seen.insert({to,b,x,y}).second)E0[i].push_back({to,b,x,y});}}
int q=11-k,sz=ss.size();vector<A> dp(sz*q,{-1,-1,-1}),ndp=dp;dp[0]={0,0,0};for(int i=0;i<9;i++){fill(ndp.begin(),ndp.end(),A{-1,-1,-1});for(int v=0;v<sz;v++)for(int h=0;h<q;h++){A z=dp[v*q+h];if(z[0]<0)continue;for(auto e:E0[v])if(h+e.b<q){A &w=ndp[e.to*q+h+e.b];w[0]=max(w[0],z[0]+e.x);w[1]=max(w[1],z[1]+e.y);w[2]=max(w[2],z[2]+e.x+e.y);}}dp.swap(ndp);}vector<A> r(q,{-1,-1,-1});for(int v=0;v<sz;v++)for(int h=0;h<q;h++)for(int a=0;a<3;a++)r[h][a]=max(r[h][a],dp[v*q+h][a]);return r;}
vector<A> pos(const vector<string>&T,int lo,int hi){int n=T.size();vector<A> r(1,{0,0,0});for(int j=lo;j<hi;j++){int ct[10]={};for(auto&t:T)if(j<(int)t.size())ct[t[j]-'0']++;vector<A> s(r.size()+1,{-1,-1,-1});for(int h=0;h<(int)r.size();h++)if(r[h][0]>=0)for(int c:ct){int b=2*c>n,x=b?0:c,y=b?n-c:0;A&w=s[h+b];w[0]=max(w[0],r[h][0]+x);w[1]=max(w[1],r[h][1]+y);w[2]=max(w[2],r[h][2]+x+y);}r.swap(s);}return r;}
vector<int> rb(const vector<string>&T,int K,int rho){int n=T.size();vector<vector<A>> M(10);for(int k=2;k<=9;k++)M[k]=window(T,k);vector<int> result;for(int ell=1;ell<=10;ell++){int L=ell==10?7:ell;int best=2*n;for(int k=2;k<=9;k++){int worst=-1;for(int b=0;b<(int)M[k].size();b++){if(M[k][b][0]<0||(k>L&&b))continue;int v=INF;for(int t=0;t<3;t++){vector<int> cs;for(auto&s:shapes){if(!s.empty()&&s.back()>=L)continue;if(ell==10&&s.size()==2&&s[0]+s[1]==7)continue;int z=0;for(int x:s)z+=max(0,x-k+2);cs.push_back(cost(z,b,t));}v=min(v,price(cs,K,n,rho,M[k][b][t]));}worst=max(worst,v);}if(worst>=0)best=min(best,worst);}result.push_back(best);}return result;}
vector<int> gb(const vector<string>&T,int K,vector<int>cuts){int n=T.size();vector<int> r;for(int c=1;c<=8;c++){auto P=pos(T,0,c),Q=pos(T,c,9);int v=-1;for(int i=0;i<(int)P.size();i++)if(P[i][0]>=0)for(int j=0;j<(int)Q.size();j++)if(Q[j][0]>=0){int best=2*n;for(int side=1;side<=3;side++)for(int t=0;t<3;t++){vector<int> cs;for(int x=0;x<=c;x++)for(int y=0;y<=9-c;y++)cs.push_back((side&1?cost(x,i,t):0)+(side&2?cost(y,j,t):0));int B=(side&1?P[i][t]:0)+(side&2?Q[j][t]:0);best=min(best,price(cs,K,n,cuts[c-1],B));}v=max(v,best);}r.push_back(v);}return r;}

using V=array<int,3>;
int hull(vector<V>v,int b,int ty,int K,int n,int rho){vector<pair<int,int>> rows;
for(auto&s:shapes){if(!s.empty()&&s.back()>=7)continue;if(s.size()==2&&s[0]+s[1]==7)continue;int x=0,y=0;for(int l:s){x+=l;y+=max(0,l-1);}rows.emplace_back(cost(x,b,ty),y);}
set<pair<int,int>> dirs;auto add=[&](int A,int B){int d=gcd(abs(A),abs(B));if(!d)return;A/=d;B/=d;if(A<0)A=-A,B=-B;dirs.emplace(A,B);};
add(0,1);add(0,-1);add(1,0);for(int i=1;i<(int)v.size();i++)add(v[i][1]-v[i-1][1],v[i-1][0]-v[i][0]);
for(auto [p,q]:rows)for(auto [x,y]:rows)if(q!=y)add(q-y,x-p);
int best=INF;for(auto [A,B]:dirs){int quota=-INF,lo=INF;for(auto x:v)quota=max(quota,A*x[0]+B*x[1]);vector<int> cs;for(auto [p,q]:rows){cs.push_back(A*p+B*q);lo=min(lo,cs.back());}for(int &x:cs)x-=lo;best=min(best,price(cs,K,n,rho,quota-n*lo));}
return best;}
using Q=array<int,3>;
struct Proto{
 vector<unordered_set<int>> D;int N;int e[10][10]{};int p[10][10]{};
 Proto(vector<unordered_set<int>> d,vector<string>T):D(move(d)),N(T.size()){for(auto&t:T)for(int i=1;i<int(t.size());i++)e[t[i-1]-'0'][t[i]-'0']++;for(int i=0;i<10;i++)for(int j=0;j<10;j++)p[i][j]=2*e[i][j]>N;}
 // DP through actual present strings with absence absorbing, generated from the shared center outward.
 vector<vector<Q>> oriented(bool left){vector<vector<Q>> all(8);unordered_map<int,Q> actual;for(int c=0;c<10;c++)actual[c]={0,0,0};vector<Q> absent(10,{-1,-1,-1});int power=10;for(int len=1;len<=7;len++,power*=10){
 vector<Q> next((1<<len)*10,Q{-1,-1,-1});unordered_map<int,Q> exact;
 auto push=[&](int c,int d,int mask,Q val,int word,bool present){int x=left?c:d,y=left?d:c;int k=p[x][y],m=left?mask|(k<<(len-1)):((mask<<1)|k);Q got;int ex=k?0:e[x][y],mi=k?N-e[x][y]:0;got={val[0]+ex,val[1]+mi,val[2]+ex+mi};if(present){int nw=left?word*10+d:d*power+word;if(D[len+1].count(nw)){exact[nw]=got;return;}}
 Q&z=next[m*10+d];for(int u=0;u<3;u++)z[u]=max(z[u],got[u]);};
 for(int m=0;m<(1<<(len-1));m++)for(int c=0;c<10;c++){auto q=absent[m*10+c];if(q[0]>=0)for(int d=0;d<10;d++)push(c,d,m,q,0,false);}
 for(auto [word,val]:actual){int mask=0,ds[9],x=word;for(int k=len-1;k>=0;k--){ds[k]=x%10;x/=10;}for(int k=1;k<len;k++)if(p[ds[k-1]][ds[k]])mask|=1<<(k-1);
 int c=left?ds[len-1]:ds[0];for(int d=0;d<10;d++)push(c,d,mask,val,word,true);}
 all[len]=next;absent=move(next);actual=move(exact);}
 return all;}
};
int main(){init();int j,n,K,rho,nt,ue,oe,ae,se;long long cases=0,tiers=0,checks=0,centers=0,prices=0,stricts=0;while(cin>>j>>n>>K>>rho>>nt>>ue>>oe>>ae>>se){vector<string>T(n);for(auto&s:T)cin>>s;vector<unordered_set<int>>D(10);for(auto&t:T)for(int k=1;k<=9;k++)for(int p=0;p+k<=int(t.size());p++)D[k].insert(stoi(t.substr(p,k)));int total=0,old=0,alone=0,strict=0;
 for(int z=0;z<nt;z++){int W,delta,N,ev,eo,ea,st,ce,pr,sc,base;cin>>W>>delta>>N>>ev>>eo>>ea>>st>>ce>>pr>>sc>>base;int es[7][4];for(auto &r:es)for(int&x:r)cin>>x;
 vector<int>HB(9,INF);for(int ty=0;ty<3;ty++)for(int b=0;b<9;b++){int v;cin>>v;vector<V>vs(v);for(auto&x:vs)cin>>x[0]>>x[1]>>x[2];if(v)HB[b]=min(HB[b],hull(vs,b,ty,K,N,rho));}
 vector<string>U;for(auto&t:T)if(wt(t)>=W)U.push_back(t);assert(U.size()==size_t(N));Proto p(D,U);auto L=p.oriented(true),R=p.oriented(false);int cv=-1,sv=-1,ov=-1,st0=0,ce0=0,pr0=0,sc0=0;
 for(int s=1;s<=7;s++){int lm=(1<<s)-1,rm=255^lm,count=0,peak=-1,raw=-1;
 for(int d=0;d<256;d++){auto&l=L[s];auto&r=R[8-s];int a=d&lm,b=d>>s;vector<int> cc;for(int c=0;c<10;c++)if(l[a*10+c][0]>=0&&r[b*10+c][0]>=0)cc.push_back(c);if(cc.empty())continue;count++;ce0+=cc.size();int best=2*N;
 for(int x=0;x<4;x++)for(int y=0;y<4;y++)if(x||y){int quota=-1;for(int c:cc)quota=max(quota,(x?l[a*10+c][x-1]:0)+(y?r[b*10+c][y-1]:0));vector<int> v(shapes.size(),INF);for(int mask=0;mask<256;mask++)if((mask&lm)!=lm&&(mask&rm)!=rm){int plus=mask&~d,minus=d&~mask;int cost=__builtin_popcount((x&1?plus&lm:0)|(x&2?minus&lm:0)|(y&1?plus&rm:0)|(y&2?minus&rm:0));v[shapeid[mask]]=min(v[shapeid[mask]],cost);}v.erase(remove(v.begin(),v.end(),INF),v.end());best=min(best,price(v,K,N,rho,quota));pr0++;}
 int ob=min(HB[__builtin_popcount(unsigned(d))],base);int value=min(best,ob);peak=max(peak,value);raw=max(raw,best);ov=max(ov,ob);sc0+=best<ob;st0++;}
 if(es[s-1][0]!=s||es[s-1][1]!=count||es[s-1][2]!=peak||es[s-1][3]!=raw){cerr<<"split "<<j<<" "<<z<<" "<<s<<" got "<<count<<" "<<peak<<" "<<raw<<" want "<<es[s-1][1]<<" "<<es[s-1][2]<<" "<<es[s-1][3]<<endl;return 1;}cv=max(cv,peak);sv=max(sv,raw);}
 if(cv!=ev||ov!=eo||sv!=ea||st0!=st||ce0!=ce||pr0!=pr||sc0!=sc){cerr<<"tier "<<j<<" "<<z<<" "<<cv<<" "<<ev<<" "<<ov<<" "<<eo<<" "<<sv<<" "<<ea<<" "<<st0<<" "<<st<<" "<<ce0<<" "<<ce<<" "<<pr0<<" "<<pr<<" "<<sc0<<" "<<sc<<endl;return 2;}total+=delta*cv;old+=delta*ov;alone+=delta*sv;strict+=sc0;tiers++;checks+=st0;centers+=ce0;prices+=pr0;stricts+=sc0;}
 if(total!=ue||old!=oe||alone!=ae||strict!=se){cerr<<"case "<<j<<endl;return 3;}cases++;if(cases%100==0)cout<<cases<<" "<<tiers<<" "<<checks<<" "<<centers<<" "<<prices<<" "<<stricts<<endl;}
 cout<<"FULL "<<cases<<" "<<tiers<<" "<<checks<<" "<<centers<<" "<<prices<<" "<<stricts<<endl;}
