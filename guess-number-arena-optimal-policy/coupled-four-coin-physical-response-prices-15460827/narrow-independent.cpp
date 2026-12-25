#include <bits/stdc++.h>
using namespace std;
using ll=long long;
using Fr=pair<ll,ll>;
Fr frac(ll a,ll b=1){if(b<0)a=-a,b=-b;ll g=gcd(abs(a),b);return{a/g,b/g};}
int cmp(Fr a,Fr b){ll z=a.first*b.second-b.first*a.second;return(z>0)-(z<0);}
using Prof=vector<pair<int,int>>;
int wt[]={362880,40320,5040,720,120,24,6,2,1,1};
int pc(int x){return __builtin_popcount((unsigned)x);}
int rc[10][256];
struct State{
 vector<string>C;int n,m,W;vector<int>w;vector<char> digits;
 set<Prof> P;int maxK=0;ll count=0;array<ll,4>modeCount{};
 vector<int> mass,head,touched;
 State(vector<string>c,int m):C(move(c)),n(C.size()),m(m){bool used[10]{};W=0;for(auto&s:C){for(char d:s)used[d-'0']=true;w.push_back(wt[s.size()]);W+=w.back();}for(int i=0;i<10;i++)if(used[i])digits.push_back('0'+i);for(int i=0;i<10;i++)if(!used[i]){digits.push_back('0'+i);break;}mass.resize(128);head.resize(128);}
 vector<vector<unsigned>> cheap[2];unordered_map<unsigned,pair<int,int>> massmemo;unordered_map<unsigned,int> memo[3];int goal=0,best=0;
 vector<unsigned> partition(const vector<unsigned char>&v){unsigned a[128]{};for(int i=0;i<n;i++)a[v[i]]|=1u<<i;vector<unsigned> r;for(unsigned x:a)if(x)r.push_back(x);sort(r.begin(),r.end());return r;}
 pair<int,int> mh(unsigned x){auto it=massmemo.find(x);if(it!=massmemo.end())return it->second;int W=0,h=0;for(unsigned y=x;y;y&=y-1){int i=__builtin_ctz(y);W+=w[i];h=max(h,w[i]);}return massmemo[x]={W,h};}
 int stop(unsigned x,int b){auto [W,h]=mh(x);return max(0,(b+1)*h-W);}
 int last(unsigned x,int g){auto it=memo[g].find(x);if(it!=memo[g].end())return it->second;auto [W,h]=mh(x);int v=stop(x,2);if(v<W)for(auto&p:cheap[g]){int s=0;for(unsigned a:p)s+=stop(a&x,1);v=max(v,s);if(v>=W)break;}return memo[g][x]=v;}
 int mid(unsigned x){auto it=memo[2].find(x);if(it!=memo[2].end())return it->second;auto [W,h]=mh(x);int v=max(W,stop(x,3));if(v<2*W)for(int g=0;g<2;g++){for(auto&p:cheap[g]){int s=0;for(unsigned a:p)if(a&x)s+=last(a&x,g^1);v=max(v,s);if(v>=2*W)break;}if(v>=2*W)break;}return memo[2][x]=v;}
 void cheapAll(){set<vector<unsigned>> sets[2];for(char a='0';a<='9';a++){string q(1,a);for(char op:string("GY"))sets[0].insert(partition(literal(op,q,0)));for(char b='0';b<='9';b++){q=string{a,b};for(char op:string("GYRL"))sets[1].insert(partition(literal(op,q,op=='G')));}}for(int g=0;g<2;g++)cheap[g]={sets[g].begin(),sets[g].end()};}
 void profile(const vector<unsigned char>&v,bool emit=true){auto p=partition(v);count++;int s=0;for(unsigned x:p){auto [W,h]=mh(x);s+=max(2*W,stop(x,3));}if(s<=goal)return;int u=0;for(unsigned x:p)u+=mid(x);best=max(best,u);if(u>goal){cerr<<"counter "<<u<<" "<<goal<<"\n";exit(2);}}
 int lcs(const string&q,const string&t){int a[10]{};for(char c:q){int p=0;for(int i=1;i<=(int)t.size();i++){int old=a[i];a[i]=max({a[i],a[i-1],p+(t[i-1]==c)});p=old;}}return a[t.size()];}
 vector<unsigned char> literal(char op,const string&q,int cut){vector<unsigned char>v(n);int d=q.size();for(int i=0;i<n;i++){
 auto&t=C[i];int val=0;if(op=='Y'){for(char c:q)val+=t.find(c)!=string::npos;}
 else if(op=='G'){int a=0,b=0;for(int j=0;j<d&&j<(int)t.size();j++)if(q[j]==t[j]){if(j<cut)a++;else b++;}val=10*a+b;}
 else if(op=='L')val=lcs(q,t);else{int mask=0;for(int k=0;k<d-1;k++)if(t.find(q.substr(k,2))!=string::npos)mask|=1<<k;val=rc[d][mask];}v[i]=val;}return v;}
 void shortAll(){for(char a='0';a<='9';a++){string q(1,a);for(char op:string("GY"))profile(literal(op,q,0));for(char b='0';b<='9';b++){q=string{a,b};for(char op:string("GYRL"))profile(literal(op,q,op=='G'));}}}
 void freshY(){// distinct membership columns, actual multisets
 map<string,char>rep;for(char d:digits){string key;for(auto&t:C)key+=char(t.find(d)!=string::npos);rep.emplace(key,d);}vector<char> ds;for(auto [k,d]:rep)ds.push_back(d);string q;
 function<void(int)>go=[&](int j){if((int)q.size()==m){profile(literal('Y',q,0));modeCount[0]++;return;}for(int k=j;k<(int)ds.size();k++){q+=ds[k];go(k);q.pop_back();}};go(0);}
 vector<string> ghalf(int l,int r){unordered_set<string>A;A.insert(string(n,0));for(int pos=l;pos<r;pos++){unordered_set<string> cols;for(char d:digits){string z(n,0);for(int i=0;i<n;i++)z[i]=pos<(int)C[i].size()&&C[i][pos]==d;cols.insert(z);}unordered_set<string>B;for(auto&s:A)for(auto&z:cols){string p(n,0);for(int i=0;i<n;i++)p[i]=s[i]+z[i];B.insert(move(p));}A=move(B);}
 unordered_set<string>parts;for(auto&s:A){int seen[10];fill(seen,seen+10,-1);int k=0;string p(n,0);for(int i=0;i<n;i++){int z=s[i];if(seen[z]<0)seen[z]=k++;p[i]=seen[z];}parts.insert(move(p));}return vector<string>(parts.begin(),parts.end());}
 void freshG(){vector<unsigned char> v(n);for(int cut=1;cut<m;cut++){auto L=ghalf(0,cut),R=ghalf(cut,m);for(auto&a:L)for(auto&b:R){for(int i=0;i<n;i++)v[i]=10*a[i]+b[i];profile(v);modeCount[3]++;}}}
 vector<string> rhalf(char center,int len,bool left,vector<string>&edges){set<pair<char,string>>A;A.emplace(center,string(n,0));for(int h=0;h<len;h++){set<pair<char,string>>B;for(auto &[e,x]:A)for(char d:digits){auto&z=edges[(left?d-'0':e-'0')*10+(left?e-'0':d-'0')];string p(n,0);for(int i=0;i<n;i++)p[i]=left?(x[i]<<1)|z[i]:x[i]|(z[i]<<h);B.emplace(h+1==len?'0':d,move(p));}A=move(B);}vector<string>ans;for(auto&[d,x]:A)ans.push_back(x);return ans;}
 void freshR(){vector<string>edges(100,string(n,0));for(int a=0;a<100;a++){string e{char('0'+a/10),char('0'+a%10)};for(int i=0;i<n;i++)edges[a][i]=C[i].find(e)!=string::npos;}vector<unsigned char>v(n);int l=(m-1)/2,r=m-1-l;
 for(char c:digits){auto L=rhalf(c,l,true,edges),R=rhalf(c,r,false,edges);for(auto&a:L)for(auto&b:R){for(int i=0;i<n;i++)v[i]=rc[m][a[i]|(b[i]<<l)];profile(v);modeCount[2]++;}}}
 vector<vector<uint16_t>> lhalf(int k,bool rev){vector<string>T=C;if(rev)for(auto&t:T)reverse(t.begin(),t.end());set<vector<uint16_t>>A;A.insert(vector<uint16_t>(n,0));
 for(int j=0;j<k;j++){set<vector<uint16_t>>B;for(auto&v:A)for(char d:digits){vector<uint16_t> p(n);for(int i=0;i<n;i++){// ordinary scalar prefix row, encoded differences only for storage
 int last=0,old=0,prevNew=0,z=0;for(int t=0;t<(int)T[i].size();t++){int prevOld=old;old+=(v[i]>>t)&1;int now=max({prevNew,old,prevOld+(T[i][t]==d)});z|=(now-prevNew)<<t;prevNew=now;}p[i]=z;}B.insert(move(p));}A=move(B);}return vector<vector<uint16_t>>(A.begin(),A.end());}
 void freshL(){auto A=lhalf(m/2,false),B=lhalf(m-m/2,true);vector<unsigned char>v(n);static vector<unsigned char> lookup[10];if(lookup[1].empty())for(int t=1;t<=9;t++){lookup[t].resize(1<<18);for(int a=0;a<(1<<t);a++)for(int b=0;b<(1<<t);b++){int z=0;for(int k=0;k<=t;k++)z=max(z,pc(a&((1<<k)-1))+pc(b&((1<<(t-k))-1)));lookup[t][(a<<9)|b]=z;}}for(auto&a:A)for(auto&b:B){for(int i=0;i<n;i++)v[i]=lookup[C[i].size()][a[i]<<9|b[i]];profile(v);modeCount[1]++;}}
};
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);for(int d=1;d<=9;d++){map<vector<int>,int>M;for(int x=0;x<(1<<(d-1));x++){vector<int>z;int run=0;for(int a=0;a<d;a++)if(x>>a&1)run++;else if(run)z.push_back(run),run=0;sort(z.begin(),z.end());rc[d][x]=M.emplace(z,M.size()).first->second;}}int j,m,n,goal,c=0;long long count=0;while(cin>>j>>m>>n){vector<string>C(n);for(auto&s:C)cin>>s;cin>>goal;vector<int>cap(4);for(int&x:cap)cin>>x;State S(C,m);S.goal=goal;S.cheapAll();if(cap[0]>goal)S.freshY();if(cap[1]>goal)S.freshL();if(cap[2]>goal)S.freshR();if(cap[3]>goal)S.freshG();count+=S.count;if(++c%20==0)cerr<<c<<" "<<j<<" "<<count<<"\n";}cout<<c<<" "<<count<<"\n";}
