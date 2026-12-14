// D(C_6^4), twelve odd binary classes: exhaustive trilinear tensor replay.
// g++ -std=c++17 -O3 tensors.cpp -o tensors && ./tensors | python3 check.py
// Vector codes use least-significant ternary digit for the first coordinate.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
using Cell=array<int,4>; using Tri=array<int,3>; using Mask=__uint128_t;
int N,d,mode,x[81][4],plusv[81][81],T[81][81][81],D[81][81];
Mask msk[81][81];
vector<Cell> autos;
int e[4]={1,3,9,27};
vector<vector<Tri>> req[4];
// Images of the basis: diagonal contractions vanish and distinct values agree.
void aut(int step,Cell v){
 if(step==d){autos.push_back(v);return;}
 if(step>3)abort();
 for(int z=1;z<N;z++){
  if(D[z][z])continue;
  bool ok=true;
  for(int i=0;i<step;i++)for(int j=0;j<i;j++)
   if(T[z][v[i]][v[j]]!=T[e[step]][e[i]][e[j]])ok=false;
  if(ok){v[step]=z;aut(step+1,v);}
 }
}
// Modes 2,3,4,5 are the four normal forms in the accompanying proof.
void make(int md){
 mode=md;d=min(4,md);N=e[d-1]*3;
 for(int i=0;i<N;i++)for(int j=0;j<d;j++)x[i][j]=i/e[j]%3;
 for(int i=0;i<N;i++)for(int j=0;j<N;j++){
  int s=0;for(int k=0;k<d;k++)s+=e[k]*((x[i][k]+x[j][k])%3);
  plusv[i][j]=s;
  int g=0;
  for(int k=0;k<d;k++){
   int f=0;
   for(int a=0;a<d;a++)for(int b=0;b<d;b++){
    bool take=mode==2?a+b+k==1 : a!=b&&a!=k&&b!=k&&(mode!=4||a==3||b==3||k==3);
    if(take)f+=x[i][a]*x[j][b];
   }
   g+=e[k]*(f%3);
  }
  D[i][j]=g;
  msk[i][j]=0;
  for(int l=0;l<N;l++){
   int u=0;for(int b=0;b<d;b++)u+=x[g][b]*x[l][b];
   T[i][j][l]=u%3;
   if(u%3==1)msk[i][j]|=Mask(1)<<l;
  }
 }
 autos.clear();
 if(mode>=3)aut(0,{});
 // Group the 220 triples into cosets of the binary row space.
 map<int,vector<Tri>> cls;
 for(int i=0;i<12;i++)for(int j=0;j<i;j++)for(int k=0;k<j;k++){
  int u=(1<<i)|(1<<j)|(1<<k),best=u;
  for(int v=0;v<16;v++){
   int t=u;
   for(int h=0;h<12;h++)if(__builtin_parity((h+4)&v))t^=1<<h;
   if(__builtin_popcount(t)==3)best=min(best,t);
  }
  cls[best].push_back({i,j,k});
 }
 if(cls.size()!=116)abort();
 for(auto &u:req)u.clear();
 for(auto &[u,v]:cls){
  int h=0;
  for(auto &t:v)h=max(h,t[0]-8);
  req[h].push_back(v);
 }
}
int nxt(Mask &m){
 int u=(uint64_t)m?__builtin_ctzll(m):64+__builtin_ctzll((uint64_t)(m>>64));
 m&=m-1;return u;
}
long long nodes[6];
int V[12];
long long good;
bool check(int l){
 for(auto &v:req[l]){
  int u=0;
  for(auto [i,j,k]:v)u+=T[V[i]][V[j]][V[k]];
  if(u%3!=1)return false;
 }
 return true;
}
void solve(int l,Mask *M){
 nodes[l]++;
 Mask w=M[l];
 while(w){
  V[l+8]=nxt(w);
  if(!check(l))continue;
  if(l==3){
   ++good;cout<<"hit: ";for(int i:V)cout<<i<<" ";cout<<endl;
  }else solve(l+1,M);
 }
}
void run(int md){
 make(md);vector<Cell>As,Bs;good=0;fill(nodes,nodes+6,0);
 // A sorted up to tensor automorphisms; B has its minimum first.
 for(int a=1;a<N;a++)for(int b=a;b<N;b++)for(int c=b;c<N;c++){
  if(T[a][b][c]!=1)continue;
  Mask w=msk[a][b]&msk[b][c]&msk[a][c];
  while(w){
   int f=nxt(w);if(f<c)continue;
   Cell A{a,b,c,f};bool can=true;
   for(auto &u:autos){
    Cell r{};
    for(int j=0;j<4;j++)for(int h=0;h<d;h++)for(int q=0;q<x[A[j]][h];q++)r[j]=plusv[r[j]][u[h]];
    sort(r.begin(),r.end());
    if(r<A){can=false;break;}
   }
   if(can)As.push_back(A);
   do Bs.push_back(A);while(next_permutation(A.begin()+1,A.end()));
  }
 }
 cout<<"type "<<mode<<" auto="<<autos.size()<<" A="<<As.size()<<" B="<<Bs.size()<<endl;
 for(auto &A:As){
  copy(A.begin(),A.end(),V);
  for(auto &B:Bs){
   // Singleton triples (A_i,B_j,C_(i xor j)) restrict each C in advance.
   Mask M[4];bool ok=true;
   for(int k=0;k<4;k++){
    M[k]=~Mask(0);
    for(int i=0;i<4;i++)M[k]&=msk[A[i]][B[k^i]];
    if(!M[k]){ok=false;break;}
   }
   if(!ok)continue;
   copy(B.begin(),B.end(),V+4);solve(0,M);
  }
 }
 cout<<"type "<<mode<<" good="<<good<<" nodes=";
 for(auto u:nodes)cout<<u<<" ";cout<<endl;
}
int main(){for(int i=2;i<=5;i++)run(i);}
