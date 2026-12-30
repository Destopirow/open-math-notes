#include "close.hpp"
// Exclusively admissible bound for each genuine alias parent arm.
// Stop refining as soon as no surviving head could beat the arm-wide decrement threshold.
struct AB:Close{using Close::Close;
int rootpaid(int w){int v=0;for(int i:by[w]){int s=0;for(M z:A[i].g)if(cnt(z)==1)s+=mass(z);v=max(v,3*mass(all)+s);}return v;}
void run(){build();read6();init();prep(2);for(int F:{47,31}){int basepaid=grp==12?189:grp==13?234:grp==15?149:grp==16?160:4*mass(all);int pw=F==47?5:6;int pmax=max(basepaid,rootpaid(pw));int glob=pmax;int bestfresh=0;
 int cap[]={192,237,85,149,161,85,69,108};int threshold=cap[grp-12]-4;
 for(int w=1;w<=6;w++)if(F&bit(w)){int G=F^bit(w);auto&d=dp(5,G);int best=0,cheap=0,nguard=0,deep=0;for(int i:by[w]){auto&a=A[i];int u=0;for(M z:a.g)u+=d[ix(cnt(z&~heavy),cnt(z&heavy))];cheap=max(cheap,u);if(u>threshold&&u>best){nguard++;u=0;for(M z:a.g)u+=jsharp(z,5,G);if(u>threshold&&u>best){deep++;u=0;for(M z:a.g)u+=get(z,5,G);}}best=max(best,u);}bestfresh=max(bestfresh,best);glob=max(glob,best);cout<<"width "<<grp<<" "<<F<<" "<<w<<" "<<cheap<<" "<<nguard<<" "<<deep<<" "<<best<<endl;}
 cout<<"summary "<<grp<<" "<<F<<" "<<basepaid<<" "<<rootpaid(pw)<<" "<<bestfresh<<" "<<glob<<endl;
 }}
};int main(int ac,char**av){AB s(atoi(av[1]));s.run();}
