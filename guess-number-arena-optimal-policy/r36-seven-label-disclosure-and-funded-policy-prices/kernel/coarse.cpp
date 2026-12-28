#include "exact.hpp"
// Exact values of a fixed union of old reply colors. No color is available within a block.
int main(int argc,char**argv){
 string t;int w,c;while(cin>>t>>w>>c){T.push_back(t);W.push_back(w);col.push_back(c);H+=w==2;}N=T.size();assert(N==47&&H==0);
 init();initcolor();assert(nc==7);int F=30;int b=stoi(argv[1]);bool allsets=argc<=2;int one=allsets?0:stoi(argv[2]);
 vector<int> inds;for(int mask=1;mask<128;mask++)if(allsets||mask==one)inds.push_back(mask);
 for(int mask:inds){U m=0;for(int i=0;i<nc;i++)if(mask>>i&1)m|=colorMask[i];int hi=val(rt(b,F),m),goal=max(1,hi-4),it=0;auto& rec=ex[b][F][m];
 while(rec.lb!=rec.ub){int u=solve(m,b,F,goal);goal=(max(rec.lb,0)+u+1)/2;if(++it>30)return 3;}
 cout<<mask<<" "<<pc(m)<<" "<<b<<" "<<rec.lb<<" "<<states<<" "<<pricecalls<<" "<<rec.p<<endl;
 }
}
