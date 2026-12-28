#include <bits/stdc++.h>
using namespace std;const int N=18,L=1<<N,A=L-1;struct Act{int w,m,q;};int main(){for(int f=0;f<6;f++){
 string fn="output/complex"+to_string(f)+".bin";ifstream in(fn,ios::binary);assert(in);vector<Act>wt(L);in.read((char*)wt.data(),L*sizeof(Act));assert(in);vector<unsigned char>ur(L),lr(L,255);vector<int>hi(L),lo(L);long long occ=0;
 for(int s=0;s<L;s++){if(wt[s].w){hi[s]=s;ur[s]=__builtin_popcount((unsigned)s);int no=0;for(int b=A^s;b;b&=b-1){int x=b&-b;if(!wt[s|x].w)no|=x;}for(int a=no;;a=(a-1)&no){int m=s|a;occ++;if(lr[m]>ur[s])lr[m]=ur[s],lo[m]=s;if(!a)break;}}
 else{for(int b=s;b;b&=b-1){int y=s^(b&-b);if(ur[y]>ur[s])ur[s]=ur[y],hi[s]=hi[y];}}}
 int n=1,d=1,ex=0,ct=0;map<pair<int,int>,int>hist;for(int s=1;s<L;s++){int a=lr[s],b=ur[s];assert(a<=b&&a>0);hist[{a,b}]++;if(a*d<b*n)n=a,d=b,ex=s,ct=0;if(a*d==b*n)ct++;}
 cout<<"family "<<f<<" rank quotient "<<n<<" / "<<d<<" occurrences "<<ct<<" witness "<<ex<<" greedy "<<lo[ex]<<" optimum "<<hi[ex]<<" lower at universe "<<int(lr[A])<<" upper "<<int(ur[A])<<" visits "<<occ<<endl;
 for(auto [k,c]:hist)cout<<"ranks "<<f<<" "<<k.first<<" "<<k.second<<" "<<c<<'\n';
}}
