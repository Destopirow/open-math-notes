#define main profile_gen
#include "profile.cpp"
#undef main
vector<Tgt>T;int packUb[2][31][277];int w0;
void start(){ifstream z("work/profiles");int ww,t,r,c,s;while(z>>ww>>t>>r>>c>>s)env[t][ww].rank[r]=c,env[t][ww].tail[r]=s;dp();for(int t=0;t<2;t++){int n=N[t];auto&d=packUb[t][0];fill(d+1,d+n+1,-10000);for(int j=1;j<=30;j++)for(int i=0;i<=n;i++){int v=-10000;for(int k=0;k<=i;k++)v=max(v,packUb[t][j-1][i-k]+Ucap[t][5][126][k]);packUb[t][j][i]=v;}}ifstream f("work/A10");string a;while(f>>a)T.emplace_back(a);}
