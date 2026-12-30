#include "noerror.hpp"
M criticalMask=0;int cap=0;
int guard(M z,int n,int b,int W,int Hw){if(b<=2||!cap||(z & ~criticalMask)||n<=cap)return max(0,(b-2)*W); // scalar reduced cost valid for all b>=3 (including b=3) by layer
 auto one=[&](int n){return n<=cap?(b-2)*n:(b-3)*n+cap-1;};
 return min(longPay,shortPay)*one(n)+abs(shortPay-longPay)*one(longPay>shortPay?n-Hw:Hw);}
int main(int ac,char**av){cap=atoi(av[1]);Solver s(13);s.build();map<int,M>g;for(int j=0;j<s.n;j++)g[s.label(130,"840651",s.pos[j])]|=M(1)<<j;criticalMask=g[11];assert(cnt(criticalMask)==19);
 while(cin>>longPay>>shortPay){assert(longPay>=0&&shortPay>=0&&(longPay||shortPay)); memset(s.tab,0,sizeof s.tab); for(auto& l:s.ranks)for(auto& w:l)w.clear();s.init();s.memo.clear();s.sharpMemo.clear();int sum=0,upper=0;ostringstream out;out<<"[130,\"840651\",[";int i=0;for(auto [r,z]:g){auto p=s.solve(z,5,23);sum+=p.v;upper+=p.u;cerr<<longPay<<"/"<<shortPay<<" row "<<r<<" "<<p.v<<" "<<p.u<<endl;if(p.i<0)continue;if(i++)out<<',';out<<"[\""<<s.T[lo(z)]<<"\",";s.emit(out,z,5,23,p.i);out<<"]";}out<<"]]";cout<<longPay<<" "<<shortPay<<" "<<sum<<" "<<upper<<" "<<out.str()<<endl;}}
