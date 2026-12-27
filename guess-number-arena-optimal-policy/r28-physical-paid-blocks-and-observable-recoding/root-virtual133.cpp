// Alternative explicit light/heavy dynamic-programming formulation of the virtual free envelope.
#include <iostream>
#include <algorithm>
#include <array>
#include <cassert>
using namespace std;
int best[7][134][6];int part[17][134][6];
int main(){for(int D:{12,16}){for(int l=0;l<=133;l++)for(int h=0;h<=5;h++)best[0][l][h]=0;
 for(int b=1;b<=6;b++){
  for(int l=0;l<=133;l++)for(int h=0;h<=5;h++)part[0][l][h]=(l+h==0?0:-1000000);
  for(int d=1;d<=D;d++)for(int l=0;l<=133;l++)for(int h=0;h<=5;h++){
   int v=part[d-1][l][h];for(int i=0;i<=l;i++)for(int j=0;j<=h;j++)if(i+j&&part[d-1][l-i][h-j]>=0)v=max(v,part[d-1][l-i][h-j]+best[b-1][i][j]);part[d][l][h]=v;
  }
  for(int l=0;l<=133;l++)for(int h=0;h<=5;h++){int W=l+2*h;int hold=(b+1)*(h?2:1)-W;if(l+h==0)hold=0;best[b][l][h]=max({0,hold,part[D][l][h]});}
 }
 for(int n=1;n<=133;n++)for(int h=0;h<=min(n,5);h++)cout<<D<<" "<<n<<" "<<h<<" "<<best[6][n-h][h]<<"\n";
}}
