#include <bits/stdc++.h>
using namespace std;
struct Name {string s; int m[10]{},d[9], subs[6][9]{}; int len;};
vector<Name> T;
int lc(const Name&t,const vector<int>&q){unsigned S=0;for(int c:q){unsigned x=t.m[c]|S,y=(S<<1)|1;S=x&~(x-y);}return __builtin_popcount(S);}
int rlabel(const Name&t,const vector<int>&q){int z=0;for(int l=2;l<=q.size();l++){int ct=0;for(int i=0;i+l<=q.size();i++){int a=0;for(int j=i;j<i+l;j++)a=a*10+q[j];for(int j=0;j+l<=t.len;j++)if(t.subs[l][j]==a){ct++;break;}}z=z*8+ct;}return z;}
string sig(int k,string q){vector<int>Q;for(char c:q)Q.push_back(c-'0');int mapv[4096];fill(mapv,mapv+4096,-1);int next=0;string res;for(auto&t:T){int z=0;if(k==137){for(int c:Q)z+=t.m[c]!=0;}else if(k==138)z=lc(t,Q);else if(k==139)z=rlabel(t,Q);else{for(int j=0;j<Q.size();j++)if(t.d[j]==Q[j])z+=j<k-128?10:1;}assert(z>=0&&z<4096);if(mapv[z]==-1)mapv[z]=next++;res+=char(mapv[z]);}return res;}
int main(){ifstream f("inputs/parent4");string s;int a,b;f>>a>>b;while(f>>s>>a){Name t;t.s=s;t.len=s.size();fill(t.d,t.d+9,-1);for(int i=0;i<t.len;i++){t.d[i]=s[i]-'0';t.m[t.d[i]]|=1<<i;}for(int l=2;l<=5;l++)for(int i=0;i+l<=t.len;i++){int x=0;for(int j=i;j<i+l;j++)x=x*10+t.d[j];t.subs[l][i]=x;}T.push_back(t);}assert(T.size()==129);
ifstream u("cert/cheap-upper.tsv");getline(u,s);int k,x,y,z;map<int,map<string,tuple<int,string,int,int>>> known;while(u>>k>>s>>x>>y>>z){auto &m=known[s.size()];assert(!m.count(sig(k,s)));m[sig(k,s)]={k,s,y,z};}
ifstream h("cert/cheap-alias.tsv");set<string> expected;while(getline(h,s))expected.insert(s);
int c2=0,c1=0;
for(int w:{1,2,3,5}){int n=1;for(int i=0;i<w;i++)n*=10;int flat=0,raw=0,mn=129,match=0;unordered_set<string> uniq;vector<int>ks;for(int i=w==1?0:1;i<w;i++)ks.push_back(128+i);ks.insert(ks.end(),{137,138,139});
for(int q=0;q<n;q++){string s=to_string(q);s=string(w-s.size(),'0')+s;for(int k:ks){auto v=sig(k,s);raw++;int cnt[129]{};for(unsigned char c:v)cnt[c]++;if(cnt[0]==129){flat++;continue;}mn=min(mn,*max_element(cnt,cnt+129));uniq.insert(v);auto it=known[w].find(v);if(it!=known[w].end()){auto [kk,qq,a,b]=it->second;ostringstream o;o<<w<<' '<<k<<' '<<s<<' '<<kk<<' '<<qq<<' '<<a<<' '<<b;assert(expected.erase(o.str())==1);match++;c2+=a==174;c1+=b==175;}}}
cout<<w<<" total "<<raw<<" constant "<<flat<<" nonconstant partitions "<<uniq.size()<<" min largest "<<mn<<" alias "<<match<<endl;assert(mn>25);}
assert(expected.empty()&&c2==101&&c1==1);cout<<"PASS all literal cheap physical aliases "<<c2<<' '<<c1<<endl;}
