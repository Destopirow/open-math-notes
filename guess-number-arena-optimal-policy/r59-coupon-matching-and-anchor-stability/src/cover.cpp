#define main old_portfolio
#include "caps/portfolio.cpp"
#undef main
struct Ref{int k;string q;int cap;vector<int>x;int ar;};
struct Tot{long long all=0,anch=0,coarse=0,noise=0,nonanch=0,rank8=0,dominated=0,nonTie=0;int bestA=-1;string w="";int k=0,j=-1,dis=0,ar=0;};
int main(int ac,char**av){ifstream f(av[1]);vector<Tgt>t;string w;while(f>>w)t.emplace_back(w);int n=t.size();assert(n==231);vector<Ref>R={{130,"60823",540},{131,"60823",542},{130,"60824",550},{131,"60824",553},{132,"60825",519},{131,"6082",566}};
auto labels=[&](int k,const string&w,int*y){Q a(k,w);map<int,int>L;for(int i=0;i<n;i++)y[i]=L.emplace(obs(a,t[i]),L.size()).first->second;return (int)L.size();};for(auto&r:R){r.x.resize(n);r.ar=labels(r.k,r.q,r.x.data());}
map<int,Tot>stats;int W=0;int ah[250];for(int i=0;i<n;i++){int x=obs(Q(130,"6082"),t[i]);ah[i]=x==0?0:x==1?1:x==10?2:3;W+=t[i].w;}assert(W==235);
for(int z=0;z<100000;z++){string w=to_string(z);w=string(5-w.size(),'0')+w;
for(int k:{129,130,131,132,137,138,139}){int y[250];int ar=labels(k,w,y);assert(ar<=30);int ct[4][30]{};for(int i=0;i<n;i++)ct[ah[i]][y[i]]+=t[i].w;
bool anchored=true;for(int i=0;i<3;i++){bool hit=false;for(int j=0;j<ar;j++)if(ct[i][j]==(int[]){52,57,55}[i]&&ct[3][j]==0&&ct[(i+1)%3][j]==0&&ct[(i+2)%3][j]==0)hit=true;anchored&=hit;}
int best=9999,bj=-1,bd=-1,zero=9999,relative=9999;for(int j=0;j<int(R.size());j++){auto&r=R[j];int c[16][30]{},mx[16]{},correct=0;for(int i=0;i<n;i++){int g=r.x[i];int h=(c[g][y[i]]+=t[i].w);if(h>mx[g]){correct+=h-mx[g];mx[g]=h;}}
 int d=W-correct; relative=min(relative,(j==5?198:r.cap-353-5)+6*d);int u=r.cap+6*d;if(d==0)zero=min(zero,u);if(u<best){best=u;bj=j;bd=d;}}
 Tot&s=stats[k];s.all++;s.anch+=anchored;s.dominated+=(!anchored&&relative<=198);s.nonTie+=(!anchored&&relative<198);if(best<=577){if(zero<=577)s.coarse++;else s.noise++;s.nonanch+=!anchored;s.rank8+=(ar>=8&&!anchored);if(zero>577&&!anchored&&ar>s.bestA){s.bestA=ar;s.w=w;s.k=k;s.j=bj;s.dis=bd;s.ar=ar;}}}}
 for(auto[k,s]:stats)cout<<k<<" "<<s.all<<" "<<s.anch<<" "<<s.coarse<<" "<<s.noise<<" "<<s.nonanch<<" "<<s.rank8<<" "<<s.w<<" "<<s.j<<" "<<s.dis<<" "<<s.ar<<" "<<s.dominated<<" "<<s.nonTie<<endl;
}
