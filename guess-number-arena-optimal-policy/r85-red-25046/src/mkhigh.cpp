#include "bank.hpp"
#include "high.hpp"
int main(){init();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}ofstream f("work/high.tsv");for(int a:high)f<<D[a].k<<" "<<D[a].q<<" "<<D[a].h<<"\n";assert(high.size()==146700);}
