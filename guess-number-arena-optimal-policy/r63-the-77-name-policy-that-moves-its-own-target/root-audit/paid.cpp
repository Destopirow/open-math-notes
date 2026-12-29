#define main freshmain
#include "independent.cpp"
#undef main
struct Half{array<unsigned char,77> bits;M zero,one;};
M full;
array<int,256> tag;
struct Hist{vector<M>cells;};
vector<M> canon(vector<M> v){erase(v,M(0));sort(v.begin(),v.end());return v;}
map<M,int> cache;
int refine(M z){
 if(cache.count(z))return cache[z];
 int n=pc(z);int u=max(n,h(n,3));int cap=u3[46][n];
 for(int w:{1,2,3,5})if(u<cap){int possible=min(cap,n+pi[w][n]);if(possible<=u)continue;
  for(auto&a:acts[w]){
   int s=0;for(M g:a.cells)s+=pc(g&z)==1;
   u=max(u,min(cap,n+s));if(u>=possible)break;
  }
 }
 return cache[z]=min(u,cap);
}
int price(const vector<M>&p){int z=0;for(auto m:p)z+=refine(m);return z;}
vector<vector<M>> halvesG(int lo,int hi){
 // Build ordered named hit fibers in each positional column, then quotient only by total shifts.
 set<vector<M>> states{{full}};
 for(int j=lo;j<hi;j++){set<M>options;for(char c='0';c<='9';c++){M m=0;for(int i=0;i<77;i++)if(T[i][j]==c)m|=M(1)<<i;options.insert(m);}
  set<vector<M>> next;
  for(auto &a:states)for(M m:options){vector<M> b(a.size()+1);for(int i=0;i<a.size();i++){b[i]|=a[i]&~m;b[i+1]|=a[i]&m;}while(!b.empty()&&!b.front())b.erase(b.begin());while(!b.empty()&&!b.back())b.pop_back();next.insert(move(b));}states=move(next);
 }
 set<vector<M>> p;for(auto &a:states)p.insert(canon(a));return {p.begin(),p.end()};
}
int main(int argc,char**argv){
 ifstream in(argv[1]);string s;while(in>>s)T.push_back(s);assert(T.size()==77);full=(M(1)<<77)-1;fresh();upper();
 ll gc=0,rc=0;int best=0;
 for(int c=1;c<9;c++){auto l=halvesG(0,c),r=halvesG(c,9);int surv=0,hi=0,ref=0;
  for(auto &a:l)for(auto &b:r){int ub=0;for(M x:a)for(M y:b)ub+=u3[46][pc(x&y)];
   hi=max(hi,ub);if(ub<146)continue;surv++;vector<M>p;for(M x:a)for(M y:b)if(x&y)p.push_back(x&y);ref=max(ref,price(p));}
  gc+=surv;best=max(best,ref);cout<<"G "<<c<<" "<<l.size()<<" "<<r.size()<<" "<<hi<<" "<<surv<<" refined "<<ref<<endl;
 }
 assert(gc==6307&&best<=142);
 map<vector<int>,int>tags;
 for(int i=0;i<256;i++){vector<int>a;for(int j=0;j<8;){if(!(i>>j&1)){j++;continue;}int k=j;while(k<8&&(i>>k&1))k++;a.push_back(k-j);j=k;}sort(a.begin(),a.end());tag[i]=tags.try_emplace(a,tags.size()).first->second;}
 assert(tags.size()==30);
 bool edge[77][10][10]{};for(int i=0;i<77;i++)for(int j=0;j<8;j++)edge[i][T[i][j]-'0'][T[i][j+1]-'0']=true;
 int cap[31][78]{};for(int k=1;k<=30;k++)for(int n=0;n<=77;n++)for(int j=0;j<=n;j++)cap[k][n]=max(cap[k][n],cap[k-1][n-j]+u3[46][j]);
 int cut[78][78]{};for(int i=0;i<=77;i++)for(int j=0;j+i<=77;j++)cut[i][j]=u3[46][i]+u3[46][j]+cap[28][77-i-j];
 ll all=0,detail=0,pass=0;int maxval=0;
 for(int mid=0;mid<10;mid++){
  vector<Half> hs[2];for(int side=0;side<2;side++){set<array<unsigned char,77>>seen;
   for(int k=0;k<10000;k++){int v=side?mid*10000+k:k*10+mid,d[5];for(int j=4;j>=0;j--){d[j]=v%10;v/=10;}Half a{};
    for(int i=0;i<77;i++){for(int j=0;j<4;j++)a.bits[i]|=edge[i][d[j]][d[j+1]]<<j;if(!a.bits[i])a.zero|=M(1)<<i;else if(__builtin_popcount(a.bits[i])==1)a.one|=M(1)<<i;}
    if(seen.insert(a.bits).second)hs[side].push_back(a);
   }
  }
  all+=(ll)hs[0].size()*hs[1].size();
  for(auto &l:hs[0])for(auto &r:hs[1]){int n0=pc(l.zero&r.zero),n1=pc((l.zero&r.one)|(l.one&r.zero));if(cut[n0][n1]<147)continue;detail++;
   int count[30]{};for(int i=0;i<77;i++)count[tag[l.bits[i]|(r.bits[i]<<4)]]++;
   int ub=0;for(int x:count)ub+=u3[46][x];
   maxval=max(maxval,ub);if(ub<147)continue;pass++;
   vector<M>p(30);for(int i=0;i<77;i++)p[tag[l.bits[i]|(r.bits[i]<<4)]]|=M(1)<<i;
   best=max(best,price(p));
  }
  cout<<"H "<<mid<<" "<<hs[0].size()<<" "<<hs[1].size()<<" total "<<all<<" detail "<<detail<<" pass "<<pass<<" upper "<<maxval<<" refined "<<best<<endl;
 }
 assert(all==146971079&&detail==20066689&&pass==169&&maxval==154&&best<=142);
 cout<<"PASS independently joined all GREEN and RED; priced "<<cache.size()<<" distinct fibers, upper "<<best<<endl;
}
