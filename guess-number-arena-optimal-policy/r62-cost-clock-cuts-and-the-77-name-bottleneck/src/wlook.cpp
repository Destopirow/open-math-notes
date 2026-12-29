#include "flow.cpp"
struct L:S{using S::S; struct K{Z z;int M;auto operator<=>(const K&)const=default;};map<K,int>C;Flow*f,*h;int mask;int t3[64][160][32]{},t4[64][160][32]{};string tag;
void load(){ifstream fi("work/"+tag+".wt");assert(fi);int M,n,h;while(fi>>M>>n>>h)fi>>t3[M][n][h]>>t4[M][n][h];}
int U4(Z z,int M){if(z.sz()==0)return 0;K key{z,M};if(auto it=C.find(key);it!=C.end())return it->second;
auto&u=f->dp(4,M);auto&v=h->dp(4,M);int best=hold(z,4),W=wt(z),n=z.sz(),hh=(H&z).sz();int paidUB=min(2*W,W+min(n,20-(n>20))+hh);best=max(best,paidUB);
for(int w=1;w<=9;w++)if(M>>w&1){int m2=M&~(1<<w);auto&u3=f->dp(3,m2);auto&v3=h->dp(3,m2);for(auto&a:AQ[w]){int s=0;for(Z y:a.g){auto r=y&z;int N=r.sz(),h=(r&H).sz();s+=min(u3[N]+v3[h],t3[m2][N][h]);}if(s>best)best=s;}}
return C[key]=min({best,u[n]+v[hh],t4[M][n][hh]});}
void run(int floor){load();fresh();Flow ff(*this,full),hh(*this,H);f=&ff;h=&hh;mask=1022^m;for(int w=1;w<=9;w++)if(mask>>w&1){int M=mask^(1<<w);auto&u=f->dp(4,M);auto&v=h->dp(4,M);map<int,int>dist;int hist=0,top=0,after=0;for(auto&a:AQ[w]){int ub=0;for(Z z:a.g){int s=z.sz(),h=(z&H).sz();ub+=min(u[s]+v[h],t4[M][s][h]);}if(ub>=floor){int t=0;for(Z z:a.g)t+=U4(z,M);cout<<"C "<<w<<" "<<ub<<" "<<t<<" "<<a.k<<" "<<a.s<<"\n";after+=t>=floor;ub=min(t,ub);hist++;}dist[ub]++;top=max(top,ub);}for(auto[k,n]:dist)cout<<"D "<<w<<" "<<k<<" "<<n<<"\n";cerr<<w<<" overlap "<<hist<<" after "<<after<<" max "<<top<<" states "<<C.size()<<endl;}}
};
int main(int ac,char**av){auto p=make_unique<L>(av[1]);p->tag=av[2];p->run(atoi(av[3]));}
