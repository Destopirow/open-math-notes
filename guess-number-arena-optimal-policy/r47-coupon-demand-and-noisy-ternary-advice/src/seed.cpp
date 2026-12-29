#define main censusmain
#include "bank.cpp"
#undef main
// Exhaust only hypotheses spelling a target's real length-k factor. Complement rank depends on run profiles with max run < k-1.
int pw(int n){int r=1;while(n--)r*=10;return r;}
int main(int ac,char**av){init();labels();int k=atoi(av[1]);set<int>patterns;for(int i=0;i<N;i++)for(int j=0;j+k<=int(t[i].size());j++)patterns.insert(stoi(t[i].substr(j,k)));for(int w=7;w<=9;w++){set<int>small;for(int m=0;m<1<<(w-1);m++){int run=0,ma=0;for(int i=0;i<w-1;i++){run=(m>>i&1)?run+1:0;ma=max(ma,run);}if(ma<k-1)small.insert(rc[w][m]);}
 vector<bool>seen(pw(w));int ranks=0,sm=0,qs=0,qr=0;long long words=0;for(int p:patterns)for(int j=0;j<=w-k;j++)for(int l=0;l<pw(j);l++)for(int r=0;r<pw(w-k-j);r++){int q=(l*pw(k)+p)*pw(w-k-j)+r;if(seen[q])continue;seen[q]=1;words++;int d[9];for(int j=w-1,z=q;j>=0;j--){d[j]=z%10;z/=10;}M b[32]{};for(int i=0;i<N;i++){int v=0;for(int j=1;j<w;j++)v|=(adj[i][d[j-1]]>>d[j]&1)<<(j-1);b[rc[w][v]]|=1ull<<i;}int rank=0,sing=0;for(auto s:b){rank+=!!s;if(s&&!(s&(s-1)))sing+=W(s);}if(rank>ranks)ranks=rank,qr=q;if(sing>sm)sm=sing,qs=q;}
 cout<<w<<" "<<k<<" "<<patterns.size()<<" "<<small.size()<<" "<<words<<" "<<ranks<<" "<<qr<<" "<<sm<<" "<<qs<<endl;}}
