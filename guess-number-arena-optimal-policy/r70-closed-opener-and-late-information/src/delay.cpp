#include "close.hpp"
using Vec=array<int,41>;
struct Late:Close{
 using Close::Close;M left=0;Vec optimum;array<int,41>head;map<tuple<M,int,int>,int> dbg; 
 int V(M t,int b,int G,int level){if(!t)return 0;return level==0?joint(t,b,G):level==1?jsharp(t,b,G):get(t,b,G);}
 Vec envelope(int i,int level){auto&a=A[i];int G=55^bit(a.w);Vec v{};for(M y:a.g){int cost=mass(y);int z=V(y,5,G,level);M l=y&left,r=y&~left;int zz=l&&r?V(l,5,G,level)+V(r,5,G,level):z;int w=max(z,zz);Vec n=v;for(int j=0;j<=40;j++){n[j]=v[j]+z;if(l&&r&&j>=cost)n[j]=max(n[j],v[j-cost]+w);}v=n;}return v;}
 bool candidate(const Vec &v){for(int j=0;j<=40;j++)if(v[j]>optimum[j])return true;return false;}
 void run(){build();read6();init();prep(2);for(int j=0;j<n;j++)if(label(130,"4046",pos[j])==2)left|=M(1)<<j;assert(mass(left)==20&&mass(all^left)==20);
 for(int w:{1,2,3,5,6}){A.push_back({137,w,string(w,'0'),{all}});by[w].push_back(A.size()-1);}optimum.fill(-1000);head.fill(-1);struct U{int i,h;};vector<U> bank;int total=0,sh=0,deep=0;
 for(int w:{1,2,3,5,6})for(int i:by[w]){++total;Vec v=envelope(i,0);bank.push_back({i,v[0]+v[40]});}sort(bank.begin(),bank.end(),[](U a,U b){return a.h!=b.h?a.h>b.h:a.i<b.i;});
 for(auto [i,h]:bank){Vec v=envelope(i,0);if(!candidate(v))continue;sh++;v=envelope(i,1);if(!candidate(v))continue;deep++;v=envelope(i,2);for(int j=0;j<=40;j++)if(v[j]>optimum[j]){optimum[j]=v[j];head[j]=i;}}
 cout<<"BOUNDS "<<total<<" "<<sh<<" "<<deep<<endl;for(int c=0;c<=40;c++){int i=head[c];auto&a=A[i];cout<<"B "<<c<<" "<<optimum[c]<<" "<<a.k<<" "<<a.word<<endl;}set<int>chosen(head.begin(),head.end());for(int i:chosen){auto&a=A[i];int G=55^bit(a.w);for(M z:a.g){for(int side=0;side<3;side++){M y=z&(side==0?all:side==1?left:~left);if(!y)continue;int u=get(y,5,G),j=tree(y,5,G);cout<<"ROW "<<a.k<<" "<<a.word<<" "<<z<<" "<<side<<" "<<y<<" "<<mass(y)<<" "<<u<<" ";if(j==-2)cout<<"HOLE";else emit(cout,y,5,G,j);cout<<endl;}}}
 }
};int main(){Late l(20);l.run();}
