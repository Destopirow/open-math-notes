#include <bits/stdc++.h>
using namespace std;
using U=unsigned int; using ull=uint64_t; const int N=18,lim=1<<N,all=lim-1;
struct Act{int w,m,q;}; struct KK{ull a,b;bool operator<(const KK&o)const{return tie(a,b)<tie(o.a,o.b);}};
vector<string>S;int pi[N][10];vector<KK>keys;long long rows=0,trans=0;int wit[5][lim]{};vector<Act>acts{{0,0,0}};long long num[5][19]{},sings[19]{};ofstream nearf;
inline int pc(U m){return __builtin_popcount(m);}
void admit(int family,Act act,const uint8_t v[N]){unsigned g[N]{};int n=0;for(int i=0;i<N;i++){n=max(n,int(v[i])+1);g[v[i]]|=1u<<i;}int id=acts.size();acts.push_back(act);num[family][n]++;if(family==0){int c=0;for(int j=0;j<n;j++)c+=pc(g[j])==1;sings[c]++;if(c>=5){nearf.write((char*)&act,sizeof(act));nearf.write((char*)v,N);}KK k{};for(int i=0;i<12;i++)k.a=k.a*32+v[i];for(int i=12;i<N;i++)k.b=k.b*32+v[i];keys.push_back(k);}
 // Only maximal partial transversals for this partition; all their subsets are filled below.
 int free=0,k=0;unsigned z[N];for(int j=0;j<n;j++){if(pc(g[j])==1)free|=g[j];else z[k++]=g[j];}auto fill=[&](auto&&self,int j,int mask)->void{if(j==k){if(!wit[family][mask])wit[family][mask]=id;trans++;return;}unsigned m=z[j];while(m){int b=m&-m;m-=b;self(self,j+1,mask|b);}};fill(fill,0,free);rows++;}
void labels(Act a,uint8_t ret[N]){int w=a.w,q=a.q,m=a.m,d[10];for(int j=w-1;j>=0;j--){d[j]=q%10;q/=10;}int bins[N],k=0;for(int i=0;i<N;i++){int h=0;if(m==0){for(int j=0;j<w;j++)h+=bool(pi[i][d[j]]);}else if(m==1){int lis[10]{},l=0;for(int j=0;j<w;j++){int v=pi[i][d[j]];if(v){int p=lower_bound(lis,lis+l,v)-lis;lis[p]=v;l=max(p+1,l);}}h=l;}else if(m==2){int streak=0;for(int j=1;j<w;j++){
 if(pi[i][d[j-1]]&&pi[i][d[j]]==pi[i][d[j-1]]+1)streak++;else streak=0;
 int p=1;for(int f=0;f<streak;f++,p*=10)h+=p;
 }}else{int cut=w==1?1:m-2;for(int j=0;j<w;j++)if(pi[i][d[j]]==j+1)h+=j<cut?10:1;}
 int l=0;while(l<k&&bins[l]!=h)l++;if(l==k)bins[k++]=h;ret[i]=l;}}
int main(int ac,char**av){string t;int v;while(cin>>t>>v){assert(t.size()==9&&v==1);for(int j=0;j<9;j++)pi[S.size()][t[j]-48]=j+1;S.push_back(t);}assert(S.size()==N);nearf.open("output/near.bin",ios::binary);
 for(int j=1;j<=2;j++){ifstream f(av[j],ios::binary);assert(f);Act act;uint8_t z[N],zz[N];long long n=0;while(f.read((char*)&act,sizeof(act))){assert(f.read((char*)z,N));labels(act,zz);assert(memcmp(z,zz,N)==0);admit(0,act,z);n++;}cout<<"literal file "<<j<<" rows "<<n<<endl;}
 sort(keys.begin(),keys.end());keys.erase(unique(keys.begin(),keys.end(),[](auto a,auto b){return a.a==b.a&&a.b==b.b;}),keys.end());cout<<"paid union "<<keys.size()<<" transversal reps "<<trans<<endl;for(int j=0;j<=18;j++)if(sings[j])cout<<"paid singleton rows "<<j<<" "<<sings[j]<<endl;
 for(int w=1,c=10;w<=4;w++,c*=10){set<array<uint8_t,N>>un;for(int q=0;q<c;q++)for(int m=0;m<max(4,w+2);m++){Act a{w,m,q};array<uint8_t,N> z;labels(a,z.data());if(un.insert(z).second)admit(w,a,z.data());}}
 auto output=[&](int f){vector<vector<int>>maxs(19),cir(19);long long cnt[19]{};
 for(int s=all;s>=0;s--){if(!wit[f][s])continue;for(int x=s;x;x&=x-1){int k=s^(x&-x);if(!wit[f][k])wit[f][k]=wit[f][s];}}
 for(int s=0;s<lim;s++){int k=pc(s);if(wit[f][s]){cnt[k]++;bool maximal=true;for(unsigned x=all^s;x;x&=x-1)if(wit[f][s|(x&-x)])maximal=false;if(maximal)maxs[k].push_back(s);}else{bool minimal=true;for(unsigned x=s;x;x&=x-1)if(!wit[f][s^(x&-x)])minimal=false;if(minimal)cir[k].push_back(s);}}
 for(int k=0;k<=N;k++)cout<<"complex "<<f<<" k "<<k<<" feasible "<<cnt[k]<<" maximal "<<maxs[k].size()<<" circuit "<<cir[k].size()<<" firstMax "<<(maxs[k].empty()?-1:maxs[k].front())<<" firstCircuit "<<(cir[k].empty()?-1:cir[k].front())<<endl;
 ofstream of("output/complex"+to_string(f)+".bin",ios::binary);for(int i=0;i<lim;i++){Act a=acts[wit[f][i]];of.write((char*)&a,sizeof a);}
 };for(int f=0;f<=4;f++)output(f);
}
