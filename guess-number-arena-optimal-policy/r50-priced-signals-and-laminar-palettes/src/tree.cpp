#include <bits/stdc++.h>
using namespace std;const int bad=-10000000;int K;struct Node{int b,s,h;vector<int>ch,ids,V;int W,H;int i(int k,int a,int d){assert(k>=0&&k<=K&&a>=0&&a<W&&d>=0&&d<H);return (k*W+a)*H+d;}int get(int k,int a,int d){if(a> s||d>h||a+d>K-k)return bad;return V[i(k,a,d)];}};vector<Node>T;vector<int>wt,col;int length0;
struct Triple{int k,a,d;};
void combine(int i,int k,vector<int>&A,vector<vector<pair<int,int>>>* history=nullptr){int L=K-k;auto&u=T[i];int W=min(L,u.s)+1,H=min(L,u.h)+1;A.assign(W*H,bad);A[0]=0;int curS=0,curH=0;for(int j:u.ch){auto&v=T[j];vector<int>B(W*H,bad);vector<pair<int,int>> best;if(history)best.resize(W*H,{-1,-1});
 for(int a=0;a<=min(L,curS);a++)for(int d=0;d<=min({L-a,curH,H-1});d++){int z=A[a*H+d];if(z<0)continue;
 for(int aa=0;aa<=min({L-a-d,v.s,W-1-a});aa++)for(int dd=0;dd<=min({L-a-d-aa,v.h,H-1-d});dd++){int nv=v.get(k,aa,dd);if(nv<0)continue;int ix=(a+aa)*H+d+dd;if(B[ix]<z+nv){B[ix]=z+nv;if(history)best[ix]={aa,dd};}}}if(history)history->push_back(move(best));curS+=v.s;curH+=v.h;A.swap(B);}}
void table(int i){auto&u=T[i];u.W=min(K,u.s)+1;u.H=min(K,u.h)+1;u.V.assign((K+1)*u.W*u.H,bad);for(int k=0;k<=K;k++){int L=K-k,H=min(L,u.h)+1;vector<int>A;if(u.ch.size())combine(i,k,A);
 for(int a=0;a<=min(L,u.s);a++)for(int d=0;d<=min(L-a,u.h);d++){int v=u.ch.size()?A[a*H+d]:(k>0||u.s+u.h==a+d?0:bad);
 if(!k && u.s+u.h!=a+d)v=bad;
 if(k>0&&a<u.s){int z=u.get(k-1,a+1,d);if(z>=0)v=max(v,u.b+z);}
 if(k>0&&d<u.h){int z=u.get(k-1,a,d+1);if(z>=0)v=max(v,2*u.b+z);}
 u.V[u.i(k,a,d)]=v;}}}
void trace(int i,vector<int> colors,vector<int>si,vector<int>di){auto &u=T[i];int k=colors.size(),a=si.size(),d=di.size();while(k){int v=u.get(k,a,d);if(a<u.s&&u.get(k-1,a+1,d)>=0&&u.b+u.get(k-1,a+1,d)==v){si.push_back(colors.back());colors.pop_back();a++;k--;}else if(d<u.h&&u.get(k-1,a,d+1)>=0&&2*u.b+u.get(k-1,a,d+1)==v){di.push_back(colors.back());colors.pop_back();k--;d++;}else break;}
 if(u.ch.empty()){for(int a:u.ids){auto&l=wt[a]==1?si:di;if(!l.empty()){col[a]=l.back();l.pop_back();}else{assert(k);col[a]=colors[0];}}assert(si.empty()&&di.empty());return;}
 vector<int>A;vector<vector<pair<int,int>>> history;combine(i,k,A,&history);int H=min(K-k,u.h)+1;assert(A[a*H+d]==u.get(k,a,d));for(int z=u.ch.size()-1;z>=0;z--){auto [aa,dd]=history[z][a*H+d];assert(aa>=0&&dd>=0);vector<int>ss(si.end()-aa,si.end()),ds(di.end()-dd,di.end());si.resize(a-=aa);di.resize(d-=dd);trace(u.ch[z],colors,ss,ds);}assert(a==0&&d==0);}
int main(int ac,char**av){K=atoi(av[1]);ifstream f("work/tree.txt"),g("work/world.txt");string t;int w,y;while(g>>t>>w>>y)wt.push_back(w);while(1){Node u;int nc,nn;if(!(f>>u.b>>u.s>>u.h>>nc))break;u.ch.resize(nc);for(auto&i:u.ch)f>>i;f>>nn;u.ids.resize(nn);for(auto&i:u.ids)f>>i;T.push_back(move(u));}for(int i=T.size()-1;i>=0;i--)table(i);
 for(int k=1;k<=K;k++){cout<<k<<" "<<T[0].get(k,0,0)<<endl;if(ac>2&&(string(av[2])=="all"||atoi(av[2])==k)){vector<int>palette(k);iota(palette.begin(),palette.end(),0);col.assign(wt.size(),-1);trace(0,palette,{},{});assert(find(col.begin(),col.end(),-1)==col.end());ofstream p("work/colors-"+to_string(k)+".txt");for(auto c:col)p<<c<<" ";p<<endl;}}}
