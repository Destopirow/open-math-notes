#define R46_GATE_LIB
#include "gate.cpp"
int main(int ac,char**av){init();load(av[1]);for(int w=1;w<=6;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);
 for(int b=4;b<=6;b++)for(int mask=0;mask<8;mask++){int F=14|(mask<<4);auto z=solve(ALL,b,F);cout<<b<<" "<<F<<" "<<z.l<<" "<<z.h<<" "<<plan(ALL,b,F)<<endl;}}
