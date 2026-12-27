#include <bits/stdc++.h>
using namespace std;
using ull=uint64_t;
struct E{ull lo=0,hi=0;bool operator==(const E&)const=default;};
struct Hash{size_t operator()(E e)const{return e.lo^(e.hi*0x9e3779b97f4a7c15ull);}};
struct Job{int id,n,k;vector<string>C;vector<tuple<char,string,int>>Q;};
using A=array<uint16_t,13>;
ull part(A a,int n){int id[1024];fill(begin(id),end(id),-1);ull t=0;for(int i=0;i<n;i++){if(id[a[i]]<0)id[a[i]]=i;t|=ull(id[a[i]])<<(i*4);}return t;}
E edges(ull t,int n){E e;int k=0;for(int i=0;i<n;i++)for(int j=0;j<i;j++,k++)if(((t>>(i*4))&15)==((t>>(j*4))&15)){if(k<64)e.lo|=1ull<<k;else e.hi|=1ull<<(k-64);}return e;}
int lcs(string a,string b){int d[10]{};for(char x:a){int p=0;for(int j=1;j<=(int)b.size();j++){int o=d[j];d[j]=max({o,d[j-1],p+(x==b[j-1])});p=o;}}return d[b.size()];}
int rlab[256];
A lit(Job &j,char op,string w,int cut){A a{};for(int i=0;i<j.n;i++){auto& t=j.C[i];int v=0;if(op=='Y')for(char c:w)v+=t.find(c)!=string::npos;else if(op=='L')v=lcs(w,t);else if(op=='G'){for(int k=0;k<(int)t.size()&&k<9;k++)if(w[k]==t[k])v+=k<cut?1:16;}else if(op=='R'){int x=0;for(int k=0;k<8;k++)if(t.find(w.substr(k,2))!=string::npos)x|=1<<k;v=rlab[x];}a[i]=v;}return a;}
struct AH{size_t operator()(A const&a)const{ull x=0;for(auto v:a)x=x*11995408973635179863ull+v;return x;}};
void run(Job j){int n=j.n;vector<E>front;unordered_set<ull> fparts,raw;vector<vector<int>>bucket(n*(n-1)/2);int zero=-1;for(auto [op,w,c]:j.Q){ull p=part(lit(j,op,w,c),n);if(!fparts.insert(p).second)throw runtime_error("dup stored partition");E e=edges(p,n);int best=-1;size_t len=SIZE_MAX;for(int k=0;k<(int)bucket.size();k++)if(k<64?((e.lo>>k)&1):((e.hi>>(k-64))&1)){if(bucket[k].size()<len){best=k;len=bucket[k].size();}}if(best<0)zero=front.size();else bucket[best].push_back(front.size());front.push_back(e);}
auto cover=[&](E e,int exclude=-1){if(zero>=0&&zero!=exclude)return true;auto chk=[&](int a){for(int i:bucket[a])if(i!=exclude&&!(front[i].lo&~e.lo)&&!(front[i].hi&~e.hi))return true;return false;};for(ull x=e.lo;x;x&=x-1)if(chk(__builtin_ctzll(x)))return true;for(ull x=e.hi;x;x&=x-1)if(chk(64+__builtin_ctzll(x)))return true;return false;};
for(int i=0;i<(int)front.size();i++)if(cover(front[i],i))throw runtime_error("not antichain");
long long calls=0;auto check=[&](A a){calls++;ull p=part(a,n);if(raw.insert(p).second&&!cover(edges(p,n)))throw runtime_error("missing partition");};
auto progress=[&](char c){cout<<j.id<<" "<<c<<" calls "<<calls<<" distinct "<<raw.size()<<" stored "<<front.size()<<" PASS"<<endl;};
function<void(string,int)>ywalk=[&](string w,int d){if(w.size()==9){check(lit(j,'Y',w,0));return;}for(int k=d;k<10;k++)ywalk(w+char('0'+k),k);};ywalk("",0);progress('Y');
auto gh=[&](int a,int b){unordered_set<A,AH> S;S.insert(A{});for(int k=a;k<b;k++){vector<A> cols;for(int d=0;d<10;d++){A u{};for(int i=0;i<n;i++)u[i]=k<(int)j.C[i].size()&&j.C[i][k]=='0'+d;cols.push_back(u);}unordered_set<A,AH>Z;for(auto u:S)for(auto v:cols){A w{};for(int i=0;i<n;i++)w[i]=u[i]+v[i];Z.insert(w);}S=move(Z);}return vector<A>(S.begin(),S.end());};
for(int c=1;c<9;c++){auto L=gh(0,c),R=gh(c,9);for(auto l:L)for(auto r:R){A a{};for(int i=0;i<n;i++)a[i]=l[i]+16*r[i];check(a);}}progress('G');
uint16_t pair[100]{};for(int i=0;i<n;i++)for(int k=1;k<(int)j.C[i].size();k++)pair[(j.C[i][k-1]-'0')*10+j.C[i][k]-'0']|=1<<i;
auto rh=[&](int c,bool right){unordered_set<A,AH>S;for(int i=0;i<10000;i++){int x=i;int d[5];d[right?0:4]=c;for(int k=0;k<4;k++){d[right?4-k:3-k]=x%10;x/=10;}A a{};for(int k=0;k<4;k++){int z=pair[d[k]*10+d[k+1]];for(int t=0;t<n;t++)a[t]|=((z>>t)&1)<<k;}S.insert(a);}return vector<A>(S.begin(),S.end());};
for(int c=0;c<10;c++){auto L=rh(c,false),R=rh(c,true);for(auto l:L)for(auto r:R){A a{};for(int i=0;i<n;i++)a[i]=rlab[l[i]|(r[i]<<4)];check(a);}}progress('R');
int symbol[2][13][10]{};for(int i=0;i<n;i++)for(int k=0;k<(int)j.C[i].size();k++){int c=j.C[i][k]-'0';symbol[0][i][c]|=1<<k;symbol[1][i][c]|=1<<(j.C[i].size()-1-k);}
auto lh=[&](int rev,int len){unordered_set<A,AH>S;S.insert(A{});for(int k=0;k<len;k++){unordered_set<A,AH>T;for(auto a:S)for(int c=0;c<10;c++){A b{};for(int i=0;i<n;i++){unsigned x=a[i]|symbol[rev][i][c],y=(a[i]<<1)|1;b[i]=x&~(x-y);}T.insert(b);}S=move(T);}return vector<A>(S.begin(),S.end());};
static uint8_t score[10][512][512];for(int len=1;len<=9;len++)for(int a=0;a<(1<<len);a++)for(int b=0;b<(1<<len);b++){int v=0;for(int k=0;k<=len;k++)v=max(v,__builtin_popcount(a&((1<<k)-1))+__builtin_popcount(b&((1<<(len-k))-1)));score[len][a][b]=v;}
auto L=lh(0,4),R=lh(1,5);cout<<j.id<<" L raw halves "<<L.size()<<" "<<R.size()<<endl;
for(auto l:L)for(auto r:R){A a{};for(int i=0;i<n;i++)a[i]=score[j.C[i].size()][l[i]][r[i]];check(a);}progress('L');
for(auto p:fparts)if(!raw.count(p))throw runtime_error("stored not in raw");cout<<j.id<<" exhaustive all four modes, antichain, literal verified PASS"<<endl;}
int main(){map<vector<int>,int>M;for(int x=0;x<256;x++){vector<int>a;for(int k=1;k<=8;k++){int c=0;for(int i=0;i+k<=8;i++)c+=((x>>i)&((1<<k)-1))==((1<<k)-1);a.push_back(c);}if(!M.count(a))M[a]=M.size();rlab[x]=M[a];}vector<Job>J;int id,n,k;while(cin>>id>>n>>k){Job j{id,n,k,{}, {}};for(int i=0;i<n;i++){string s;cin>>s;j.C.push_back(s);}for(int i=0;i<k;i++){char o;string w;int c;cin>>o>>w>>c;j.Q.emplace_back(o,w,c);}J.push_back(j);}for(auto j:J)run(j);}
