#define main originalmain
#include "cover.cpp"
#undef main
// All admissible deterministic helper maps from 14 side labels to one bit, no later side information.
// Max weight decoder is a per-readout majority on the union; do not merge unaligned labels.
int main(int ac,char**av){int src=atoi(av[1]),h,y;string t;while(cin>>t>>h>>y){S.push_back(t);wt.push_back(h);Y.push_back(y);}n=S.size();auto V=Y;sort(V.begin(),V.end());V.erase(unique(V.begin(),V.end()),V.end());assert(V.size()==14);for(int z:Y)lab.push_back(lower_bound(V.begin(),V.end(),z)-V.begin());full=16383; const int N=16384;
 vector<int>minerr(N,100000),best(N,-1),mass(N);int M=accumulate(wt.begin(),wt.end(),0);for(int i=0;i<n;i++)mass[1<<lab[i]]+=wt[i];for(int g=1;g<N;g++)if(g&(g-1))mass[g]=mass[g&-g]+mass[g&(g-1)];
 vector<int> old(n);for(int i=0;i<n;i++)old[i]=2*(S[i][0]-48==src/10)+(S[i][1]-48==src%10);
 vector<unsigned short> agg(N*4); vector<int>err(N);
 for(int q=0;q<1000;q++)for(int k:{129,130,137,138,139}){int mat[32][14][4]{};for(int i=0;i<n;i++)mat[obs3(k,q,S[i])][lab[i]][old[i]]+=wt[i];fill(err.begin(),err.end(),0);
  for(int r=0;r<32;r++){int cats=0;for(int j=0;j<14;j++)for(int o=0;o<4;o++)if(mat[r][j][o])cats|=1<<o;if(__builtin_popcount(cats)<=1)continue;
   for(int j=0;j<14;j++){int m=1<<j;for(int g=0;g<m;g++){auto*a=&agg[4*g],*b=&agg[4*(g+m)];int total=0,top=0;for(int o=0;o<4;o++){b[o]=a[o]+mat[r][j][o];total+=b[o];top=max(top,int(b[o]));}err[g+m]+=total-top;}}}
  for(int g=0;g<N;g++)if(err[g]<minerr[g])minerr[g]=err[g],best[g]=k*1000+q;}
 int e=minerr[full],cnt=0,chosen=0;for(int g=1;g<full;g+=2){int v=minerr[g]+minerr[full^g];if(v<e)e=v,cnt=0;if(v==e){cnt++;if(cnt==1)chosen=g;}}
 cout<<"source "<<src<<" no-bit "<<minerr[full]<<" best "<<best[full]<<" one-bit "<<e<<" cuts "<<cnt<<" selected "<<chosen<<":"<<best[chosen]<<":"<<minerr[chosen]<<" "<<(full^chosen)<<":"<<best[full^chosen]<<":"<<minerr[full^chosen]<<"\n";
 // Minimum total bits for a zero-error instantaneous binary side signal. Stops on any zero-error union.
 vector<int>cost(N),split(N);for(int g=1;g<N;g++)if(minerr[g]){int b=g&-g;cost[g]=INT_MAX/2;for(int a=(g-1)&g;a;a=(a-1)&g)if(a&b){int v=mass[g]+cost[a]+cost[g^a];if(v<cost[g])cost[g]=v,split[g]=a;}}cout<<"prefix bits "<<cost[full]<<"/"<<M<<" leaves";
 auto rec=[&](auto&&self,int g,string code)->void{if(!split[g]){cout<<" "<<code<<":"<<g<<":"<<mass[g]<<":"<<best[g];return;}self(self,split[g],code+"0");self(self,g^split[g],code+"1");};rec(rec,full,"");cout<<"\n";
 for(int g=0;g<N;g++)cout<<g<<" "<<mass[g]<<" "<<minerr[g]<<" "<<best[g]<<"\n";
}
