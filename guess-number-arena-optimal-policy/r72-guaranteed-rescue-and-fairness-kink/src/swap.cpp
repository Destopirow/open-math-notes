#define main mainFixed
#include "fixed.cpp"
#undef main
int main(){for(int i=0;i<18;i++){DP s(i);s.F=31;s.build();for(int f:{23,15,31})for(int safe:{0,1}){s.safe=safe;s.memo.clear();auto v=s.go(s.all,3,f).first;cout<<i<<" "<<f<<" "<<safe<<" "<<v<<" "<<max(v,s.mass(s.all))<<" "<<s.tree(s.all,3,f)<<endl;}}}
