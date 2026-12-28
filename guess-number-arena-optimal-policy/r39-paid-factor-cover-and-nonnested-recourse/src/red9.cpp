#include "rank.hpp"
int dec(string s){int v=0;for(char c:s)v=v*10+c-'0';return v;}
int main(){setup();assert(N==49||N==48);for(int w:{1,2,3,4,6})build(w);set<int>a,b;set<string>f6;for(auto s:T){for(int j=0;j+6<=int(s.size());j++)f6.insert(s.substr(j,6));for(int j=0;j+4<=int(s.size());j++)for(int k=0;k+5<=int(s.size());k++){auto x=s.substr(j,4),y=s.substr(k,5);b.insert(dec(x+y));b.insert(dec(y+x));}}
for(auto f:f6)for(int j=0;j<=3;j++)for(int t=0;t<1000;t++){auto s=word(3,10*t);a.insert(dec(s.substr(0,j)+f+s.substr(j)));}
auto all=a;all.insert(b.begin(),b.end());array<int,64>hist{};int best=0,word0=-1,ub=0;auto &t=rt(4,94);
for(int z:all){int x=z,d[9];for(int j=8;j>=0;j--)d[j]=x%10,x/=10;U bins[128]{};int used[64],n=0;for(int i=0;i<N;i++){int r=0;for(int j=0;j<8;j++){int a=posi[i][d[j]];if(a&&a+1==posi[i][d[j+1]])r|=1<<j;}int y=label[9][r];if(!bins[y])used[n++]=y;bins[y]|=U(1)<<i;}int u=0;for(int i=0;i<n;i++)u+=val(t,bins[used[i]]);ub=max(ub,u);if(n>best){best=n;word0=z;}hist[n]++;}
cout<<"targets "<<N<<" six-factors "<<f6.size()<<" words-with-six "<<a.size()<<" words-pair "<<b.size()<<" union "<<all.size()<<" best-rank "<<best<<" witness "<<setw(9)<<setfill('0')<<word0<<" best-weighted-cap "<<ub<<"\n";for(int i=0;i<64;i++)if(hist[i])cout<<"rank "<<i<<" "<<hist[i]<<"\n";for(int i=1;i<=30;i++)cout<<"allocation "<<i<<" "<<val(al(4,94,i),ALL)<<"\n";
}
