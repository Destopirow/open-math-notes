#include <bits/stdc++.h>
using namespace std;using U=unsigned;const int N=18,L=1<<N,ALL=L-1,NEG=-200;
struct Act{int w=0,m=0,q=0;};struct Row{U g[N]{};Act a;int len=0,sing=0;};
vector<string>names;int posi[N][10],ia,ib;vector<Row>shorts[5],wide,nearRows;vector<Act>inject[5];vector<uint8_t>rk[5];long long fallbacks=0,passes=0;
int pc(U x){return __builtin_popcount(x);}int first(U x){return __builtin_ctz(x);}
Row legal(Act a){Row r;r.a=a;int dig[10],q=a.q;for(int j=a.w-1;j>=0;j--){dig[j]=q%10;q/=10;}int bin[N];for(int i=0;i<N;i++){int h=0,run=0,arr[10],z=0;for(int j=0;j<a.w;j++){int p=posi[i][dig[j]];if(a.m==0){h+=p>0;}else if(a.m==1){if(p){int k=lower_bound(arr,arr+z,p)-arr;arr[k]=p;z=max(z,k+1);}h=z;}else if(a.m==2){if(j&&p&&posi[i][dig[j-1]]==p-1&&p>1)run++;else run=0;int u=1;for(int k=0;k<run;k++,u*=10)h+=u;}else h+=(p==j+1)*(j<(a.w==1?1:a.m-2)?10:1);}
 int j=0;while(j<r.len&&bin[j]!=h)j++;if(j==r.len)bin[r.len++]=h;r.g[j]|=1<<i;}for(int j=0;j<r.len;j++)r.sing+=pc(r.g[j])==1;return r;}
void load(const string&p,vector<Row>&v){ifstream in(p,ios::binary);assert(in);Act a;uint8_t bins[N];while(in.read((char*)&a,12)){Row r;r.a=a;assert(in.read((char*)bins,N));for(int i=0;i<N;i++){r.g[bins[i]]|=1<<i;r.len=max(r.len,bins[i]+1);}for(int j=0;j<r.len;j++)r.sing+=pc(r.g[j])==1;v.push_back(r);}}
void setup(){int wt;string t;while(cin>>t>>wt){assert(wt==1);for(int i=0;i<9;i++)posi[names.size()][t[i]-48]=i+1;names.push_back(t);}assert(names.size()==N);
 for(int f=0;f<=4;f++){inject[f].resize(L);ifstream in("output/complex"+to_string(f)+".bin",ios::binary);assert(in);in.read((char*)inject[f].data(),L*12);assert(in);rk[f].resize(L);for(int s=1;s<L;s++){if(inject[f][s].w){rk[f][s]=pc(s);continue;}for(int x=s;x;x&=x-1)rk[f][s]=max(rk[f][s],rk[f][s^(x&-x)]);}}
 for(int w=1,p=10;w<=4;w++,p*=10){set<vector<U>>un;for(int q=0;q<p;q++)for(int m=0;m<max(w+2,4);m++){auto r=legal({w,m,q});vector<U>g(r.g,r.g+r.len);if(un.insert(g).second)shorts[w].push_back(r);}}
 wide.reserve(2018000);load("output/wide-rg.bin",wide);load("output/lcs.bin",wide);stable_sort(wide.begin(),wide.end(),[](const Row&a,const Row&b){return a.len>b.len;});load("output/near.bin",nearRows);stable_sort(nearRows.begin(),nearRows.end(),[](const Row&a,const Row&b){return a.sing>b.sing;});}
