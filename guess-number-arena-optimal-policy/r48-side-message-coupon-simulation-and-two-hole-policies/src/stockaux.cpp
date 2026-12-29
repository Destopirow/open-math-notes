#define main censusmain
#include "bank.cpp"
#undef main
int main(){init();labels();int pw[10]={1};for(int j=1;j<10;j++)pw[j]=10*pw[j-1];for(int w=7;w<=9;w++){set<int> rcRest;for(int m=0;m<1<<(w-1);m++){int run=0,big=0,np=0;for(int i=0;i<w;i++){if(m>>i&1)run++;else {big=max(big,run);np+=run>=2;run=0;}}if(big<=2&&np<=1)rcRest.insert(rc[w][m]);}
 vector<bool> seen(pw[w]);long long nr=0,ng=0;int redSing=0,greenSing=0;set<pair<int,int>> pairs;for(int i=0;i<N;i++){set<int> sub;for(int j=0;j+3<=(int)t[i].size();j++)sub.insert(stoi(t[i].substr(j,3)));for(int a:sub)for(int b:sub)pairs.insert({a,b});}
 int ds[9];auto eval=[&](int q){if(seen[q])return;seen[q]=true;nr++;int zz=q;for(int i=w-1;i>=0;i--)ds[i]=zz%10,zz/=10;M bins[40]{};for(int i=0;i<N;i++){int m=0;for(int j=1;j<w;j++)m|=((adj[i][ds[j-1]]>>ds[j])&1)<<(j-1);bins[rc[w][m]]|=1ull<<i;}int s=0;for(auto z:bins)if(pc(z)==1)s+=W(z);redSing=max(redSing,s);};
 for(auto [a,b]:pairs)for(int j=0;j<=w-6;j++)for(int e=j+3;e<=w-3;e++)for(int l=0;l<pw[j];l++)for(int mid=0;mid<pw[e-j-3];mid++)for(int end=0;end<pw[w-e-3];end++)eval(((((l*1000+a)*pw[e-j-3]+mid)*1000+b)*pw[w-e-3]+end));
 int dd[9];vector<int>allow[9];for(int j=0;j<w;j++){int mask=0;for(int i=0;i<N;i++)if(j<(int)t[i].size())mask|=1<<(t[i][j]-48);for(int d=0;d<10;d++)if(mask>>d&1)allow[j].push_back(d);for(int d=0;d<10;d++)if(!(mask>>d&1)){allow[j].push_back(d);break;}}
 auto rec=[&](auto&&go,int j)->void{if(j<w){for(int d:allow[j])dd[j]=d,go(go,j+1);return;}ng++;int hits[64]{};for(int i=0;i<N;i++)for(int j=0;j<w&&j<(int)t[i].size();j++)hits[i]|=(dd[j]==t[i][j]-48)<<j;for(int c=1;c<w;c++){M bins[100]{};int cut=(1<<c)-1;for(int i=0;i<N;i++)bins[10*pc(hits[i]&cut)+pc(hits[i]&~cut)]|=1ull<<i;int s=0;for(M z:bins)if(pc(z)==1)s+=W(z);greenSing=max(greenSing,s);}};rec(rec,0);
 cout<<w<<" "<<pairs.size()<<" "<<nr<<" "<<redSing<<" "<<rcRest.size()<<" "<<ng<<" "<<greenSing<<endl;}}
