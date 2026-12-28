#define R46_GATE_LIB
#include "gate.cpp"
int main(int ac,char**av){init();load(av[1]);for(int w=1;w<=6;w++)for(auto&a:bank[w])rk[w]=max(rk[w],a.n);int na=atoi(av[2]);M sa=(1ull<<na)-1,sb=ALL^sa;for(int b:{6,5})for(M s:{sa,sb,ALL}){auto v=solve(s,b,94);cout<<b<<" "<<s<<" "<<v.l<<" "<<v.h<<" "<<plan(s,b,94)<<endl;}}
