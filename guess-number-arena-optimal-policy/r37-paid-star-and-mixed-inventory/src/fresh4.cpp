// At b3, value if the first query is fresh can be priced exactly: its b2
// children have only one last fresh move that can beat stopping. A paid b3
// test has continuation value at most total mass (only one credit remains).
#define main inherited_main
#include "game4.cpp"
#undef main
unordered_map<U,int> supCache[32];int sup3(U m,int F){auto&c=supCache[F];auto it=c.find(m);if(it!=c.end())return it->second;int best=max(stop(m,3),mass(m));for(int w=1;w<=4;w++)if(F>>w&1)for(int id:bank[w]){auto &r=R[id];int u=0;for(U a:r.bins)if(a&=m)u+=upper2(a);if(u<=best)continue;int v=0;for(U a:r.bins)if(a&=m){int z=go(a,2,F^(1<<w)).v;u+=z-upper2(a);v+=z;if(u<=best)break;}if(v>best)best=v;}return c[m]=best;}
int main(int argc,char**argv){string t;int w,c;while(cin>>t>>w>>c){T.push_back(t);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();init();int F=14;
if(argc>1){ifstream f(argv[1]);int k;while(f>>k>>t)add(k,t);}for(int w=1;w<=9;w++)for(int j:bank[w])paidHeads.push_back(j);sort(paidHeads.begin(),paidHeads.end(),[](int x,int y){return R[x].bins.size()!=R[y].bins.size()?R[x].bins.size()>R[y].bins.size():x<y;});int lo=-1,hi=-1,ir=-1,ih=-1;for(int w=1;w<=3;w++)for(int j:bank[w]){auto&r=R[j];int l=0,h=0;for(auto g:r.bins){l+=go(g,3,F^(1<<w)).v;h+=sup3(g,F^(1<<w));}if(l>lo){lo=l;ir=j;}if(h>hi){hi=h;ih=j;}}auto&r=R[ir];string p="["+to_string(r.k)+",\""+r.q+"\",[";bool first=true;for(auto g:r.bins){string t=plan(g,3,F^(1<<r.w));if(t!="null"){if(!first)p+=",";first=false;p+="[\""+T[ix(g)]+"\","+t+"]";}}cout<<lo<<" "<<hi<<" "<<p+"]]"<<endl;cerr<<R[ih].k<<" "<<R[ih].q<<" "<<hi<<endl;}
