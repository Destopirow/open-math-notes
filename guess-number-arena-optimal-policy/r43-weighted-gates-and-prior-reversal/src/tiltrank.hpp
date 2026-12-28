#pragma once
#include "tiltbank.hpp"
using Tab=array<array<short,10>,64>;map<pair<int,int>,Tab>rtm;map<tuple<int,int,int>,Tab>am;Tab &rt(int b,int F);Tab& al(int b,int F,int r){if(r==1)return rt(b,F);auto k=make_tuple(b,F,r);if(am.count(k))return am[k];auto&a=al(b,F,r/2),&c=al(b,F,r-r/2),&z=am[k];for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int x=0;x<=n;x++)for(int y=max(0,h-n+x);y<=min(h,x);y++)z[n][h]=max<int>(z[n][h],a[x][y]+c[n-x][h-y]);return z;}
Tab&rt(int b,int F){auto k=make_pair(b,F);if(rtm.count(k))return rtm[k];auto&a=rtm[k];for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)a[n][h]=max({0,(b+1)*(den+bonus*int(!!h))-den*n-bonus*h,(b-2)*(den*n+bonus*h)});if(b>=2)for(int w=1;w<=7;w++)if(F>>w&1){auto&t=al(b-1,F^(1<<w),ranks[w]);for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)a[n][h]=max(a[n][h],t[n][h]);}return a;}
inline int val(Tab&t,U m){return t[pc(m)][pc(m&HD)];}
