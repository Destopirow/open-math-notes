#define main halfunused
#include "halves.cpp"
#undef main
int main(int ac,char**av){init();assert(N==68);int w=7;int qref=ac>1?atoi(av[1]):8075643;auto gg=partition(7,qref,2);set<vector<Mask>>good={gg};int r=gg.size();cout<<"targetrank "<<r<<endl;assert(dist()+1<r);set<int>ys;for(int i=0;i<N;i++){int m=0;for(char c:T[i])m|=1<<(c-'0');ys.insert(m);}assert(ys.size()<r);
int z=0;int gc=0; // full positional equivalence and gate for green, saving every spelling of any matching class
vector<vector<pair<int,vector<int>>>>opt(7);for(int j=0;j<7;j++){map<Mask,vector<int>>group;for(int d=0;d<10;d++){Mask x;for(int i=0;i<N;i++)if(posi[i][d]==j+1)x.put(i);if(x==all)x={};group[x].push_back(d);}for(auto &[m,ds]:group)opt[j].push_back({ds[0],ds});}
long long gn=0;function<void(int,int,int)>G=[&](int j,int q,int mult){if(j==7){for(int m=3;m<9;m++){gn+=mult;if(partition(w,q,m)==gg){gc+=mult;cout<<"match green "<<q<<" "<<m<<" "<<mult<<endl;}}return;}for(auto&[v,g]:opt[j])G(j+1,10*q+v,mult*g.size());};G(0,0,1);assert(gn==60000000);
int adj[10][10][68]{};for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(int i=0;i<N;i++)adj[a][b][i]=posi[i][a]&&posi[i][b]==posi[i][a]+1?-1:0;unsigned char state[8][68]{};int rank[68]{};for(int k=0;k<r;k++)for(int i=0;i<N;i++)if(gg[k].has(i))rank[i]=k;
auto rec=[&](auto &&rec,int len,int q,int prev)->void{if(len==7){int ori[32],image[32]={};fill(ori,ori+r,-1);int b=0;for(int i=0;i<N;i++){int v=lab[7][state[7][i]],j=rank[i];if(ori[j]==-1){if(b&(1<<v))return;ori[j]=v;b|=1<<v;}else if(ori[j]!=v)return;}z++;cout<<"match red "<<digits(7,q)<<"\n";return;}int bit=len?1<<(len-1):0;for(int d=0;d<10;d++){for(int i=0;i<N;i++)state[len+1][i]=state[len][i]|(bit&adj[prev][d][i]);rec(rec,len+1,10*q+d,d);}};rec(rec,0,0,0);cout<<"count "<<gc<<" "<<z<<endl;}
