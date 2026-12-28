#define main parentjoin_unused
#include "join.cpp"
#undef main
// Parent-independent bank of all large-rank paid words on one child; one witness per
// unlabeled partition, both orientations included. For a paid width there is no change
// of stock, so equivalence across different paid widths is safe in this fixed stock F=30.
int main(int ac,char**av){init();assert(N<=60);int cut=atoi(av[1]);ofstream out(av[2],ios::binary);set<vector<uint8_t>>seen;int cw=0;long long cnt[4]{},phys[4]{};
auto emit=[&](int w,int m,int q,const uint8_t*rr,long long mult){int f=m<3?m:3;phys[f]+=mult;uint64_t bm=0;for(int i=0;i<N;i++)bm|=1ull<<rr[i];if(__builtin_popcountll(bm)<cut)return;cnt[f]+=mult;int8_t ren[64];memset(ren,-1,sizeof(ren));int k=0;vector<uint8_t>v(N);for(int j=0;j<N;j++){int a=rr[j];if(ren[a]<0)ren[a]=k++;v[j]=ren[a];}if(seen.insert(v).second){int h[]={w,m,q};out.write((char*)h,12);out.write((char*)v.data(),N);}};
for(int w=5;w<=9;w++){
int l=(w+1)/2,r=w+1-l;for(auto&z:bank)for(auto&a:z)a.clear();build(0,l);build(1,r);long long red=0;for(int p=0;p<10;p++)for(auto&x:bank[0][p])for(auto&y:bank[1][p]){uint8_t v[64];for(int i=0;i<N;i++)v[i]=lab[w][x.m[i]|(y.m[i]<<(l-1))];long long n=1ll*x.mult*y.mult;emit(w,2,x.q*p10(r-1)+y.q%p10(r-1),v,n);red+=n;}assert(red==p10(w));
vector<vector<pair<int,int>>>opt(w);for(int j=0;j<w;j++){map<Mask,pair<int,int>>g;for(int d=0;d<10;d++){Mask z;for(int i=0;i<N;i++)if(posi[i][d]==j+1)z.put(i);if(z==all)z={};auto it=g.emplace(z,make_pair(d,0)).first;it->second.second++;}for(auto&v:g)opt[j].push_back(v.second);}
auto gfn=[&](auto&&go,int j,int q,long long mult)->void{if(j==w){for(int c=1;c<w;c++){auto gs=partition(w,q,c+2);uint8_t v[64]{};int k=0;for(auto g:gs){for(int i=0;i<N;i++)if(g.has(i))v[i]=k;k++;}emit(w,c+2,q,v,mult);}return;}for(auto[d,n]:opt[j])go(go,j+1,10*q+d,mult*n);};gfn(gfn,0,0,1);cout<<"width "<<w<<" red "<<red<<" retained "<<seen.size()<<endl;
}safeRanks();set<string>ys;for(int i=0;i<N;i++){auto s=T[i];sort(s.begin(),s.end());ys.insert(s);}cout<<"omitted Y "<<ys.size()<<" L "<<1+dist()<<" cut "<<cut<<" highphys "<<cnt[2]<<" "<<cnt[3]<<" classes "<<seen.size()<<endl;assert((int)ys.size()<cut&&1+dist()<cut);}
