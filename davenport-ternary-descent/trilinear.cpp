// H12. Enumerate all symmetric trilinear forms on F_3^3 up to basis change.
// g++ -std=c++17 -O3 trilinear.cpp -o trilinear && ./trilinear | python3 digits.py
// Vector codes use least-significant ternary digit for the first coordinate.
#include <algorithm>
#include <array>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <vector>
using namespace std;
using Cell=array<int,4>; using Tri=array<int,3>; using Mask=uint32_t;

const int P=3;
int Pw[11],permidx[3][3][3],ci[10],cj[10],ck[10],coef[10];
vector<int> reps;
void orbit(){
 Pw[0]=1;for(int a=1;a<=10;a++)Pw[a]=Pw[a-1]*P;
 int c=0;
 for(int i=0;i<3;i++)for(int j=0;j<=i;j++)for(int k=0;k<=j;k++){
   int t[3]={k,j,i};
   do permidx[t[0]][t[1]][t[2]]=c;while(next_permutation(t,t+3));
   ci[c]=i;cj[c]=j;ck[c]=k;c++;
 }
 vector<bool> used(Pw[10],false);
 for(int seed=1;seed<Pw[10];seed++)if(!used[seed]){
  reps.push_back(seed);
  vector<int> stack{seed};used[seed]=true;
  while(!stack.empty()){
    int z=stack.back();stack.pop_back();
    int cc[10];for(int i=0;i<10;i++)cc[i]=z/Pw[i]%P;
    // Coordinate cycle, swap, scaling and the transvection e_0 -> e_0+e_1.
    for(int op=0;op<4;op++){
      int value=0;
      for(int a=0;a<10;a++){
        int t[3]={ci[a],cj[a],ck[a]};int val=0;
        if(op==0){
          val=cc[permidx[(t[0]+1)%3][(t[1]+1)%3][(t[2]+1)%3]];
        }else if(op==1){
          int s[3]={1,0,2};val=cc[permidx[s[t[0]]][s[t[1]]][s[t[2]]]];
        }else if(op==2){
          val=cc[a];for(int i:t)if(i==0)val*=2;
        }else{
          // Replace k of m zero indices by 1, with binomial coefficient C(m,k).
          int m=(t[0]==0)+(t[1]==0)+(t[2]==0);
          val=cc[a];
          for(int k=1;k<=m;k++){
            t[3-k]=1;
            val+=cc[permidx[t[0]][t[1]][t[2]]]*(m==k?1:m);
          }
        }
        value+=(val%P)*Pw[a];
      }
      if(!used[value]){used[value]=true;stack.push_back(value);}
    }
  }
 }
 cout<<"Orbits "<<reps.size()<<endl;
}

constexpr int N=27,d=3,e[3]={1,3,9};
int mode,x[N][d],T[N][N][N];
Mask msk[N][N];
vector<vector<Tri>> req[4];
void make(int md){
 mode=md;for(int i=0;i<10;i++)coef[i]=md/Pw[i]%P;
 for(int i=0;i<N;i++)for(int j=0;j<d;j++)x[i][j]=i/e[j]%P;
 for(int i=0;i<N;i++)for(int j=0;j<N;j++){
  int g=0;
  for(int k=0;k<d;k++){
   int f=0;
   for(int a=0;a<d;a++)for(int b=0;b<d;b++){
    f+=coef[permidx[a][b][k]]*x[i][a]*x[j][b];
   }
   g+=e[k]*(f%P);
  }

  msk[i][j]=0;
  for(int l=0;l<N;l++){
   int u=0;for(int b=0;b<d;b++)u+=x[g][b]*x[l][b];
   T[i][j][l]=u%P;
   if(u%P==1)msk[i][j]|=Mask(1)<<l;
  }
 }

 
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
 int u=__builtin_ctz(m);
 m&=m-1;return u;
}

int V[12];
long long good;
bool check(int l){
 for(auto &v:req[l]){
  int u=0;
  for(auto [i,j,k]:v)u+=T[V[i]][V[j]][V[k]];
  if(u%P!=1)return false;
 }
 return true;
}
void solve(int l,Mask *M){

 Mask w=M[l];
 while(w){
  V[l+8]=nxt(w);
  if(!check(l))continue;
  if(l==3){
   ++good;cout<<"hit "<<mode<<" ";for(int i:V)cout<<i<<" ";cout<<endl;
  }else solve(l+1,M);
 }
}
void run(int md){
 make(md);vector<Cell>As,Bs;good=0;
 // Sort A; put a minimum of B first.
 for(int a=1;a<N;a++)for(int b=a;b<N;b++)for(int c=b;c<N;c++){
  if(T[a][b][c]!=1)continue;
  Mask w=msk[a][b]&msk[b][c]&msk[a][c];
  while(w){
   int f=nxt(w);if(f<c)continue;
   Cell A{a,b,c,f}; As.push_back(A);
   do Bs.push_back(A);while(next_permutation(A.begin()+1,A.end()));
  }
 }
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
 cout<<"type "<<mode<<" "<<As.size()<<" "<<Bs.size()<<" "<<good<<endl;
}
int main(){orbit();for(int i:reps)run(i);}
