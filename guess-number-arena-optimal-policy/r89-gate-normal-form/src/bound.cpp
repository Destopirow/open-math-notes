#include "prefix.hpp"
// A lower certificate T for one more paid/fresh read on any dirty cell S:
// quota on clean colors vs arity; disjoint colors/required pairs that any read still collides.
const int K=16, B=12; constexpr int cap=812;
struct Class{int w,k,h=0;V qs;vector<pair<int,int>> pairs;vector<vector<unsigned char>> tbl;
 void init(){vector<int>sample;for(int i=0;i<qs.size();i+=max(1,(int)qs.size()/100))sample.push_back(qs[i]);
 vector<tuple<int,int,int>> edges;for(int i:WI)for(int j=0;j<i;j++)if(target[i]!=target[j]||find(E.begin(),E.end(),make_pair(i,j))!=E.end()||find(E.begin(),E.end(),make_pair(j,i))!=E.end()){int x=0;for(int a:sample)x+=bank[a].L[i]!=bank[a].L[j];edges.emplace_back(x,i,j);}sort(edges.begin(),edges.end());
 int used[375]{};for(auto [n,i,j]:edges)if(!used[i]&&!used[j]){used[i]=used[j]=1;pairs.push_back({i,j});}int s=(pairs.size()+K-1)/K;assert(s<=B);tbl.resize(s);
 for(int b=0;b<s;b++){int z=min(K,(int)pairs.size()-b*K),N=1<<z;auto&f=tbl[b];f.assign(N,0);
 for(auto a:qs){int M=0;for(int t=0;t<z;t++){auto [i,j]=pairs[b*K+t];M|=(bank[a].L[i]!=bank[a].L[j])<<t;}f[M]=1;}
 for(int t=1;t<N;t*=2)for(int m=0;m<N;m+=2*t)for(int a=0;a<t;a++)f[m+a]|=f[m+a+t];
 for(int m=0;m<N;m++)if(f[m])f[m]=__builtin_popcount(m);else {int u=0;for(int t=m;t;t&=t-1)u=max(u,(int)f[m^(t&-t)]);f[m]=u;}
 for(int m=0;m<N;m++)f[m]=__builtin_popcount(m)-f[m];}}
};
int main(int ac,char**av){setup();map<pair<int,int>,Class>classes;int ix=0;for(auto&q:bank){int k=q.k<=136?128:q.k;auto&r=classes[{(int)q.q.size(),k}];r.k=k;r.w=q.q.size();r.h=max(r.h,q.h);r.qs.push_back(ix++);}for(auto&[_,p]:classes)p.init();cerr<<"blocks ready"<<endl;
 map<pair<int,string>,int>cnt;int least=9999;int eq=0;ofstream survivors("work/survivors.tsv");
 for(int ki=0;ki<(int)bank.size();ki++){auto&q=bank[ki];int wid=q.q.size();bool cons=true;int hl=-1;for(int i:WI)if(D[i].site==1){if(hl>=0&&q.L[i]!=hl)cons=false;hl=q.L[i];}if(cons&&wid>=4){cnt[{wid,"project"}]++;continue;}
 int cells[32][80]{},W[32]{},d=amb(q,WI,127);assert(q.h<32);for(int i:WI){unsigned l=q.L[i];W[l]+=w[i];cells[l][target[i]]+=w[i];}for(int j=0;j<q.h;j++)sort(cells[j],cells[j]+80,greater<int>());int lo[32];copy(W,W+q.h,lo);
 for(auto&[_,p]:classes){if(p.w==wid)continue;int lbound[32]{};bool useful=false;for(int j=0;j<q.h;j++){if(cells[j][p.h])lbound[j]=accumulate(cells[j]+p.h-1,cells[j]+80,0);useful|=lbound[j]<lo[j];}if(!useful)continue;
 int m[32][B]{};int a=0;for(auto [i,j]:p.pairs){int u=q.L[i];if(u==q.L[j])m[u][a/K]|=1<<(a%K);a++;}
 for(int j=0;j<q.h;j++)if(lbound[j]<lo[j]){int loss=0;for(int b=0;b<p.tbl.size();b++)loss+=p.tbl[b][m[j][b]];lo[j]=min(lo[j],max(2*loss,lbound[j]));}}
 int L=400+d+accumulate(lo,lo+q.h,0);
 if(L<=cap){cnt[{wid,"surv"}]++;survivors<<ki<<" "<<wid<<" "<<q.k<<" "<<q.q<<" "<<d<<" "<<L<<"\n";}else cnt[{wid,"pruned"}]++;
 }
 for(auto[k,n]:cnt)cout<<k.first<<" "<<k.second<<" "<<n<<endl;
}
