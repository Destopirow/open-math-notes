// A physical one-step identification dictionary. Each bit represents one actual width-w partition.
struct Finder{
 int k=0;vector<const Act*>cand;vector<vector<M>>d; 
 void make(int w){if(k||bank[w].empty())return;for(auto&a:bank[w])cand.push_back(&a);
 stable_sort(cand.begin(),cand.end(),[](auto a,auto b){return a->n>b->n;});k=(cand.size()+63)/64;d.assign(N*(N-1)/2,vector<M>(k));
 for(int v=0;v<(int)cand.size();v++){auto&a=*cand[v];int g[64];for(int j=0;j<a.n;j++){M s=a.g[j];while(s){int i=__builtin_ctzll(s);g[i]=j;s&=s-1;}}
 int h=0;for(int i=1;i<N;i++)for(int j=0;j<i;j++,h++)if(g[i]!=g[j])d[h][v>>6]|=1ull<<(v&63);}}
 const Act*single(M s,int w){if(pc(s)>rk[w])return nullptr;make(w);int pairs[2048],n=0;
 for(M u=s;u;u&=u-1){int i=__builtin_ctzll(u);for(M v=s&((1ull<<i)-1);v;v&=v-1)pairs[n++]=i*(i-1)/2+__builtin_ctzll(v);}
 for(int j=0;j<k;j++){M a=~0ull;for(int i=0;i<n&&a;i++)a&=d[pairs[i]][j];if(a){int v=j*64+__builtin_ctzll(a);if(v<int(cand.size()))return cand[v];}}return nullptr;}
};Finder finder[7];
map<pair<M,int>,const Act*> idcache;
const Act*ident(M s,int F){auto key=make_pair(s,F);auto it=idcache.find(key);if(it!=idcache.end())return it->second;for(int w=1;w<=6;w++)if(F>>w&1){auto p=finder[w].single(s,w);if(p)return idcache[key]=p;}return idcache[key]=nullptr;}
