#define R46_GATE_LIB
#include "gate.cpp"
int main(int ac,char**av){init();load(av[1]);int F=atoi(av[2]);for(int w=1;w<=6;w++)for(auto const&a:bank[w])rk[w]=max(rk[w],a.n);
auto V=solve(ALL,6,F);int sh=0;for(int w=1;w<=6;w++)if(!(F>>w&1))for(auto&a:bank[w]){int s=0;for(int j=0;j<a.n;j++)if(pc(a.g[j])==1)s+=W(a.g[j]);sh=max(sh,s);}
cout<<F<<" "<<V.l<<" "<<V.h<<" "<<sh<<" "<<plan(ALL,6,F)<<endl;}
