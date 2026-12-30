#include "arena.hpp"
// Enumerate *all* words, with exact integer multiplicities, by synchronized half traces.
using B=uint8_t;using L=long long;
struct Sig{array<B,64> v{};string rep;L n=0;};
struct Price:Board {
 using Board::Board; set<vector<M>> classes; ofstream bank; int K; vector<int> ar;int rc[256]{};int low=-1;
 void begin(){ map<vector<int>,int>m;for(int a=0;a<256;a++){int k=0;vector<int>v;for(int j=0;j<=8;j++)if(a>>j&1)k++;else if(k){v.push_back(k);k=0;}sort(v.begin(),v.end());rc[a]=m.emplace(v,m.size()).first->second;}}
 vector<Sig> halves(int k,int len,int off,int pivot,int side){// k=0 positional, k=1 matching edge trace.
 unordered_map<string,int>index;vector<Sig> out;int maxq=1;for(int j=0;j<len;j++)maxq*=10;
 vector<int>letters[9];if(!k){// enumerate representative positional columns with raw multiplicities instead of expanding 10^8
 for(int j=0;j<len;j++){for(int d=0;d<10;d++){bool some=false;for(auto&p:pos)if(p[d]==j+off)some=true;if(some)letters[j].push_back(d);}if(letters[j].size()<10){int nb=10-letters[j].size();for(int d=0;d<10;d++)if(find(letters[j].begin(),letters[j].end(),d)==letters[j].end()){letters[j].push_back(d+10*nb);break;}}}}
 auto put=[&](string const&s,L mult){Sig x;x.n=mult;x.rep=s;for(int i=0;i<n;i++){if(k){int e=0;for(int j=1;j<len;j++){int u=pos[i][s[j-1]-48],v=pos[i][s[j]-48];if(u>=0&&v==u+1)e|=1<<(j-1);}x.v[i]=e;}else for(int j=0;j<len;j++)x.v[i]+=pos[i][s[j]-48]==j+off;}
 if(!k){int a=*min_element(x.v.begin(),x.v.begin()+n);for(int i=0;i<n;i++)x.v[i]-=a;}
 string key((char*)x.v.data(),n);auto [it,f]=index.emplace(key,out.size());if(f)out.push_back(x);else out[it->second].n+=mult;};
 if(k){for(int i=0;i<maxq;i++){if((side?i/(maxq/10):i%10)!=pivot)continue;string s=to_string(i);s=string(len-s.size(),'0')+s;put(s,1);}}else{string s(len,' ');auto rec=[&](auto &&self,int j,L nb)->void{if(j==len){put(s,nb);return;}for(int p:letters[j]){s[j]=48+p%10;self(self,j+1,nb*(p<10?1:p/10));}};rec(rec,0,1);}
 return out;}
 void runpaid(int w,int red,int cut){array<L,40> arity{};L raw=0,pairs=0,kept=0;int best=-1;string arg="-";map<int,L> scored;int left=red?(w+1)/2:cut,right=w+red-left;
 for(int p=0;p<(red?10:1);p++){auto l=halves(red,left,0,p,0),r=halves(red,right,left,p,1);
 for(auto &x:l)for(auto &y:r){++pairs;L count=x.n*y.n;raw+=count;
 unsigned char lab[64];M mask=0;for(int i=0;i<n;i++){int c=red?rc[x.v[i]|(y.v[i]<<(left-1))]:x.v[i]*(right+1)+y.v[i];mask|=M(1)<<c;lab[i]=c;}
 int nc=cnt(mask);arity[nc]+=count;
 if(nc>=K){M z[64]{};for(int i=0;i<n;i++)z[lab[i]]|=M(1)<<i;vector<M> r;for(M t:z)if(t)r.push_back(t);sort(r.begin(),r.end());if(classes.insert(r).second){bank<<(red?139:128+cut)<<" "<<x.rep+y.rep.substr(red)<<"\n";}}
 if(nc>=K)kept+=count;
 }}
 L expect=1;for(int j=0;j<w;j++)expect*=10;assert(raw==expect);
 cout<<"paid "<<grp<<" width "<<w<<" "<<(red?"RED":"GREEN")<<" cut "<<cut<<" tracePairs "<<pairs<<" raw "<<raw<<" band "<<K<<" highRaw "<<kept<<" uniqueCumulative "<<classes.size()<<" arity";for(int i=0;i<40;i++)if(arity[i])cout<<" "<<i<<":"<<arity[i];cout<<endl;}
};
int main(int ac,char**av){Price s(atoi(av[1]));s.begin();int red=atoi(av[2]);s.K=atoi(av[3]);s.bank.open(av[4]);for(int w=6;w<=9;w++){if(red)s.runpaid(w,1,0);else for(int c=1;c<w;c++)s.runpaid(w,0,c);}cerr<<"high-classes "<<s.classes.size()<<endl;}
