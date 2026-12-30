#include "bank.hpp"
#include "cover.hpp"
struct Q{int w;vector<unsigned>p;bool keep;};int wt[1<<17];struct C{vector<Q>bank;vector<int>wix[10];map<pair<unsigned,int>,bool>sep;map<pair<unsigned,int>,int>best;unsigned ghost;int aa,n,bb;
 void init0(int i0,int i1){aa=i0;bb=i1;V ids;for(int i:all)if(reply(129,"04",i)==11&&i!=i1)ids.push_back(i);n=ids.size();assert(n==17);for(int j=0;j<n;j++)if(ids[j]==aa)ghost=1u<<j;wt[0]=0;for(int m=1;m<1<<n;m++){int j=__builtin_ctz(m);wt[m]=wt[m&(m-1)]+(ids[j]==aa?0:1+(T[ids[j]].size()==7));}
 for(int w:{1,3,5}){set<pair<vector<unsigned>,bool>>seen;for(int a:cheap[w]){Q v;v.w=w;v.keep=D[a].l[aa]==D[a].l[bb];map<int,unsigned>cells;for(int j=0;j<n;j++)cells[D[a].l[ids[j]]]|=1u<<j;for(auto [l,m]:cells)v.p.push_back(m);if(v.p.size()<2)continue;sort(v.p.begin(),v.p.end());if(!seen.emplace(v.p,v.keep).second)continue;wix[w].push_back(bank.size());bank.push_back(move(v));}sort(wix[w].begin(),wix[w].end(),[&](int a,int b){return bank[a].p.size()>bank[b].p.size();});}}
 bool one(unsigned g,int f){int n=pc(g);if(n<2)return true;auto [it,ins]=sep.try_emplace({g,f},false);if(!ins)return it->second;for(int w:{1,3,5})if(f&bit(w))for(int a:wix[w]){auto&q=bank[a];if(q.p.size()<n)break;if((g&ghost)&&!q.keep)continue;bool ok=true;for(auto p:q.p){auto x=p&g;if(x&(x-1)){ok=false;break;}}if(ok)return it->second=true;}return false;}
 int three(unsigned g,int f){if(pc(g)==1)return 3*wt[g];if(one(g,f))return 2*wt[g];auto [it,ins]=best.try_emplace({g,f},wt[g]);if(!ins)return it->second;int&v=it->second;
 // Every paid final revelation is optimistically assumed to identify all items (including the ghost); never an underestimate.
 for(int w:{1,3,5})if(f&bit(w))for(int a:wix[w]){auto&q=bank[a];if((g&ghost)&&!q.keep)continue;int sc=wt[g];bool ok=true;for(auto p:q.p){unsigned x=p&g;if(!x)continue;if(pc(x)==1)sc+=wt[x];else if(!one(x,f^bit(w))){ok=false;break;}}if(ok)v=max(v,sc);}return v;}
 int top(){int v=0;unsigned g=(1u<<n)-1;for(int w:{1,3,5})for(int a:wix[w]){auto&q=bank[a];if(!q.keep)continue;int val=0;for(auto x:q.p)val+=three(x,21^bit(w));v=max(v,val);}return v;}
};
int main(){init();bank();set<string>names={"046251873","046257381","046351278","046351872"};for(int a:all)for(int b:all)if(a<b&&names.count(T[a])&&names.count(T[b])){C c;c.init0(a,b);int upper=c.top();cout<<"contract "<<T[a]<<" "<<T[b]<<" cheap-first loose-paid UB "<<upper<<"\n";}}
