#define main screenmain
#include "screen.cpp"
#undef main
using M=uint64_t;
using V=vector<int>;
int pc(M a){
  return __builtin_popcountll(a);
}
int main(){
  read0();
  V H;
  for(int j=0;j<D.size();j++)if(D[j].site==1)H.push_back(j);
  sort(H.begin(),H.end(),[](int a,int b){
    return D[a].t<D[b].t;
  });
  V G;
  for(int i:H)if(lab(139,"25046",D[i])==lab(139,"25046",D[H[0]]))G.push_back(i);
  M mask;
  while(cin>>mask){
    V g;
    for(int i=0;i<G.size();i++)if(mask>>i&1)g.push_back(G[i]);
    int n=g.size();
    assert(n==11||n==12);
    vector<pair<int,int>> pairs;
 for(auto [u,v]:vector<pair<int,int>>{{0,8},{1,5},{1,8},{1,11},{2,4},{6,7},{7,11}}){
 auto a=find(g.begin(),g.end(),H[u]),b=find(g.begin(),g.end(),H[v]);if(a!=g.end()&&b!=g.end())pairs.push_back({a-g.begin(),b-g.begin()});}
 int perfect=0,rawbest=0,best=0,bk=-1;
 auto countgood=[&](int* labs){bool seen[100]{},bad[100]{};int ar=0,ban=0;for(int i=0;i<n;i++)if(!seen[labs[i]])seen[labs[i]]=true,ar++;rawbest=max(rawbest,ar);for(auto[x,y]:pairs)if(labs[x]==labs[y]&&!bad[labs[x]])bad[labs[x]]=true,ban++;return ar-ban;};
    string bq;
    auto upd=[&](int k,string const&q){
      int c[100]{
      },arity=0;
      for(int i=0;i<n;i++)c[i]=lab(k,q,D[g[i]]);arity=countgood(c);
      if(arity>best)best=arity,bk=k,bq=q;
    };
    long long green=0,red=0,y=0,ls=0;
    string q(9,'0');
    vector<char>opts[9];
    for(int p=0;p<9;p++){
      map<M,char>mm;
      for(char c='0';c<='9';c++){
        M b=0;
        for(int j=0;j<n;j++)if(D[g[j]].p[c-48]==p)b|=M(1)<<j;
        mm.emplace(b,c);
      }assert(mm.count(0));
      for(auto [m,c]:mm)opts[p].push_back(c);
    }
    for(int c=1;c<9;c++){
      auto go=[&](auto&&self,int j)->void{
        if(j==9){
          green++;
          upd(128+c,q);
          return;
        }for(char z:opts[j]){
          q[j]=z;
          self(self,j+1);
        }
      };
      go(go,0);
    }
    auto yy=[&](auto&&self,int j,int k)->void{
      if(j==9){
        y++;
        upd(137,q);
        return;
      }for(int i=k;i<10;i++)q[j]=48+i,self(self,j+1,i);
    };
    yy(yy,0,0);
    // Test any LCS of arity ten: its labels are all 0..9 and it contains a length-nine match, so the literal word is one of the nine-digit targets.
    for(int j:g)if(D[j].t.size()==9)upd(138,D[j].t),ls++;
    struct Hlf{
      M raw;
      string q;
    };
    for(int d=0;d<10;d++){
      vector<Hlf>halves[2];
      for(int s:{
        0,1
      }){
        set<M>seen;
        for(int i=0;i<10000;i++){
          auto z=to_string(i);
          z=string(4-z.size(),'0')+z;
          z=s?char(48+d)+z:z+char(48+d);
          M raw=0;
          for(int t=0;t<n;t++)for(int j=0;j<4;j++)raw|=M(D[g[t]].edge[10*(z[j]-48)+z[j+1]-48])<<(4*t+j);
          if(seen.insert(raw).second)halves[s].push_back({
            raw,z
          });
        }
      }
      for(auto&a:halves[0])for(auto&b:halves[1]){
        red++;
        int labs[16];
        for(int i=0;i<n;i++)labs[i]=runs[((a.raw>>(4*i))&15)|((b.raw>>(4*i)&15)<<4)];
        int ar=countgood(labs);
        if(ar>best)best=ar,bk=139,bq=a.q+b.q.substr(1);
      }
    }
    assert(best>=9);
    cout<<mask<<" "<<n<<" "<<rawbest<<" "<<pairs.size()<<" "<<best<<" "<<bk<<":"<<bq<<" "<<green<<" "<<y<<" "<<ls<<" "<<red<<"\n";
  }
}
