// Exact raw capacities of second-read subposterior selections; joint first-read evaluation (complete fresh widths).
#define main portfolio_entry
#include "portfolio.cpp"
#undef main
struct A {int k,w;std::string s;std::vector<std::pair<int,int>> h;};
struct E {vector<Tgt>X;int n,W=0,heavy=0,M,b;vector<A>bank;int H[10][65]{};set<tuple<int,int,vector<pair<int,int>>>>seen; // keep only distinct unlabeled size/weight histograms at a given width and kind
 void add(int k,string w){Q q(k,w);map<int,pair<int,int>>h;for(auto&t:X){auto&x=h[obs(q,t)];x.first++;if(t.w==2)x.second++;}vector<pair<int,int>>g;for(auto&[y,z]:h)g.push_back(z);sort(g.rbegin(),g.rend());int wi=w.size();if(!seen.emplace(k,wi,g).second)return;
  if(!(M>>wi&1)){int a=g.size();vector<int>pre(a+1);for(int j=0;j<a;j++)pre[j+1]=pre[j]+g[j].first;
  for(int m=1;m<=n;m++)for(int s=min({a,m,n});s>H[wi][m];s--)if(m<=s+pre[a-s]){H[wi][m]=s;break;}}
  bank.push_back({k,wi,w,g});}
 int fresh(int exclude,int m){int z=0;for(int w=1;w<=9;w++)if(!(M>>w&1)&&w!=exclude)z=max(z,H[w][m]);return z;}
 int ub(int sz,int hv,int r,int exclude){int mass=sz+hv,hold=max(0,(r+1)*(1+!!hv)-mass);if(sz==1)return r*mass;if(r==1)return hold;int s=fresh(exclude,sz);if(r==2)return max(hold,min(mass,s+hv));if(r<1)abort();return max(hold,(r-2)*mass+s+min(s,hv));}
 void process(ostream&o,string ad){for(int w=1;w<=9;w++)if(!(M>>w&1)){if(w>5)abort();string s(w,'0');function<void(int)>fn=[&](int i){if(i==w){for(int c=w==1?0:1;c<w;c++)add(128+c,s);if(is_sorted(s.begin(),s.end()))add(137,s);add(138,s);add(139,s);return;}for(char c='0';c<='9';c++){s[i]=c;fn(i+1);}};fn(0);}
 for(int w=1;w<=9;w++)if(!(M>>w&1)){o<<ad<<" profile "<<w;for(int m=1;m<=n;m++)o<<" "<<H[w][m];o<<endl;}
 for(int w=1;w<=9;w++)if(!(M>>w&1))for(char type:string("GLRY")){int mx=-1,na=0,ideal=-1;string word;int kk;for(auto&a:bank){if(a.w!=w||((a.k<=136?'G':a.k==137?'Y':a.k==138?'L':'R')!=type))continue;int sc=0,prior=0;for(auto [sz,h]:a.h){sc+=ub(sz,h,b-1,w);prior+=sz==1?(b-1)*(sz+h):(b-2)*(sz+h);}ideal=max(ideal,prior);na++;if(sc>mx){mx=sc;word=a.s;kk=a.k;}}o<<ad<<" head "<<w<<" "<<type<<" "<<ideal<<" "<<mx<<" "<<kk<<" "<<word<<" "<<na<<endl;}
 // Relax first paid Y or LCS by output count. Conditional group populations and heavy counts assigned adversarially, but next query must have an available fresh-width heredity profile.
 for(int bins:{2,3,4,5,6,7,8,9}){vector<map<pair<int,int>,int>>dp(bins+1);dp[0][{0,0}]=0;for(int j=0;j<bins;j++)for(auto&[z,v]:dp[j])for(int s=0;s+z.first<=n;s++)for(int h=0;h<=min(s,heavy-z.second);h++){if(s-h>n-heavy-z.first+z.second)continue;auto k=make_pair(s+z.first,h+z.second);int u=v+(s?ub(s,h,b-2,0):0);dp[j+1][k]=max(u,dp[j+1][k]);}o<<ad<<" cardinal "<<bins<<" "<<dp[bins][{n,heavy}]<<endl;}
 }
};
#ifndef HEREDITY_LIB
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,q,t;int old,k;while(f>>ad){E e;f>>e.b>>e.M>>old>>k>>q>>e.n;for(int i=0;i<e.n;i++){f>>t;e.X.emplace_back(t);e.W+=e.X.back().w;e.heavy+=e.X.back().w==2;}e.process(o,ad);}}
#endif
