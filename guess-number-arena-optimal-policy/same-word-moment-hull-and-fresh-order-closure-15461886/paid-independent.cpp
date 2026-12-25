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
 void profile(const vector<unsigned char>&v,bool emit=true){int mass[128]{},head[128]{},tot=0;for(int i=0;i<n;i++){int l=v[i];mass[l]+=w[i];head[l]=max(head[l],w[i]);}for(int i=0;i<128;i++)tot+=max(0,2*head[i]-mass[i]);best=max(best,tot);count++;if(tot>goal){cerr<<"counter paid "<<tot<<" "<<goal<<"\n";exit(2);}}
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
using U=uint32_t;
int code[10][256],num[10];
int pcH(int x){return __builtin_popcount((unsigned)x);}
void init(){for(int d=1;d<=9;d++){map<vector<int>,int>M;for(int x=0;x<(1<<(d-1));x++){vector<int>z;int run=0;for(int a=0;a<d;a++)if(x>>a&1)run++;else if(run)z.push_back(run),run=0;sort(z.begin(),z.end());auto it=M.emplace(z,M.size());code[d][x]=it.first->second;}num[d]=M.size();}}
struct Bank{U r[511]{};};
unordered_map<string,Bank> bank;
long long pairBuild=0,states=0;
const Bank& reach(string a,string t){string dict=a;for(char c:t)if(dict.find(c)==string::npos)dict+=c;string k=to_string(a.size())+":";for(char c:t)k+=char('0'+dict.find(c));auto pos=bank.find(k);if(pos!=bank.end())return pos->second;
string x;for(int j=0;j<(int)a.size();j++)x+=char('0'+j);string y=k.substr(k.find(':')+1);
int adj[4][10]{},dst[4][1024]{};
for(int i=0;i<10;i++)for(int j=0;j<10;j++){string e{char('0'+i),char('0'+j)};int z=(x.find(e)!=string::npos)+2*(y.find(e)!=string::npos);adj[z][i]|=1<<j;}
for(int z=0;z<4;z++)for(int s=1;s<1024;s++){int low=__builtin_ctz((unsigned)s);dst[z][s]=dst[z][s&(s-1)]|adj[z][low];}
Bank b;vector<uint16_t> prev(1,1023);b.r[0]=1;for(int dep=1;dep<=8;dep++){int len=1<<dep,prevLen=len/2;vector<uint16_t> now(len*len);
for(int A=0;A<prevLen;A++)for(int B=0;B<prevLen;B++){int p=prev[A*prevLen+B];if(!p)continue;states++;for(int z=0;z<4;z++){int s=dst[z][p];if(s)now[(A*2+(z&1))*len+B*2+(z>>1)]|=s;}}
for(int A=0;A<len;A++)for(int B=0;B<len;B++)if(now[A*len+B])b.r[len-1+A]|=1u<<code[dep+1][B];prev=move(now);}
pairBuild++;return bank.emplace(k,b).first->second;}
int lcs(const string&a,const string&b){int z[10]={};for(auto c:a){int pre=0;for(int i=1;i<=(int)b.size();i++){int old=z[i];z[i]=max({z[i],z[i-1],pre+(c==b[i-1])});pre=old;}}return z[b.size()];}
int matching(const vector<U>&Z){ // reverse orientation: reply vertices to worlds; exact alternating search
 U all=0;for(auto x:Z)all|=x;
 int n=Z.size(),M=pcH(all);if(M==0)return 0;
 vector<vector<int>> adj(32);for(int i=0;i<n;i++)for(U z=Z[i];z;z&=z-1)adj[__builtin_ctz(z)].push_back(i);
 vector<int> order;for(U a=all;a;a&=a-1)order.push_back(__builtin_ctz(a));
 sort(order.begin(),order.end(),[&](int a,int b){return adj[a].size()<adj[b].size();});
 vector<int> own(n,-1),visited(n,-1);int matched=0,stamp=0;
 function<bool(int)> dfs=[&](int r){for(int x:adj[r])if(visited[x]!=stamp){visited[x]=stamp;if(own[x]<0||dfs(own[x])){own[x]=r;return true;}}return false;};
 for(int r:order){++stamp;matched+=dfs(r);}return matched;}
