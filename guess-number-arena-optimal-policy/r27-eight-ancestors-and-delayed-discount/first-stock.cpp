// Complete one-question isolation census for the real reserved-width continuation. All names <=32, weight 1/2.
#include<bits/stdc++.h>
using namespace std;using U=uint64_t;int n,M,W,kmax;vector<string>t;int w[40],bm[40][10],posi[40][10],adj[10][10][40],red[512],dig[10];string word;struct Q{char m;string s;int c;};struct Fam{int hi=-1;uint64_t raw=0;map<int,vector<Q>>q;map<int,set<pair<U,U>>>seen;};Fam a[10][4];
void feed(char m,int k,int c,const int *lab,long long mult=1){auto&f=a[k][m=='Y'?0:m=='L'?1:m=='R'?2:3];f.raw+=mult;int ct[128]={},iso=0;int mx=0;for(int i=0;i<n;i++){int z=lab[i];ct[z]++;mx=max(mx,z);}for(int i=0;i<n;i++)if(ct[lab[i]]==1)iso+=w[i];if(iso>f.hi)f.hi=iso;if(iso+2<f.hi||f.q[iso].size()>=48)return;
 // Hash only caches extra LOWER witnesses; the upper above uses all literal observations irrespective of hashes.
 U h=1469598103934665603ull,g=0;int a0[128]={},z=0;for(int i=0;i<n;i++){auto&r=a0[lab[i]];if(!r)r=++z;h=(h^r)*1099511628211ull;g=g*57+r;}if(f.seen[iso].insert({h,g}).second)f.q[iso].push_back({m,word,c});
}
void lr(int k,int j,int old,const uint16_t l[],const uint8_t r[]){
 if(j==k){int v[40];for(int i=0;i<n;i++)v[i]=__builtin_popcount(l[i]);feed('L',k,0,v);for(int i=0;i<n;i++)v[i]=red[r[i]];feed('R',k,0,v);return;}
 uint16_t u[40];uint8_t s[40];for(int d=0;d<10;d++){word[j]=48+d;for(int i=0;i<n;i++){unsigned x=l[i]|bm[i][d];u[i]=x&~(x-((l[i]<<1)|1));s[i]=(r[i]*2)|(j?adj[old][d][i]:0);}lr(k,j+1,d,u,s);}
}
void yellow(int k,int j,int lo,long long fm){if(j==k){int v[40]={};for(int i=0;i<n;i++)for(char c:word)v[i]+=posi[i][c-48]>=0;int num=1;for(int i=1;i<=k;i++)num*=i;feed('Y',k,0,v,num/fm);return;}
 for(int d=lo;d<10;d++){word[j]=48+d;dig[d]++;yellow(k,j+1,d,fm*dig[d]);dig[d]--;}}
vector<vector<pair<U,pair<int,int>>>>col;void green(int k,int j,int cols[],long long mult){if(j==k){for(int c=(k==1?0:1);c<k;c++){int v[40];for(int i=0;i<n;i++){int z=cols[i],left=__builtin_popcount(z&((1<<c)-1));v[i]=10*left+__builtin_popcount(z)-left;}feed('G',k,c,v,mult);}return;}for(auto [mask,p]:col[j]){word[j]=48+p.first;int nx[40];for(int i=0;i<n;i++)nx[i]=cols[i]|(((mask>>i)&1)<<j);green(k,j+1,nx,mult*p.second);}}
int main(){int c;string z,s0;cin>>n>>M>>z>>s0>>c;assert(n<=40);for(int i=0;i<n;i++){string s;cin>>s;t.push_back(s);w[i]=1;for(int j=2;j<=9-(int)s.size();j++)w[i]*=j;assert(w[i]<=2);W+=w[i];for(int j=0;j<10;j++){auto a=s.find(48+j);posi[i][j]=(a==s.npos?-1:a);bm[i][j]=a==s.npos?0:1<<a;}for(int j=1;j<(int)s.size();j++)adj[s[j-1]-48][s[j]-48][i]=1;}
 for(int j=0;j<9;j++){map<U,pair<int,int>>mp;for(int d=0;d<10;d++){U m=0;for(int i=0;i<n;i++)if(posi[i][d]==j)m|=1ull<<i;auto&p=mp[m];p.first=d;p.second++;}col.emplace_back(mp.begin(),mp.end());}
 for(int k=1;k<=9;k++)if(!(M>>k&1)){assert(k<=7);map<vector<int>,int>ix;for(int h=0;h<(1<<max(0,k-1));h++){vector<int>label;for(int u=1;u<k;u++){int cnt=0,ms=(1<<u)-1;for(int j=0;j<k-u;j++)cnt+=((h>>j)&ms)==ms;label.push_back(cnt);}auto[it,add]=ix.try_emplace(label,ix.size());red[h]=it->second;assert(it->second<128);}word.assign(k,'0');uint16_t l[40]={};uint8_t r[40]={};int g[40]={};lr(k,0,0,l,r);yellow(k,0,0,1);green(k,0,g,1);
 for(int j=0;j<4;j++){auto&f=a[k][j];long long literal=1;for(int i=0;i<k;i++)literal*=10;if(j==3)literal*=max(1,k-1);assert(literal==f.raw);cout<<"F "<<k<<" "<<"YLRG"[j]<<" "<<literal<<" "<<f.hi<<"\n";
 for(auto&[h,qs]:f.q)if(h+2>=f.hi)for(auto&q:qs)cout<<"Q "<<k<<" "<<h<<" "<<q.m<<" "<<q.s<<" "<<q.c<<"\n";}
 }cout<<"END "<<n<<" "<<W<<"\n";}
