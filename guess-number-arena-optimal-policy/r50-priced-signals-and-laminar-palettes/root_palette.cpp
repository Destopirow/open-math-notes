// Independent exact palette DP: reserve a batch of local labels before descending.
#include <bits/stdc++.h>
using namespace std;
const int Q=21,BAD=-1000000;
struct Node{int b,n,h;vector<int> ch;int A,D;vector<int> F;int get(int k,int a,int d) const {if(k<0||a<0||d<0||a>=A||d>=D||k+a+d>Q)return BAD;return F[(k*A+a)*D+d];}};
vector<Node>T;
int main(){
 ifstream f("root_tree.txt");int b,n,h,c;
 while(f>>b>>n>>h>>c){Node u;u.b=b;u.n=n;u.h=h;u.ch.resize(c);for(auto &j:u.ch)f>>j;T.push_back(move(u));}
 for(int v=T.size()-1;v>=0;--v){auto &u=T[v];u.A=min(u.n,Q)+1;u.D=min(u.h,Q)+1;int A=u.A,D=u.D;u.F.assign((Q+1)*A*D,BAD);vector<int> H((Q+1)*A*D,BAD);
 auto idx=[&](int k,int a,int d){return (k*A+a)*D+d;};
 for(int k=0;k<=Q;k++){
   int lim=Q-k;
   if(u.ch.empty()){
     for(int a=0;a<A&&a<=lim;a++)for(int d=0;d<D&&a+d<=lim;d++)if(k>0||a+d==u.n+u.h)H[idx(k,a,d)]=0;
   }else{
     vector<int> acc(A*D,BAD);acc[0]=0;int ns=0,nh=0;
     for(int j:u.ch){auto &z=T[j];vector<int> nxt(A*D,BAD);
       for(int a=0;a<=min(ns,lim);a++)for(int d=0;d<=min(nh,lim-a);d++)if(acc[a*D+d]>=0){
         for(int e=0;e<=min(z.n,lim-a-d);e++)for(int g=0;g<=min(z.h,lim-a-d-e);g++){
           int w=z.get(k,e,g);if(w>=0)nxt[(a+e)*D+d+g]=max(nxt[(a+e)*D+d+g],w+acc[a*D+d]);
         }
       }
       acc.swap(nxt);ns+=z.n;nh+=z.h;
     }
     for(int a=0;a<A&&a<=lim;a++)for(int d=0;d<D&&a+d<=lim;d++)H[idx(k,a,d)]=acc[a*D+d];
   }
 }
 for(int k=0;k<=Q;k++)for(int a=0;a<A&&a+k<=Q;a++)for(int d=0;d<D&&a+d+k<=Q;d++){
   int best=BAD;
   // A local reservation can remove any r singles + s doubles,
   // consuming r+s labels before distributing ancestor omissions/these names.
   for(int r=0;r<=min(k,u.n-a);r++)for(int s=0;s<=min(k-r,u.h-d);s++){
      int z=H[idx(k-r-s,a+r,d+s)];if(z>=0)best=max(best,z+u.b*(r+2*s));
   }
   u.F[idx(k,a,d)]=best;
 }
 }
 for(int k=1;k<=Q;k++)cout<<k<<" "<<T[0].get(k,0,0)<<"\n";
}
