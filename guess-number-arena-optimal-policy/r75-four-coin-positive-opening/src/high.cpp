#include "bank.hpp"
#include "high.hpp"
int main(){init();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}ofstream f("work/high.tsv");for(int a:high)f<<D[a].k<<" "<<D[a].q<<" "<<D[a].h<<"\n";int hi16=0;for(int a:high)hi16+=(D[a].h>=16);assert(hi16==4287);cout<<"physical >=13 dedup "<<high.size()<<endl;}
