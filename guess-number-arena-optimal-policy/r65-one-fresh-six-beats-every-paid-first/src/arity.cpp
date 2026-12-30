#define main profile_gen
#include "profile.cpp"
#undef main
int main(){ifstream z("work/profiles");int ww,t,r,cap,tail;while(z>>ww>>t>>r>>cap>>tail)env[t][ww].rank[r]=cap,env[t][ww].tail[r]=tail;dp();
for(int spent=0;spent<=6;spent++){int b=spent==0?5:6,F=126&~(1<<spent);int out[31]{};
 for(int t=0;t<2;t++){int n=N[t],d[277];fill(d,d+n+1,-10000);d[0]=0;for(int j=1;j<=30;j++){for(int i=n;i>=1;i--)for(int k=1;k<=i;k++)d[i]=max(d[i],d[i-k]+Ucap[t][b][F][k]);out[j]+=d[n];}}
 cout<<spent;for(int i=1;i<=30;i++)cout<<" "<<out[i];cout<<endl;}}
