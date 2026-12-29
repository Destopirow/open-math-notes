#define main unusedmain
#include "base.cpp"
#undef main
struct N{Q q;map<int,int>ch;N(Q q):q(q){}};
struct Atlas{
 vector<Tgt>T;vector<N>D;vector<int>dons;int root,n,b,M;vector<int>old;vector<int>nOld;vector<vector<int>>ids,bud;int nTypes=0;bool panel375;
 Atlas(string f,int w){ifstream in(f);int nn;in>>n>>b>>M>>nn>>root;panel375=n==375;string t;for(int i=0;i<n;i++){in>>t;T.emplace_back(t);}for(int i=0;i<nn;i++){int k,nc;in>>k>>t>>nc;D.emplace_back(Q(k,t));for(int j=0;j<nc;j++){int v;in>>t>>v;D.back().ch[obs(D.back().q,Tgt(t))]=v;}}map<int,int>index;for(auto&t:T){int y=obs(D[root].q,t);auto it=index.emplace(y,index.size()).first;old.push_back(it->second);}nOld.resize(index.size());for(auto j:old)nOld[j]++;
 dons.push_back(-1);for(auto&[v,j]:D[root].ch)if(j>=0)dons.push_back(j);
 // Atom id distinguishes different missing-edge answers; depth+b determines payoff but equal credits are not equal information.
 for(auto d:dons){map<pair<int,int>,int>at;ids.push_back({});bud.push_back({});for(auto&t:T){int p=d,bb=b-1-(M>>w&1),mk=M|1<<w,tail=-1,po=-1;while(p>=0){auto&q=D[p].q;int c=1+(mk>>q.n&1);if(bb<c){po=p;tail=-2;break;}bb-=c;mk|=1<<q.n;po=p;tail=obs(q,t);auto it=D[p].ch.find(tail);p=it==D[p].ch.end()?-1:it->second;}
 int g=at.size();auto it=at.emplace(make_pair(po,tail),g).first;g=it->second;ids.back().push_back(g);if(g==bud.back().size())bud.back().push_back(bb);else assert(bud.back()[g]==bb);}nTypes=max(nTypes,(int)at.size());}}
 struct Win{int v=-1,k=-1,count=0,common=-1;string q;};Win win[4];map<int,array<int,4>>dist;
 struct C{int sum;bool heavy;};vector<vector<C>>amat;vector<vector<int>>touched;vector<int>ord;
 void run(int w){amat.assign(nTypes,vector<C>(48));int p10=1;for(int i=0;i<w;i++)p10*=10;const int nd=dons.size();string q(w,'0');unordered_map<string,pair<int,int>>memo;
 for(int it=0;it<p10;it++){for(int k=128+(w>1);k<=139;k++){if(k<137&&k>=128+w)continue;Q a(k,q);int mapObs[1024]; // all raw RED width 5 <=512
 fill(mapObs,mapObs+1024,-1);int ng=0;string code;code.resize(n);array<int,48>row{};int oldg[64];fill(oldg,oldg+64,-1);bool cut129=false,oldmix=false;int reverse[48];fill(reverse,reverse+48,-1);for(int i=0;i<n;i++){int v=obs(a,T[i]);assert(v>=0&&v<1024);int &j=mapObs[v];if(j<0)j=ng++;code[i]=j;row[j]++;int l=old[i];if(oldg[l]<0)oldg[l]=j;else if(nOld[l]==129&&oldg[l]!=j)cut129=true;if(reverse[j]<0)reverse[j]=l;else if(reverse[j]!=l)oldmix=true;}
 int v,cm;auto j=memo.find(code);if(j!=memo.end()){tie(v,cm)=j->second;}else{int chosen[48]{};cm=0;
 for(int d=0;d<nd;d++){int V[48]{};auto&g=ids[d];auto&bb=bud[d];for(int i=0;i<n;i++){int y=code[i],e=g[i];int old=Wcell(amat[e][y],bb[e]);auto &a=amat[e][y];a.sum+=T[i].w;if(T[i].w==2)a.heavy=true;V[y]+=Wcell(a,bb[e])-old;}for(int i=0;i<n;i++)amat[g[i]][(int)code[i]]={0,false};int a=0;for(int y=0;y<ng;y++){chosen[y]=max(chosen[y],V[y]);a+=V[y];}cm=max(cm,a);}
 v=accumulate(chosen,chosen+ng,0);if(memo.size()<120000)memo.emplace(code,make_pair(v,cm));}
 bool ok[]={true,oldmix,cut129,oldmix&&(!panel375||cut129)};for(int j=0;j<4;j++)if(ok[j]){dist[v][j]++;auto &a=win[j];if(v>a.v){a={v,k,1,cm,q};}else a.count+=v==a.v;}
 }int j=w-1;while(j>=0&&q[j]=='9')q[j--]='0';if(j>=0)q[j]++;}
 for(int j=0;j<4;j++){auto&a=win[j];cout<<"best "<<j<<" "<<a.v<<" "<<a.count<<" "<<a.k<<" "<<a.q<<" "<<a.common<<"\n";}for(auto&[s,a]:dist){cout<<s;for(int x:a)cout<<" "<<x;cout<<"\n";}}
 int Wcell(C c,int bb){return c.sum?max(0,(bb+1)*(1+c.heavy)-c.sum):0;}
};
int main(int ac,char**av){int w=atoi(av[2]);Atlas a(av[1],w);a.run(w);}
