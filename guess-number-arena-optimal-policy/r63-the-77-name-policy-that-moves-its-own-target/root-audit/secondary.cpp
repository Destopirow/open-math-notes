#define main freshmain
#include "independent.cpp"
#undef main
using U=uint64_t;
struct Half{vector<unsigned char> e;U z,o;};
int pop(U x){return __builtin_popcountll(x);}
int tag[256];
bool E[77][10][10]{};
vector<int> ids;
U full;
M lift(U z){M a=0;while(z){int i=__builtin_ctzll(z);z&=z-1;a|=M(1)<<ids[i];}return a;}
vector<vector<U>> ghalf(int lo,int hi){
 set<vector<U>> S{{full}};
 for(int p=lo;p<hi;p++){
  set<U> a;for(char c='0';c<='9';c++){U m=0;for(int j=0;j<ids.size();j++)if(T[ids[j]][p]==c)m|=1ull<<j;a.insert(m);}
  set<vector<U>> N;for(auto &v:S)for(U m:a){vector<U>b(v.size()+1);for(int j=0;j<v.size();j++){b[j]|=v[j]&~m;b[j+1]|=v[j]&m;}while(!b.front())b.erase(b.begin());while(!b.back())b.pop_back();N.insert(move(b));}S.swap(N);
 }
 set<vector<U>> X;for(auto p:S){erase(p,U(0));sort(p.begin(),p.end());X.insert(move(p));}return {X.begin(),X.end()};
}
vector<Half> rhalf(int mid,int side){
 set<vector<unsigned char>> S;vector<Half> result;
 for(int k=0;k<10000;k++){int v=side?mid*10000+k:k*10+mid,d[5];for(int j=4;j>=0;j--){d[j]=v%10;v/=10;}Half a{vector<unsigned char>(ids.size()),0,0};
  for(int i=0;i<ids.size();i++){for(int j=0;j<4;j++)a.e[i]|=E[ids[i]][d[j]][d[j+1]]<<j;if(!a.e[i])a.z|=1ull<<i;else if(__builtin_popcount(a.e[i])==1)a.o|=1ull<<i;}
  if(S.insert(a.e).second)result.push_back(move(a));
 }
 return result;
}
int exact(vector<U> const&p,int stock){int r=0;for(U a:p)if(a)r+=v2(lift(a),stock);return r;}
int main(int argc,char**argv){
 ifstream t(argv[1]);string s;while(t>>s)T.push_back(s);fresh();upper();
 for(int i=0;i<77;i++)for(int j=0;j<8;j++)E[i][T[i][j]-'0'][T[i][j+1]-'0']=true;
 map<vector<int>,int> D;for(int i=0;i<256;i++){vector<int>a;for(int j=0;j<8;){if(!(i>>j&1)){j++;continue;}int k=j;while(k<8&&(i>>k&1))k++;a.push_back(k-j);j=k;}sort(a.begin(),a.end());tag[i]=D.try_emplace(a,D.size()).first->second;}
 ifstream in(argv[2]);uint64_t a,b;int stock,n,u;set<pair<M,int>> seen;int checked=0,skips=0;ll joins=0,priced=0;
 while(in>>a>>b>>stock>>n>>u){
  M mask=M(a)|(M(b)<<64);assert(pc(mask)==n);
  if(!seen.emplace(mask,stock).second)continue;
  if(2*n<=u||n<=1){skips++;continue;}assert(n<64);
  ids.clear();for(int j=0;j<77;j++)if(mask>>j&1)ids.push_back(j);full=(1ull<<n)-1;int best=0;ll gcount=0,rcount=0,rr=0;
  for(int c=1;c<9;c++){auto l=ghalf(0,c),r=ghalf(c,9);
   for(auto &p:l)for(auto&q:r){int bnd=0;for(U x:p)for(U y:q)bnd+=pop(x&y)==1;if(n+bnd<=u)continue;vector<U> g;for(U x:p)for(U y:q)if(x&y)g.push_back(x&y);int v=exact(g,stock);assert(v<=u);best=max(best,v);gcount++;}
  }
  for(int m=0;m<10;m++){auto l=rhalf(m,0),r=rhalf(m,1);rr+=(ll)l.size()*r.size();
   for(auto&a:l)for(auto&b:r){int n0=pop(a.z&b.z),n1=pop((a.z&b.o)|(a.o&b.z));if(2*n-(n0-(n0==1))-(n1-(n1==1))<=u)continue;
    int cnt[30]{};for(int i=0;i<n;i++)cnt[tag[a.e[i]|(b.e[i]<<4)]]++;
    int k=0;for(int v:cnt)k+=v==1;if(n+k<=u)continue;
    vector<U>p(30);for(int i=0;i<n;i++)p[tag[a.e[i]|(b.e[i]<<4)]]|=1ull<<i;int v=exact(p,stock);assert(v<=u);best=max(best,v);rcount++;
   }
  }
  checked++;joins+=rr;priced+=gcount+rcount;cout<<"cell "<<checked<<" n "<<n<<" stock "<<stock<<" threshold "<<u<<" best explicitly priced "<<best<<" G/R "<<gcount<<"/"<<rcount<<" R joins "<<rr<<endl;
 }
 cout<<"PASS all focus/frontier paid GREEN/RED target bounds; cell checks "<<checked<<" trivial "<<skips<<" joins "<<joins<<" priced "<<priced<<endl;
}
