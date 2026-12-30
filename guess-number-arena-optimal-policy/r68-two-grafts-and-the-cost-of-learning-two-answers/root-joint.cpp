#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
constexpr int N=276;
struct Target {string s; int w; array<int,10> pos; array<unsigned,10> bit;};
vector<Target> ts;
array<int,N> goal;
int green(string q,int c,const Target&t) {
 int x=0,y=0; for(int i=0;i<(int)q.size();++i) if(i<(int)t.s.size()&&t.s[i]==q[i]) (i<c?x:y)++;
 return x*10+y;
}
struct Head {int cut;string word;vector<int> labels;vector<vector<int>> rows;vector<int> pure, count;map<int,set<pair<int,string>>> rare;map<int,int> menus;int p=0;};
vector<Head> hs;
typedef array<unsigned short,N> Row;
Row g[7],y[7],l[7],r[7];
int redcode[32],gcode[7][7][64];
int w,cap;string q;uint64_t raw=0;
vector<tuple<int,string,int,int>> survivors;
void test(int k,const Row& a) {
  ++raw;
  U labelmask[64]={}; int weights[64]={};
  for(int i=0;i<N;i++){int x=a[i]; labelmask[x]|=U(1)<<goal[i];weights[x]+=ts[i].w;}
  int p=0,maxc=0;
  for(int j=0;j<64;j++) if(labelmask[j]){
     int c=__builtin_popcountll(labelmask[j]);if(c==1)p+=weights[j];maxc=max(maxc,c);
  }
  if(p>=33 && maxc<=cap)survivors.emplace_back(k,q,p,maxc);
  if(w==6) return;
  for(auto& h:hs){
    int m=0;
    for(int j=0;j<(int)h.rows.size();j++)if(!h.pure[j]){
        int seen[64];fill(begin(seen),end(seen),-1);
        bool ok=true;
        for(int i:h.rows[j]){
          int &z=seen[a[i]];if(z<0)z=goal[i];else if(z!=goal[i]){ok=false;break;}
        }
        if(ok){m|=1<<j;++h.count[j]; if(h.count[j]<=64)h.rare[h.labels[j]].insert({k,q});}
    }
    if(m)h.menus[m]++;
  }
}
void walk(int d) {
 if(d==w){
   Row a;
   for(int c=w==1?0:1;c<w;c++){for(int i=0;i<N;i++)a[i]=gcode[w][c][g[d][i]];test(128+c,a);}
   test(137,y[d]);
   for(int i=0;i<N;i++)a[i]=__builtin_popcount(l[d][i]);test(138,a);
   for(int i=0;i<N;i++)a[i]=redcode[r[d][i]];test(139,a);return;
 }
 for(int x=0;x<10;x++){
   q[d]=char('0'+x);
   int last=d?q[d-1]-'0':-1;
   for(int i=0;i<N;i++){
     const auto &t=ts[i];int pos=t.pos[x];
     g[d+1][i]=g[d][i]+((pos==d)?1<<d:0);
     y[d+1][i]=y[d][i]+(pos>=0);
     // bit-set DP across the fixed target, independent of author executable
     unsigned z=l[d][i], a=z|t.bit[x];l[d+1][i]=a&~(a-((z<<1)|1));
     r[d+1][i]=r[d][i]+((d&&pos>0&&t.pos[last]==pos-1)?1<<(d-1):0);
   }
   walk(d+1);
 }
}
int main(){
 ifstream f("inputs/names.txt"); string t;map<pair<int,int>,int> labels;
 while(f>>t){
   Target z{t,t.size()==7?2:1,{},{}};z.pos.fill(-1);
   for(int i=0;i<(int)t.size();i++){z.pos[t[i]-'0']=i;z.bit[t[i]-'0']=1<<i;}
   auto key=make_pair(green("4046",2,z),green("842452",3,z));
   if(!labels.count(key))labels[key]=labels.size();
   goal[ts.size()]=labels[key];ts.push_back(z);
 }
 assert(ts.size()==N&&labels.size()==29);
 // Canonical RED reply from literal substring-hit counts, not run-multiset keys.
 map<vector<int>,int> red;
 for(int mask=0;mask<32;mask++){
   vector<int> v; for(int k=1;k<=5;k++){
     int count=0;for(int i=0;i+k<=5;i++)if((mask>>i&((1<<k)-1))==((1<<k)-1))count++;
     v.push_back(count);
   }
   if(!red.count(v))red[v]=red.size();redcode[mask]=red[v];
 }
 for(int w0=1;w0<=6;w0++)for(int c=0;c<w0;c++)for(int mask=0;mask<64;mask++)
   gcode[w0][c][mask]=__builtin_popcount(mask&((1<<c)-1))*8+__builtin_popcount(mask>>c);
 for(auto s:{"402452","408452","408752","408852","840052","840452","840752","842452","842652"}){
   Head h;h.word=s;h.cut=h.word=="842652"?4:3;
   map<int,vector<int>> p;
   for(int i=0;i<N;i++)p[green(h.word,h.cut,ts[i])].push_back(i);
   for(auto& [key,a]:p){
     h.labels.push_back(key);h.rows.push_back(a);
     bool pure=all_of(a.begin(),a.end(),[&](int i){return goal[i]==goal[a[0]];});
     h.pure.push_back(pure);h.count.push_back(0);
     if(pure)for(int i:a)h.p+=ts[i].w;
   }
   hs.push_back(move(h));
 }
 for(w=1;w<=6;w++){cap=w==6?12:16;q=string(w,'0');walk(0);cerr<<"width "<<w<<" cumulative "<<raw<<" surviving "<<survivors.size()<<endl;}
 assert(raw==8765440&&survivors.size()==9);
 for(auto [k,s,p,m]:survivors)cout<<"FIRST "<<k<<" "<<s<<" "<<p<<" "<<m<<"\n";
 for(auto& h:hs){
   int mixed=0,failed=0;
   for(int j=0;j<(int)h.rows.size();j++)if(!h.pure[j]){
     mixed|=1<<j;if(!h.count[j])failed++;
     cout<<"ROW "<<h.word<<" "<<h.labels[j]<<" "<<h.count[j]<<"\n";
     if(h.count[j]>0&&h.count[j]<=64)for(auto [k,q0]:h.rare[h.labels[j]])cout<<"RARE "<<h.word<<" "<<h.labels[j]<<" "<<k<<" "<<q0<<"\n";
   }
   cout<<"RESULT "<<h.word<<" "<<h.p<<" "<<failed<<" "<<h.menus[mixed]<<"\n";
   for(auto [m,n]:h.menus)if(n)cout<<"MASK "<<h.word<<" "<<m<<" "<<n<<"\n";
 }
}
