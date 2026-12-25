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
 Prof profile(const vector<unsigned char>& v,bool emit=true){touched.clear();for(int i=0;i<n;i++){int k=v[i];if(!mass[k])touched.push_back(k);mass[k]+=w[i];head[k]=max(head[k],w[i]);}Prof p;for(int k:touched){p.emplace_back(max(0,4*head[k]-mass[k]),mass[k]);mass[k]=head[k]=0;}if(emit){maxK=max(maxK,(int)touched.size());count++;}sort(p.begin(),p.end());
 // Canonical payoff: slope increments grouped by exact threshold, discard always-submit bins into one constant.
 map<Fr,int,decltype([](Fr a,Fr b){return cmp(a,b)<0;})> threshold;
 int always=0;
 for(auto [h,w]:p){if(h>=2*w)always+=h;else threshold[frac(h,w)]+=w;}
 Prof z;if(always)z.emplace_back(always,0);for(auto [r,W]:threshold){int H=r.first*W/r.second;z.emplace_back(H,W);}
 if(emit)P.insert(z);return z;}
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
ll value(const Prof&p,Fr t){ll r=0;for(auto [h,w]:p)r+=max(ll(h)*t.second,ll(w)*t.first);return r;}
vector<Fr> breaks(const Prof&p){vector<Fr>x={{0,1},{2,1}};for(auto[h,w]:p)if(w&&h&&h<2*w)x.push_back(frac(h,w));return x;}
vector<pair<int,int>> lines(const Prof&p){vector<pair<int,int>>out;auto b=breaks(p);sort(b.begin(),b.end(),[](Fr a,Fr b){return cmp(a,b)<0;});b.erase(unique(b.begin(),b.end()),b.end());for(int j=0;j+1<(int)b.size();j++){Fr x=frac(b[j].first*b[j+1].second+b[j+1].first*b[j].second,2*b[j].second*b[j+1].second);int D=0,I=0;for(auto[h,w]:p){if(ll(h)*x.second>=ll(w)*x.first)I+=h;else D+=w;}out.emplace_back(D,I);}return out;}
struct Line{int D,I;Fr x;};
ll hv(const vector<Line>&H,Fr x){ll z=LLONG_MIN;for(auto h:H)z=max(z,ll(h.I)*x.second+ll(h.D)*x.first);return z;}
vector<Line> envelope(const set<Prof>&P){map<int,int>L;for(auto&p:P)for(auto[D,I]:lines(p)){auto a=L.emplace(D,I);a.first->second=max(a.first->second,I);}
 // walk next rational crossing instead of monotone convex stack
 Fr x={0,1};vector<Line>H;while(1){int best=-1,d=-1,i=-1;ll score=LLONG_MIN;for(auto[D,I]:L){ll s=ll(I)*x.second+ll(D)*x.first;if(s>score||(s==score&&D>d)){score=s;d=D;i=I;}}H.push_back({d,i,x});Fr nx={2,1};for(auto[D,I]:L)if(D>d){Fr t=frac(i-I,D-d);if(cmp(t,x)>0&&cmp(t,nx)<0)nx=t;}if(cmp(nx,{2,1})>=0)break;x=nx;}return H;}
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);for(int d=1;d<=9;d++){map<vector<int>,int>M;for(int x=0;x<(1<<(d-1));x++){vector<int>z;int run=0;for(int a=0;a<d;a++)if(x>>a&1)run++;else if(run)z.push_back(run),run=0;sort(z.begin(),z.end());rc[d][x]=M.emplace(z,M.size()).first->second;}}
 int id,m,n,g,c=0;while(cin>>id>>m>>n){vector<string>C(n);for(auto&s:C)cin>>s;State S(C,m);cin>>g;set<char>gates;vector<int> weights=S.w;sort(weights.rbegin(),weights.rend());vector<int> prefix{0};for(auto w:weights)prefix.push_back(prefix.back()+w);auto H=[&](int k){return prefix[min(n,k)];};
 S.shortAll();for(int i=0;i<g;i++){char op,kind;int K,cut;string word;cin>>op>>K>>kind>>word>>cut;auto v=S.literal(kind,word,cut);auto p=S.profile(v);assert(K<=S.maxK);for(auto t:breaks(p)){ll U=n<=K?3ll*S.W*t.second:max((4ll*H(K)-S.W)*t.second,t.first*S.W+(3*t.second-t.first)*H(K-1));if(value(p,t)<U){cerr<<"invalid gate "<<id<<" "<<op<<"\n";return 2;}}gates.insert(op);}
 if(!gates.count('Y'))S.freshY();if(!gates.count('G'))S.freshG();if(!gates.count('R'))S.freshR();if(!gates.count('L'))S.freshL();
 auto E=envelope(S.P);vector<bool> mandatory(E.size()-1,true);Fr regret={LLONG_MAX/8,1};vector<Fr> mid;
 for(int i=0;i<(int)E.size();i++){Fr a=E[i].x,b=i+1==(int)E.size()?Fr{2,1}:E[i+1].x;mid.push_back(frac(a.first*b.second+b.first*a.second,2*a.second*b.second));}
 for(auto&p:S.P){bool prev=false;for(int i=0;i<(int)mid.size();i++){bool now=value(p,mid[i])==hv(E,mid[i]);if(i&&prev&&now)mandatory[i-1]=false;prev=now;}Fr cost={0,1};for(auto t:breaks(p)){Fr gap=frac(hv(E,t)-value(p,t),t.second);if(cmp(gap,cost)>0)cost=gap;}if(cmp(cost,regret)<0)regret=cost;}
 cout<<id<<" "<<S.maxK<<" "<<regret.first<<"/"<<regret.second<<" "<<E.size();for(int i=0;i<(int)E.size();i++){auto l=E[i];cout<<" "<<l.D<<","<<l.I<<","<<l.x.first<<"/"<<l.x.second;if(i)cout<<","<<mandatory[i-1];}cout<<" | "<<S.count<<" "<<S.P.size();for(auto x:S.modeCount)cout<<" "<<x;cout<<"\n";
 if(++c%100==0)cerr<<c<<" "<<id<<" "<<S.count<<"\n";
 }
 cerr<<"DONE "<<c<<"\n";
}