vector<int> spectrum(const vector<string>&C,int d){
 int n=C.size(),anchor=0;for(int i=1;i<n;i++)if(C[i].size()>C[anchor].size())anchor=i;string a=C[anchor];int l=a.size();
 set<string> support;for(string t:C){sort(t.begin(),t.end());support.insert(t);}int Y=min(d+1,(int)support.size());
 vector<int> lc;vector<const Bank*> B;for(auto&t:C){lc.push_back(lcs(a,t));B.push_back(&reach(a,t));}vector<U>Z(n);
 int L=0,R=0,G=0;
 for(int h=0;h<=min(d,l);h++){for(int i=0;i<n;i++){int lo=max(0,h-l+lc[i]),hi=min({d,(int)C[i].size(),h+(int)C[i].size()-lc[i]});Z[i]=0;for(int v=lo;v<=hi;v++)Z[i]|=1u<<v;}L=max(L,matching(Z));}
 int off=(1<<(d-1))-1;
 for(int A=0;A<=off;A++)if(B[anchor]->r[off+A]){for(int i=0;i<n;i++)Z[i]=B[i]->r[off+A];R=max(R,matching(Z));if(R==min(n,num[d]))break;}
 vector<int> variable;for(int j=0;j<d;j++){char c=j<l?a[j]:'!';bool diff=false;for(auto&t:C)diff|=(j<(int)t.size()?t[j]:'!')!=c;if(diff)variable.push_back(j);}
 vector<int> cuts;
 for(int cut=1;cut<d;cut++){int K=0;for(int mask=0;mask<(1<<(int)variable.size());mask++){
 bool valid=true;for(int k=0;k<(int)variable.size();k++)if((mask>>k&1)&&variable[k]>=l)valid=false;if(!valid)continue;
 for(int i=0;i<n;i++){int f[2]{},o[2]{};for(int k=0;k<(int)variable.size();k++){int pos=variable[k],s=pos>=cut;char c=pos<l?a[pos]:'!',t=pos<(int)C[i].size()?C[i][pos]:'!';if(t=='!')continue;if(mask>>k&1)f[s]+=c==t;else o[s]+=c!=t;}
 Z[i]=0;for(int v=f[0];v<=f[0]+o[0];v++)for(int w=f[1];w<=f[1]+o[1];w++)Z[i]|=1u<<(v*(d-cut+1)+w);}
 K=max(K,matching(Z));if(K==min(n,(cut+1)*(d-cut+1)))break;}
 cuts.push_back(K);G=max(G,K);}
 vector<int> ans={Y,L,R,G};ans.insert(ans.end(),cuts.begin(),cuts.end());return ans;
}

int main(){ios::sync_with_stdio(false);cin.tie(nullptr);init();for(int d=1;d<=9;d++)for(int x=0;x<(1<<(d-1));x++)rc[d][x]=code[d][x];
int j,m,used,n,goal,floor,cut;string op,q;int states=0;ll count=0;while(cin>>j>>m>>used>>n>>goal>>floor){vector<int>K(4),U0(4);for(int&x:K)cin>>x;for(int&x:U0)cin>>x;cin>>op>>q>>cut;vector<string>T(n);for(auto&t:T)cin>>t;State S(T,9);S.goal=goal;
auto H=spectrum(T,9);assert(equal(K.begin(),K.end(),H.begin()));auto sw=S.w;sort(sw.rbegin(),sw.rend());int W=S.W;for(int k=0;k<4;k++){int a=0;if(n<=K[k])a=W;else{int s=accumulate(sw.begin(),sw.begin()+K[k],0);a=max(s-sw[K[k]-1],2*s-W);}assert(a==U0[k]);}
int M=(1016^(1<<m))|(1<<(int[]){1,2,m}[used]);if(op!="-"){assert(M&(1<<q.size()));S.profile(S.literal(op[0],q,cut));assert(S.best==goal);}else assert(goal==floor);
if(goal<W){
 for(int d=1;d<=2;d++)if(M&(1<<d)){for(int x=0;x<(d==1?10:100);x++){string q=to_string(x);q=string(d-q.size(),'0')+q;for(char op:string("YLRG"))S.profile(S.literal(op,q,op=='G'&&d==2?1:0));}}
 for(int d=3;d<=9;d++)if(M&(1<<d)&&U0[0]>goal){S.m=d;S.freshY();}
 // All paid widths >=3 are dominated by a width-9 query in R/L/G. For G each padding position must have a globally absent digit.
 for(int pos=3;pos<9;pos++){set<char>v;for(auto&t:T)if(pos<(int)t.size())v.insert(t[pos]);assert(v.size()<10);}S.m=9;
 if(U0[1]>goal)S.freshL();if(U0[2]>goal)S.freshR();if(U0[3]>goal)S.freshG();
}
count+=S.count;states++;cerr<<j<<" "<<used<<" "<<n<<" "<<goal<<" "<<S.best<<" "<<S.count<<endl;}
cout<<states<<" "<<count<<endl;}
