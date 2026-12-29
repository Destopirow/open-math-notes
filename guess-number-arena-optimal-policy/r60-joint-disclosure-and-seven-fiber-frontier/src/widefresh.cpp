#define WIDE_LIBRARY
#include "wide.cpp"
struct Strong:Wide{vector<int>Sp;map<tuple<B,int,int>,int>M2;
 int rep(B z,int b){int m=z.n(),h=(z&H).n(),W=m+h;int s=Sp[m]+min(Sp[m],h);return b>=3?min((b-2)*W,(b-3)*W+s+(b==3?h:0)):0;}
 int calc(B z,int b,int mask){int m=z.n(),h=(z&H).n(),W=m+h,stop=hold(m,h,b),cap=U(m,h,b,mask);if(m==1||b<=1||stop>=cap)return stop;auto key=make_tuple(z,b,mask);if(auto it=M2.find(key);it!=M2.end())return it->second;int best=max(stop,rep(z,b));for(int w=4;w>=1&&best<cap;w--)if(mask>>w&1)for(auto&a:rs[w]){int up=0,nz=0;B grp[34];for(B g:a.gs){B y=z&g;int m=y.n();if(m){grp[nz++]=y;up+=U(m,(y&H).n(),b-1,mask^(1<<w));}}if(nz<=1||up<=best)continue;int v=0;for(int j=0;j<nz;j++){B y=grp[j];int x=calc(y,b-1,mask^(1<<w));up-=U(y.n(),(y&H).n(),b-1,mask^(1<<w))-x;v+=x;if(up<=best)break;}best=max(best,v);if(best==cap)break;}assert(best<=cap);return M2[key]=best;}
 void work(int cut){int top=cut,ns=0;for(int w=1;w<=4;w++)for(auto&a:rs[w]){int coarse=0;for(B y:a.gs)coarse+=U4(y,30^(1<<w));if(coarse<=cut)continue;ns++;int v=0;for(B y:a.gs)v+=calc(y,4,30^(1<<w));if(v>top){top=v;cout<<"fresh "<<a.k<<" "<<a.q<<" "<<coarse<<" "<<v<<endl;}}cout<<"cap "<<top<<" tested "<<ns<<" masks "<<M2.size()<<endl;}
};
int main(int ac,char**av){ifstream f(av[1]),p(av[2]);Strong s;s.init(f);string id;p>>id;s.Sp.push_back(0);int h;while(p>>h)s.Sp.push_back(h);assert(s.Sp.size()==s.n+1);s.work(atoi(av[3]));}
