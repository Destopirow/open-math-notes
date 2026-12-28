#pragma once
#include "game.hpp"
struct Half{string q,l;}; vector<Half> half(int c,int n,bool left){vector<Half>out;unordered_set<string>used;for(int x=0,lim=pow(10,n);x<lim;x++){string v=ds(x,n),q=left?v+char('0'+c):char('0'+c)+v,l(N,0);for(int j=0;j<n;j++)for(int i=0;i<N;i++)if(pos[i][q[j]-48]&&pos[i][q[j]-48]+1==pos[i][q[j+1]-48])l[i]|=1<<j;if(used.insert(l).second)out.push_back({q,l});}return out;}
