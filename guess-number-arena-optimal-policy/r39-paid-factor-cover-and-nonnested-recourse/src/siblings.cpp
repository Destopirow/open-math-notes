#include "solver.hpp"
int main(){setup();for(int w:{1,2,3,4,6})build(w);for(int w:{5,7,8})build(w,true);sortRows();loadcuts();auto a=solve(ALL,6,94);auto p=plan(ALL,6,94);cout<<N<<" "<<wt(ALL)<<" "<<a.l<<" "<<a.h<<" "<<p<<endl;cerr<<"memo "<<prices.size()<<endl;}
