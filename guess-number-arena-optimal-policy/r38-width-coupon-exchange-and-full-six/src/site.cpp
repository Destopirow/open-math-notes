#include "exact.hpp"
int main(int argc,char**argv){
 string t;int w,z;while(cin>>t>>w>>z){T.push_back(t);W.push_back(w);col.push_back(z);H+=w==2;}N=T.size();assert(N>0&&N<=47&&argc==3);init();initcolor();
 int F=stoi(argv[1]),goal=stoi(argv[2]);int u=solve(all,5,F,goal,true);auto&a=ex[5][F][all];cout<<a.lb<<" "<<u<<" "<<states<<" "<<pricecalls<<" "<<leaves<<" "<<a.p<<endl;}
