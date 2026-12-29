#include "catalog.cpp"
#include "weighted.h"
int main(int ac,char**av){S s(av[1]);s.fresh();WE u(s);for(int v=0;v<64;v++)if(!(v&~u.mask)){auto &a=u.dp(3,v);auto&b=u.dp(4,v);for(int n=0;n<=u.N;n++)for(int h=0;h<=min(n,u.H);h++)cout<<v<<" "<<n<<" "<<h<<" "<<a[n][h]<<" "<<b[n][h]<<"\n";}}
