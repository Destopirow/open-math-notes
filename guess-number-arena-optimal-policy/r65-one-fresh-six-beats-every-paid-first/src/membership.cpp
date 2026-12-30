#define main profile_gen
#include "profile.cpp"
#undef main
int main(){ifstream z("work/profiles");int ww,t,r,cap,tail;while(z>>ww>>t>>r>>cap>>tail)env[t][ww].rank[r]=cap,env[t][ww].tail[r]=tail;dp();
for(int spent=0;spent<=6;spent++){int b=spent==0?5:6,F=126&~(1<<spent);int n[]={256,8,6,6};int u=0;cout<<spent;for(int i=0;i<4;i++){int z=Ucap[0][b][F][n[i]]*(1+(i>0));u+=z;cout<<" "<<z;}cout<<" oracle "<<u<<endl;}}
