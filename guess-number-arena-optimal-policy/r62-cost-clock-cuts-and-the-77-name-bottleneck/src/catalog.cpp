#define main oldmain
#include "base.cpp"
#undef main
struct Z{uint64_t a[3]{};auto operator<=>(const Z&)const=default;void put(int i){a[i/64]|=1ULL<<(i%64);}int sz()const{return __builtin_popcountll(a[0])+__builtin_popcountll(a[1])+__builtin_popcountll(a[2]);} Z operator&(Z y)const{return{{a[0]&y.a[0],a[1]&y.a[1],a[2]&y.a[2]}};}};
struct S{int n,b,m;vector<Tgt>T;Z full,H; S(char* file){ifstream f(file);f>>n>>b>>m;string s;for(int i=0;i<n;i++){f>>s;T.emplace_back(s);full.put(i);if(T.back().w==2)H.put(i);}} int wt(Z x){return x.sz()+(x&H).sz();} int hold(Z x,int b){return max(0,(b+1)*(1+bool((x&H).sz()))-wt(x));}
struct A{int k;string s;vector<Z>g;};vector<A>AQ[10];map<vector<Z>,int> cat[10];int nraw[10]{};
void add(int k,string s){int w=s.size();nraw[w]++;Q q(k,s);int labs[96],ar=0;Z g[96]{};for(int i=0;i<n;i++){int r=obs(q,T[i]),j=0;while(j<ar&&labs[j]!=r)++j;if(j==ar)labs[ar++]=r;g[j].put(i);}vector<Z>c(g,g+ar);sort(c.begin(),c.end());if(cat[w].emplace(c,AQ[w].size()).second)AQ[w].push_back({k,s,c});}
void fresh(){for(int w=1;w<=9;w++)if(!(m>>w&1)){int l=1;for(int i=0;i<w;i++)l*=10;for(int j=0;j<l;j++){string s=to_string(j);s=string(w-s.size(),'0')+s;for(int c=w==1?0:1;c<w;c++)add(128+c,s);add(137,s);add(138,s);add(139,s);}cerr<<w<<" "<<nraw[w]<<" "<<AQ[w].size()<<endl;cat[w].clear();}}
};
