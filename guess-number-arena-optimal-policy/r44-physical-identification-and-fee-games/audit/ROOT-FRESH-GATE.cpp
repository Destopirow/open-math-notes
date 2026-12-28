#include <bits/stdc++.h>
using namespace std;
constexpr int MX=134;
using U=uint64_t;
int N,H,weight[MX],pw[10],R[10],v[256],lead[256],trail[256],crossv[9][9],th;
string t[MX]; bool E[10][10][MX];
using Tab=vector<vector<int>>;
map<tuple<int,int,int>,Tab> memo;
Tab &price(int b,int F,int k=0);
Tab &price(int b,int F,int k){
 auto key=make_tuple(b,F,k);if(memo.count(key))return memo.at(key);
 Tab z(N+1,vector<int>(H+1,-1000000));
 if(k>1){
  auto&A=price(b,F,k/2);auto&B=price(b,F,k-k/2);
  for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int a=0;a<=n;a++)for(int x=max(0,h-n+a);x<=min(a,h);x++)z[n][h]=max(z[n][h],A[a][x]+B[n-a][h-x]);
 }else if(k==1)return price(b,F,0);
 else{
  z[0][0]=0;
  for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(0,(b+1)*(1+(h>0))-n-h);
  if(b>=3){int r=1;for(int w=1;w<=9;w++)if(!(F&(1<<w)))r=max(r,R[w]);auto&A=price(b-2,F,r);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
  if(b>=2)for(int w=1;w<=9;w++)if(F&(1<<w)){auto&A=price(b-1,F^(1<<w),R[w]);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
 }
 return memo.emplace(key,move(z)).first->second;
}
int lcs(string a,string b){int d[10]{};for(char c:a){int prev=0;for(int j=1;j<=int(b.size());j++){int x=d[j];d[j]=max({d[j],d[j-1],prev+(c==b[j-1])});prev=x;}}return d[b.size()];}
int w,id,F,threshold;int match[10][MX],edge[10][10][MX],labels[256];int run[10][MX],lcsrow[10][MX],posh[10][MX],perm[MX];
const Tab* V;map<int,U> hist;set<string>gate;int maxrank[4]{};U phys[4]{};
string norm(const int*q){int re[128];fill(re,re+128,-1);int r=0;string s(N,'\0');for(int i=0;i<N;i++){int a=q[i];if(re[a]<0)re[a]=r++;s[i]=re[a];}return s;}
void record(const int*q,U mul,int lane){
 int n[128]{},h[128]{};for(int i=0;i<N;i++){n[q[i]]++;h[q[i]]+=weight[i]-1;}
 int val=0,rank=0;for(int j=0;j<128;j++)if(n[j]){val+=(*V)[n[j]][h[j]];rank++;}
 hist[val]+=mul;phys[lane]+=mul;maxrank[lane]=max(maxrank[lane],rank);
 if(val>=threshold)gate.insert(norm(q));
}
void LR(int j,int prev,bool oriented){
 if(j==w){
  int l[MX],r[MX];for(int i=0;i<N;i++){l[i]=__builtin_popcount((unsigned)lcsrow[j][i]);r[i]=labels[run[j][i]];}
  record(l,oriented?2:1,1);record(r,oriented?2:1,2);return;
 }
 for(int d=0;d<10;d++){if(!oriented&&d==2)continue;for(int i=0;i<N;i++){unsigned a=lcsrow[j][i],x=a|match[d][i],y=a*2+1;lcsrow[j+1][i]=x&~(x-y);run[j+1][i]=run[j][i]|(j? edge[prev][d][i]<<(j-1):0);}LR(j+1,d,oriented||d==1);}
}
void yellow(int d,int rem,U mul,int*counts){
 if(d==9){counts[9]=rem;int a[MX]{};for(int i=0;i<N;i++)for(int j=0;j<10;j++)a[i]+=counts[j]*(t[i].find(char(48+j))!=string::npos);record(a,mul,0);return;}
 U c=1;for(int k=0;k<=rem;k++){counts[d]=k;yellow(d+1,rem-k,mul*c,counts);c=c*(rem-k)/(k+1);}
}
struct Option{array<unsigned char,MX>h;int mult;};vector<Option>opts[9];array<unsigned char,MX>sum[10]{};
void green(int j,U mul){
 if(j==w){for(int c=w==1?0:1;c<(w==1?1:w);c++){int a[MX];for(int i=0;i<N;i++)a[i]=10*sum[c][i]+sum[w][i]-sum[c][i];record(a,mul,3);}return;}
 for(auto&o:opts[j]){for(int i=0;i<N;i++)sum[j+1][i]=sum[j][i]+o.h[i];green(j+1,mul*o.mult);}
}
string query(int q,int m){
 string s=to_string(q);s=string(w-s.size(),'0')+s;int a[MX]{};
 for(int i=0;i<N;i++){if(m==0){for(char c:s)a[i]+=t[i].find(c)!=string::npos;}else if(m==1)a[i]=lcs(s,t[i]);else if(m==2){int b=0;for(int j=1;j<w;j++)b|=edge[s[j-1]-48][s[j]-48][i]<<(j-1);a[i]=labels[b];}else{int cut=w==1?0:m-2;for(int j=0;j<w;j++)if(j<int(t[i].size())&&t[i][j]==s[j])a[i]+=j<cut?10:1;}}
 return norm(a);
}
int main(int ac,char**av){
 id=atoi(av[1]);threshold=atoi(av[2]);
 while(cin>>t[N]>>weight[N]){H+=weight[N]-1;N++;if(N==MX)break;}
 assert(N==134||N==105);pw[0]=1;for(int i=1;i<=9;i++)pw[i]=pw[i-1]*10;
 int rs[]={0,2,3,4,5,7,11,(N==134?12:14),16,(N==134?18:20)};copy(rs,rs+10,R);
 for(int x=0;x<256;x++)for(int len=1;len<=8;len++)for(int j=0;j<=8-len;j++)if(((x>>j)&((1<<len)-1))==((1<<len)-1))v[x]+=pw[len-1];
 for(int i=0;i<N;i++){
  auto q=t[i];for(char&c:q){if(c=='1')c='2';else if(c=='2')c='1';}
  int j=find(t,t+N,q)-t;assert(j<N&&weight[i]==weight[j]);perm[i]=j;
  for(int a=0;a<10;a++){for(int j=0;j<int(t[i].size());j++)if(t[i][j]==48+a)match[a][i]|=1<<j;for(int b=0;b<10;b++)edge[a][b][i]=t[i].find(string{char(48+a),char(48+b)})!=string::npos;}
 }
 for(int W:{1,2,3,4,7}){
  w=W;F=158^(1<<w);V=&price(5,F);hist.clear();gate.clear();fill(phys,phys+4,0);fill(maxrank,maxrank+4,0);
  map<int,int>mp;for(int j=0;j<(1<<(w-1));j++)labels[j]=mp.emplace(v[j],mp.size()).first->second;
  int counts[10]{};yellow(0,w,1,counts);LR(0,0,false);
  for(int j=0;j<w;j++){opts[j].clear();map<array<unsigned char,MX>,int>mp;for(char c='0';c<='9';c++){array<unsigned char,MX>h{};for(int i=0;i<N;i++)h[i]=j<int(t[i].size())&&t[i][j]==c;if(accumulate(h.begin(),h.end(),0)==N)h={};mp[h]++;}for(auto &[h,n]:mp)opts[j].push_back({h,n});}green(0,1);
  ifstream in("packet/work/g"+to_string(id)+"-"+to_string(w)+".out");assert(in);string line;map<int,U>author;set<string>expected;
  while(getline(in,line)){istringstream a(line);string tag;a>>tag;if(tag=="cap"){int k;U n;a>>k>>n;author[k]=n;}else if(tag=="candidate"){int z,q,m,u;a>>z>>q>>m>>u;assert(z==w&&u>=threshold);expected.insert(query(q,m));}}
  cout<<"names "<<N<<" width "<<w<<" physical";for(auto n:phys)cout<<" "<<n;cout<<" ranks";for(int k:maxrank)cout<<" "<<k;cout<<" unique gate "<<gate.size()<<"/"<<expected.size()<<endl;
  assert(hist==author&&gate==expected);
 }
}
