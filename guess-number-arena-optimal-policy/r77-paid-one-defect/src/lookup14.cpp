#include "bank.hpp"
#include "high.hpp"
int main(){init();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}assert(high.size()==146700);set<string>names={"0468523","046852317","046857312","0468593","1468503","146850327","146852307","146857302","146857320","246750318","276850314","746850312","746852310","9468503"};V ids;for(int i=0;i<129;i++)if(names.count(T[i]))ids.push_back(i);assert(ids.size()==14);
 ofstream f("work/lookup14");int num=0;for(int a:high){auto&o=D[a];unsigned bits=0;for(int i:ids)bits|=1u<<o.l[i];if(__builtin_popcount(bits)==14){f<<o.k<<" "<<o.q<<"\n";num++;}}cout<<"14-name paid injections, all high >=13 canonical "<<num<<endl;}
