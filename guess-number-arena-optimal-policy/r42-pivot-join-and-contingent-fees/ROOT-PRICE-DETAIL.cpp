#define main census_main
#include "ROOT-GATE.cpp"
#undef main
using M=__uint128_t;
using P=vector<M>;
int sz(M m){return __builtin_popcountll((uint64_t)m)+__builtin_popcountll((uint64_t)(m>>64));}
P part(const string& k){P p;for(int j=0;j<N;j++){unsigned x=(unsigned char)k[j];if(x>=p.size())p.resize(x+1);p[x]|=M(1)<<j;}return p;}
vector<P> bank[10],paid;
int low=8;
map<tuple<M,int,int>,int> memo;
int hold2(M m,int b){return max(0,b+1-sz(m));}
int sumV(const P&p,M m,int b,int F){const auto& v=V(b,F);int s=0;for(auto x:p)s+=v[sz(x&m)];return s;}
int U(M m,int b,int F);
int pay(M m,int b,int F,bool recurse){
 if(b<3)return 0;int n=sz(m),top=A(b-2,F,30)[n],best=A(b-2,F,11)[n];
 for(auto&p:paid){if(best>=top)break;int c=sumV(p,m,b-2,F);if(c<=best)continue;if(recurse){c=0;for(auto x:p)if(x&m)c+=U(x&m,b-2,F);}best=max(best,c);}return best;}
int freshOnly(M m,int b,int F,int best){
 if(b<2)return best;int n=sz(m),top=V(b,F)[n];
 for(int w:fresh)if(F>>w&1){int f=F^(1<<w);if(w==7)best=max(best,A(b-1,f,low)[n]);if(best>=top)return top;
  for(auto&p:bank[w]){if(w==7&&p.size()<=size_t(low))continue;if(A(b-1,f,p.size())[n]<=best)continue;int c=sumV(p,m,b-1,f);if(c<=best)continue;int t=0;for(auto x:p)if(x&m)t+=U(x&m,b-1,f);best=max(best,t);if(best>=top)return top;}}
 return best;}
int U(M m,int b,int F){
 if(!m)return 0;int n=sz(m),h=hold2(m,b);if(n==1||b<=1)return h;
 auto k=make_tuple(m,b,F);if(auto it=memo.find(k);it!=memo.end())return it->second;
 int top=V(b,F)[n];if(h==top)return top;
 int p=pay(m,b,F,false);int best=max(h,p);
 if(best<top)best=freshOnly(m,b,F,best);
 return memo[k]=min(top,best);}
int main(){
 int wt;for(auto &t:T){cin>>t>>wt;assert(wt==1);}
 power[0]=1;for(int w=1;w<=9;w++)power[w]=10*power[w-1];
 for(unsigned b=0;b<256;b++)for(int k=1;k<=8;k++)for(int j=0;j<=8-k;j++)if(((b>>j)&((1u<<k)-1))==((1u<<k)-1))factor[b]+=power[k-1];
 int diameter=0;for(auto&x:T)for(auto&y:T)diameter=max(diameter,9-literalLCS(x,y));
 for(int w=1;w<=9;w++){set<int> r;for(int m=0;m<(1<<(w-1));m++)r.insert(factor[m]);int gm=1;for(int c=w==1?0:1;c<(w==1?1:w);c++){int a=0,b=0;for(int j=0;j<w;j++){set<char> ch;for(auto &t:T)ch.insert(t[j]);if(ch.size()>1){if(j<c)a++;else b++;}}gm=max(gm,(a+1)*(b+1));}rankcap[w]=max({1,min(w,diameter)+1,(int)r.size(),gm});}
 int actual[5]={1,2,3,5,13};for(int i=0;i<5;i++)rankcap[fresh[i]]=actual[i];
 for(int w:fresh){ifstream f("root-bank-"+to_string(w)+".bin",ios::binary);assert(f);string k(N,0);while(f.read(k.data(),N))bank[w].push_back(part(k));sort(bank[w].begin(),bank[w].end(),[](auto&a,auto&b){return a.size()>b.size();});}
 for(int w=6;w<=9;w++)for(string lane:{"b","green"}){ifstream f("work/"+lane+to_string(w)+".bin",ios::binary);assert(f);char hdr[8];string k(N,0);while(f.read(hdr,8)){assert(f.read(k.data(),N));paid.push_back(part(k));}}
 cerr<<"bank "<<paid.size()<<endl;assert(paid.size()==68766);
 if(getenv("ALL"))for(int w:fresh){W=w;map<int,int> fl;for(int i=0;i<(1<<(W-1));i++)factorLabel[i]=fl.emplace(factor[i],fl.size()).first->second;
  ifstream f("work/g21-"+to_string(w)+".out");string l;int c=0,mx=0;while(getline(f,l)){istringstream is(l);string tag;is>>tag;if(tag!="candidate")continue;int ww,q,m,old;is>>ww>>q>>m>>old;assert(ww==w);string s=to_string(q);s=string(w-s.size(),'0')+s;P p=part(directKey(s,m));int stock=158^(1<<w),z=0;for(auto x:p)z+=U(x,5,stock);mx=max(mx,z);c++;if(z>=220)cout<<"survivor "<<s<<" "<<m<<" "<<z<<endl;}
  cout<<"gate "<<w<<" "<<c<<" max "<<mx<<" cache "<<memo.size()<<endl;}
 low=6;memo.clear();
 for(auto [w,s,m]:vector<tuple<int,string,int>>{{3,"167",1},{3,"162",1},{3,"157",2},{7,"0156743",2},{7,"8075643",2}}){
  W=w;map<int,int> fl;for(int i=0;i<(1<<(W-1));i++)factorLabel[i]=fl.emplace(factor[i],fl.size()).first->second;
  int f=158^(1<<w),a=0,b=0,c=0;for(auto x:part(directKey(s,m))){int h=hold2(x,5),fmax=freshOnly(x,5,f,h),pmax=max(h,pay(x,5,f,true));a+=fmax;b+=pmax;c+=max(fmax,pmax);}
  cout<<"detail "<<s<<" "<<a<<" "<<b<<" "<<c<<endl;
 }
}