struct Sol{int v=NEG;Act a;};using Key=tuple<int,int,int,int,int>;map<Key,Sol>mem;int na=-1,nb=-1;
int req(int i){return i==ia?na:i==ib?nb:-1;}int minreq(U s){return max(s&(1<<ia)?na:-1,s&(1<<ib)?nb:-1);}
Sol term(U s,int b){if(!s)return {0,{}};Sol v;if(minreq(s)<=0)v={0,{}};for(U x=s;x;x&=x-1){int i=first(x);if(req(i)>b||minreq(s^(1u<<i))>=0)continue;int u=b+1-pc(s);if(u>v.v)v={u,{-1,i,0}};}return v;}
int ceilcell(U s,int b){if(!s)return 0;if(minreq(s)>b)return NEG;if(pc(s)==1)return b;int hi=term(s,b).v;if(minreq(s)<b)hi=max(hi,max(0,(b-1)*pc(s)));return hi;}
Sol sol(U s,int b,int F,int only=0){
 Key key{s,b,F,(s&(1<<ia))?na:-1,(s&(1<<ib))?nb:-1};if(!only)if(auto it=mem.find(key);it!=mem.end())return it->second;
 Sol best=only?Sol():term(s,b);if(only==2)best.v=40; // floor for reporting: every omitted paid action has unit score <=40.
 int ub=ceilcell(s,b),mx=minreq(s);if(!only&&(pc(s)<=1||b==0||mx>=b||best.v==ub))return best;
 auto search=[&](int fam){int cost=fam?1:2;if(only&&only!=cost)return;int c=b-cost,z=fam?(F^(1<<fam)):F;if(c<0||mx>c)return;
 if(pc(s)*c<=best.v)return;if(inject[fam][s].w){best={pc(s)*c,inject[fam][s]};return;}
 int rmax=rk[fam][s];assert(rmax<pc(s));int bound=c?max(0,(c-1)*pc(s)+rmax-1):0;if(bound<=best.v)return;
 const auto&bank=fam?shorts[fam]:only==2?nearRows:wide;if(!fam&&!only)fallbacks++;
 for(const Row&r:bank){int rrank=min(rmax,r.len);if(c&&((c-1)*pc(s)+rrank-1)<=best.v){if(!fam&&!only)break;continue;}
 U gs[N];int n=0,sum=0;for(int j=0;j<r.len;j++)if(U g=(s&r.g[j])){gs[n++]=g;int v=ceilcell(g,c);if(v<=NEG) {sum=NEG;break;}sum+=v;}
 if(sum<=best.v)continue;passes++;for(int j=0;j<n;j++)if(pc(gs[j])>1){auto u=sol(gs[j],c,z);if(u.v==NEG){sum=NEG;break;}sum+=u.v-ceilcell(gs[j],c);if(sum<=best.v)break;}
 if(sum>best.v)best={sum,r.a};if(best.v>=bound)break;}
 };
 for(int f=1;f<=4;f++)if(F>>f&1)search(f);search(0);if(only)return best;return mem[key]=best;}
string witness(U s,int b,int F,int only=0){auto a=sol(s,b,F,only).a;if(a.w<1){return a.w==0?"null":to_string(a.m+1);}auto r=legal(a);int c=1+!(F>>a.w&1),z=F&~(1<<a.w);string out="["+to_string(a.w)+","+to_string(a.m)+","+to_string(a.q)+",[";for(int j=0;j<r.len;j++)if(U g=r.g[j]&s){out+="["+to_string(first(g)+1)+","+witness(g,b-c,z)+"],";}assert(out.back()==',');out.back()=']';return out+"]";}
int main(int ac,char**av){setup();ia=stoi(av[1])-1;ib=stoi(av[2])-1;assert(ia!=ib);for(int a=-1;a<=4;a++)for(int b=-1;b<=4;b++){na=a;nb=b;for(int f=1;f<=2;f++){auto v=sol(ALL,5,30,f);cout<<"row "<<a<<" "<<b<<" "<<f<<" "<<(v.v>40?v.v:40)<<" "<<(v.v>40?witness(ALL,5,30,f):"null")<<endl;}}
 cerr<<"memo "<<mem.size()<<" paid fallbacks "<<fallbacks<<" descending "<<passes<<endl;}
