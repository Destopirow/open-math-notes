#include "green.cpp"
#include "weighted.h"
int main(int ac,char**av){X x(av[1]);x.fresh();WE e(x);int U[78];for(int n=0;n<=77;n++)U[n]=e.dp(3,46)[n][0];int threshold=atoi(av[2]);ofstream surv("work/green.surv");for(int c=1;c<9;c++){auto&l=x.half(0,c);auto&r=x.half(c,9);int pass=0,mx=0;map<int,int>dd;for(auto&[g,a]:l)for(auto&[h,b]:r){int v=0;for(auto z:g)for(auto y:h)v+=U[(z&y).sz()];if(v>=threshold){surv<<128+c<<" "<<a+b<<" "<<v<<"\n";pass++;dd[v]++;}mx=max(mx,v);}cout<<"G "<<c<<" "<<l.size()<<" "<<r.size()<<" "<<mx<<" "<<pass<<endl;for(auto[v,n]:dd)cout<<"D "<<c<<" "<<v<<" "<<n<<"\n";}}
