// R57 singletons for every conditional GREEN and RED read. No cryptography.
#include<bits/stdc++.h>
using namespace std;using U=uint64_t;int pc(U x){return __builtin_popcountll(x);}
const int code[]={0,0,1,5,12,20,26,28,9,16},N=64;
struct Target{string t;int p[10];Target(string s):t(s){fill(p,p+10,-30);for(int i=0;i<(int)s.size();i++)p[s[i]-48]=i;}};
struct Half{array<unsigned char,N>s{},run{};string w;};
int HH[65]{},mass; ostream* EOUT; set<vector<U>> elite; int cutoff; struct S{
 vector<Target>C;int n,b,M,inc,hi,winner,r;U heavy=0;string word;long long pairs=0,raw=0;
 vector<Half> halves(int len,bool left,int endpoint,int opp){
  vector<Half> H;set<string>seen;string s(len,'0');int boundary=left?len-1:0;
  function<void(int)> go=[&](int p){if(p<len){if(p==boundary){s[p]=48+endpoint;go(p+1);}else for(char d='0';d<='9';d++){s[p]=d;go(p+1);}return;}Half h;h.w=s;string key;key.reserve(2*n);for(int i=0;i<n;i++){auto&at=C[i].p;int pre=0,tail=0,prev=-31,sc=0;
   for(int j=0;j<len;j++){int z=at[s[j]-48];if(z>=0&&z==prev+1)++tail;else{sc+=code[tail];tail=z>=0;}if(tail==j+1)pre=tail;prev=z;}
   h.s[i]=sc+code[tail];bool join=left?at[endpoint]>=0&&at[opp]==at[endpoint]+1:at[opp]>=0&&at[endpoint]==at[opp]+1;h.run[i]=join?(left?tail:pre):0;key.push_back(h.s[i]);key.push_back(h.run[i]);}
   if(seen.insert(key).second)H.push_back(move(h));};go(0);return H;}
 int U2(int sz,int h){if(!sz)return 0;int r=b-2,W=sz+h;if(sz==1)return r*W;return max(max(0,(r+1)*(1+!!h)-W),(r-2)*W+HH[sz]+min(HH[sz],h));}
 void red(int width){int cut=width/2;hi=-1;word="";pairs=raw=0;
 if(width==1){hi=U2(n,pc(heavy));word="0";return;}
 for(int u=0;u<10;u++)for(int v=0;v<10;v++){
  auto L=halves(cut,true,u,v),R=halves(width-cut,false,v,u);raw+=(long long)L.size()*R.size();
  // Boundary-conditioned profiles agree both as scores and on the exposed contiguous run only on targets carrying edge uv.
  for(auto&l:L){int lut[6][N];for(int j=0;j<=5;j++)for(int i=0;i<n;i++)lut[j][i]=l.s[i]+code[l.run[i]+j]-code[l.run[i]]-code[j];
   for(auto&t:R){pairs++;U seen=0,dup=0,hw=0;int i=0;for(;i<n;i++){int x=t.s[i]+lut[t.run[i]][i];assert(x>=0&&x<=32);U m=1ULL<<x;dup|=seen&m;seen|=m;if(heavy>>i&1)hw|=m;}int top=(b-3)*mass+pc(seen&~dup)+pc(hw&~dup);if(top<=cutoff)continue;int count[40]{},hh[40]{};for(int j=0;j<n;j++){int v=t.s[j]+lut[t.run[j]][j];++count[v];hh[v]+=heavy>>j&1;}int v=0;for(U y=seen;y;y&=y-1){int j=__builtin_ctzll(y);v+=U2(count[j],hh[j]);}if(v>cutoff){U by[40]{};for(int j=0;j<n;j++)by[t.s[j]+lut[t.run[j]][j]]|=1ULL<<j;vector<U> g;for(U y=seen;y;y&=y-1)g.push_back(by[__builtin_ctzll(y)]);sort(g.begin(),g.end());if(elite.insert(g).second){*EOUT<<139<<" "<<l.w+t.w<<" "<<v;for(U z:g)*EOUT<<" "<<z;*EOUT<<"\n";}}if(v>hi){hi=v;word=l.w+t.w;}}
  }}}
 struct GH{vector<U>c;string w;};
 vector<GH> greenhalf(int a,int e){
  vector<GH>out;set<vector<U>>seen;string s(e-a,'0');map<int,vector<pair<char,U>>> options;
  for(int j=a;j<e;j++){set<U>ss;for(int d=0;d<10;d++){U z=0;for(int i=0;i<n;i++)if(C[i].p[d]==j)z|=1ULL<<i;if(ss.insert(z).second)options[j].push_back({48+d,z});}}
  vector<U>ini={n==64?~0ULL:(1ULL<<n)-1};
  function<void(int,const vector<U>&)>go=[&](int j,const vector<U>& c){if(j==e){auto z=c;z.erase(remove(z.begin(),z.end(),0),z.end());sort(z.begin(),z.end());if(seen.insert(z).second)out.push_back({move(z),s});return;}
   for(auto[d,m]:options[j]){s[j-a]=d;vector<U>g(c.size()+1);for(int k=0;k<(int)c.size();k++){g[k]|=c[k]&~m;g[k+1]|=c[k]&m;}go(j+1,g);}};go(a,ini);return out;}
 void green(int w){hi=-1;pairs=raw=0;word="";int cstart=w==1?0:1;for(int c=cstart;c<w;c++){auto l=greenhalf(0,c),r=greenhalf(c,w);raw+=(long long)l.size()*r.size();for(auto&a:l)for(auto&h:r){pairs++;U solo=0;for(U p:a.c)for(U q:h.c){U z=p&q;if(!(z&(z-1)))solo|=z;}int top=(b-3)*mass+pc(solo)+pc(solo&heavy);if(top<=cutoff)continue;int x=0;for(U p:a.c)for(U q:h.c){U g=p&q;if(g)x+=U2(pc(g),pc(g&heavy));}if(x>cutoff){vector<U>g;for(U p:a.c)for(U q:h.c)if(U y=p&q)g.push_back(y);sort(g.begin(),g.end());if(elite.insert(g).second){*EOUT<<128+c<<" "<<a.w+h.w<<" "<<x;for(U z:g)*EOUT<<" "<<z;*EOUT<<"\n";}}if(x>hi){hi=x;winner=c;word=a.w+h.w;}}}}
};
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,old,t,m=av[3];int k;while(f>>ad){S s;EOUT=&o;f>>s.b>>s.M>>s.inc>>k>>old>>s.n;if(s.n>64)return 1;cutoff=s.inc;for(int i=0;i<s.n;i++){f>>t;s.C.emplace_back(t);if(t.size()==7)s.heavy|=1ULL<<i;}
 fill(HH,HH+65,0);mass=s.n+pc(s.heavy);ifstream caps(av[4]);string line;while(getline(caps,line)){stringstream z(line);string ad2,kind;int w;z>>ad2>>kind>>w;if(ad2!=ad||kind!="profile")continue;for(int j=1;j<=s.n;j++){int a;z>>a;HH[j]=max(HH[j],a);}}for(int w=1;w<=9;w++){if(!(s.M>>w&1))continue;if(m=="R")s.red(w);else s.green(w);cerr<<ad<<" "<<m<<" "<<w<<" "<<s.hi<<" "<<(m=="R"?139:128+s.winner)<<" "<<s.word<<" "<<s.pairs<<endl;cerr<<ad<<" "<<m<<w<<" "<<s.hi<<" "<<s.pairs<<endl;}}}
