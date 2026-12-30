#include "bell6.hpp"
struct Full:Solver{using Solver::Solver;
void full6(){string q(6,'0');vector<vector<int>>ds(6);for(int j=0;j<6;j++){set<M>s;for(int d=0;d<10;d++){M x=0;for(int i=0;i<n;i++)if(pos[i][d]==j)x|=M(1)<<i;if(s.insert(x).second)ds[j].push_back(d);}}
 auto green=[&](auto&&self,int j)->void{if(j==6){for(int c=1;c<=5;c++)add(128+c,q);return;}for(int d:ds[j]){q[j]=48+d;self(self,j+1);}};green(green,0);
 int rcode[32]{};map<vector<int>,int> mp;for(int i=0;i<32;i++){vector<int>r;int é=0;for(int t=0;t<=5;t++)if(i>>t&1)é++;else if(é)r.push_back(é),é=0;sort(r.begin(),r.end());rcode[i]=mp.emplace(r,mp.size()).first->second;}
 unsigned short st[7][128]{},edge[7][128]{},yc[7][128]{}; M cells[64];int opmask=7;
 auto dfs=[&](auto&&self,int j)->void{if(j==6){for(int k=137;k<=139;k++){fill(cells,cells+16,0);int mx=0;for(int i=0;i<n;i++){int l=k==137?yc[6][i]:k==138?__builtin_popcount(st[6][i]):rcode[edge[6][i]];mx=max(mx,l);cells[l]|=M(1)<<i;}int m=0;for(int l=0;l<=mx;l++)if(cells[l])cells[m++]=cells[l];if(m<=1)continue;sort(cells,cells+m);string sig((char*)cells,m*sizeof(M));if(!seen[6].insert(sig).second)continue;by[6].push_back(A.size());A.push_back({k,6,q,{cells,cells+m}});}return;}
 for(int d=0;d<10;d++){q[j]=48+d;for(int i=0;i<n;i++){int v=pos[i][d],prev=j?pos[i][q[j-1]-48]:-2;yc[j+1][i]=yc[j][i]+(v>=0);edge[j+1][i]=j?edge[j][i]|((prev>=0&&v==prev+1)<<(j-1)):0;unsigned z=st[j][i],a=z|(v<0?0U:1U<<v);st[j+1][i]=a&~(a-((z<<1)|1));}self(self,j+1);}};dfs(dfs,0);
 stable_sort(by[6].begin(),by[6].end(),[&](int i,int j){return A[i].g.size()>A[j].g.size();});}
};
