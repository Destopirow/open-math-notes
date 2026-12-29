#define main inherited
#include "caps/portfolio.cpp"
#undef main
// Full width-six GREEN (all cuts), plus all literal 608*** in every mode.
int main(int ac,char**av){ifstream f(av[1]);vector<Tgt>T;string t;while(f>>t)T.emplace_back(t);assert(T.size()==231);int g[231];for(int j=0;j<231;j++){int x=obs(Q(130,"6082"),T[j]);g[j]=x==0?0:x==1?1:x==10?2:3;}
 struct Stat{int total=0,installed=0,cross=0,nonanch=0;int best=99999,bd,ba,bk,bv,md=99999,mv=99999;string w,mw;};map<int,Stat>stats;
 for(int z=0;z<1000000;z++){string w=to_string(z);w=string(6-w.size(),'0')+w;for(int k:{129,130,131,132,133,137,138,139}){if(k>=137&&w.substr(0,3)!="608")continue;int ct[4][32]{},ns=0,L[100];fill(L,L+100,-1);map<int,int>ls;Q a(k,w);for(int i=0;i<231;i++){int u=obs(a,T[i]);int v;if(k!=139){if(L[u]<0)L[u]=ns++;v=L[u];}else{v=ls.emplace(u,ls.size()).first->second;ns=ls.size();}ct[g[i]][v]+=T[i].w;}
 int best=99999,bestd=0,besta=0,md=99999;for(int ar=max(4,ns);ar<=min(30,max(4,ns+3));ar++){pair<int,int> top[3][3];for(int j=0;j<3;j++){fill(top[j],top[j]+3,make_pair(-1000,-1));for(int x=0;x<ar;x++){auto e=make_pair(ct[j][x]-ct[3][x],x);for(int h=0;h<3;h++)if(e>top[j][h])swap(e,top[j][h]);}}
 int mg=-9999;for(auto[v1,y]:top[0])for(auto[v2,v]:top[1])if(v!=y)for(auto[v3,z]:top[2])if(z!=y&&z!=v)mg=max(mg,v1+v2+v3);int d=164-mg;md=min(md,d);int u=475+ar+5*d;if(u<best){best=u;bestd=d;besta=ar;}}
 auto&s=stats[k];s.total++;s.installed+=(best<=523);s.cross+=(best<=577);s.nonanch+=(md>0&&best<=577);if(md&&best<s.best){s.best=best;s.bd=bestd;s.ba=besta;s.w=w;}if(md&&md<s.md){s.md=md;s.mv=best;s.mw=w;}}}
 for(auto&[k,s]:stats)cout<<k<<" "<<s.total<<" "<<s.installed<<" "<<s.cross<<" "<<s.nonanch<<" "<<s.best<<" "<<s.w<<" "<<s.bd<<" "<<s.ba<<" "<<s.md<<" "<<s.mw<<" "<<s.mv<<endl;
}
