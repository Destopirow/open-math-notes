#define main screenmain
#include "screen.cpp"
#undef main
struct Q{
  int k;
  string q;
  string L;
  int h;
};
using V=vector<int>;
vector<Q> bank;
vector<int>w,target,WI;
vector<pair<int,int>>E;
int mass=0;
void setup(){
  read0();
  vector<N>H;
  for(auto n:D)if(n.site==1)H.push_back(n);
  sort(H.begin(),H.end(),[](auto&a,auto&b){
    return a.t<b.t;
  });
  V ind;
  for(auto n:H){
    int i=find_if(D.begin(),D.end(),[&](auto&j){
      return j.t==n.t;
    })-D.begin();
    ind.push_back(i);
  }for(auto [a,b]:vector<pair<int,int>>{
    {
      0,8
    },{
      1,5
    },{
      1,8
    },{
      1,11
    },{
      2,4
    },{
      6,7
    },{
      7,11
    }
  })E.push_back({
    ind[a],ind[b]
  });
  for(auto n:D){
    int ww=1;
    for(int j=2;j<=9-(int)n.t.size();j++)ww*=j;
    w.push_back(ww);
    mass+=ww;
    target.push_back(n.site==1?9+lab(139,"25046",n):n.site);
  }for(int i=0;i<D.size();i++)WI.push_back(i);
  assert(mass==400);
  for(int width=1;width<=5;width++){
    int N=pow(10,width);
    unordered_set<string>seen;
    for(int i=0;i<N;i++){
      auto q=to_string(i);
      q=string(width-q.size(),'0')+q;
      vector<int>ks;
      for(int c=width==1?0:1;c<width;c++)ks.push_back(128+c);
      for(int k:{
        137,138,139
      })ks.push_back(k);
      for(int k:ks){
        int labs[100]{
        };
        int h=0;
        string p(D.size(),' ');
        for(int j=0;j<D.size();j++){
          int z=lab(k,q,D[j]);
          if(!labs[z])labs[z]=++h;
          p[j]=labs[z]-1;
        }if(seen.insert(p).second)bank.push_back({
          k,q,move(p),h
        });
      }
    }cerr<<"width "<<width<<" partitions "<<seen.size()<<endl;
  }
}
int amb(const Q&a,const V&g,int e,int cap=10000){
  int last[96],ww[96]{
  },z=0;
  bool bad[96]{
  };
  fill(last,last+a.h,-1);
  for(int j:g){
    int l=a.L[j];
    if(last[l]<0)last[l]=target[j];
    else if(last[l]!=target[j])bad[l]=true;
    ww[l]+=w[j];
  }for(int i=0;i<7;i++)if(e>>i&1){
    auto[j,k]=E[i];
    if(a.L[j]==a.L[k])bad[(int)a.L[j]]=true;
  }for(int i=0;i<a.h;i++)if(bad[i])z+=ww[i];
  return z;
}
int edges(const V&g,int e){
  set<int>s(g.begin(),g.end());
  int o=0;
  for(int i=0;i<7;i++)if((e>>i&1)&&s.count(E[i].first)&&s.count(E[i].second))o|=1<<i;
  return o;
}
int weight(const V&g){
  int z=0;
  for(int i:g)z+=w[i];
  return z;
}
bool mixed(const V&g,int e){
  for(int i:g)if(target[i]!=target[g[0]])return true;
  return e;
}
vector<V> part(Q const&a,V const&g){
  vector<V>vv(a.h);
  for(int j:g)vv[(int)a.L[j]].push_back(j);
  return vv;
}
int main(int argc,char**argv){
  setup();
  for(int e:{
    127
  }){
    int thresh=argc>1?atoi(argv[1]):260;
    map<tuple<int,int,int>,int>round1;
    int cands=0,surv=0;
    map<tuple<int,V,int>,pair<int,int>>memo;
    int bestLB=999,ne=0;
    for(int id=0;id<bank.size();id++){
      auto&a=bank[id];
      int first=amb(a,WI,e);
      if(first>thresh)continue;
      cands++;
      round1[{
        a.q.size(),first,a.h
      }]++;
      int add=0;
      string desc;
      auto cells=part(a,WI);
      for(auto&g:cells){
        if(g.empty())continue;
        int eg=edges(g,e);
        if(!mixed(g,eg))continue;
        auto key=make_tuple(a.q.size(),g,eg);
        if(!memo.count(key)){
          int b=weight(g),jbest=-1;
          for(int j=0;j<bank.size();j++){
            auto&z=bank[j];
            if(z.q.size()==a.q.size())continue;
            int p=amb(z,g,eg);
            if(p<b)b=p,jbest=j;
            if(!b)break;
          }memo[key]={
            b,jbest
          };
        }
        auto [lb,j]=memo[key];
        add+=lb;
        desc+=" "+to_string(g.size())+":"+to_string(lb)+":"+(j<0?string("paid"):to_string(bank[j].k)+","+bank[j].q);
        if(first+add>thresh)break;
      }
      if(first+add>thresh)cout<<"rejected "<<e<<" "<<a.k<<" "<<a.q<<" "<<first<<" "<<add<<desc<<"\n";
      if(first+add<=thresh){
        surv++;
        cout<<"survivor "<<e<<" "<<a.k<<" "<<a.q<<" "<<first<<" "<<add<<desc<<"\n";
      }bestLB=min(bestLB,first+add);
    }cout<<"summary "<<e<<" "<<cands<<" "<<surv<<" "<<bestLB<<" "<<memo.size()<<"\n";
    cout.flush();
  }
 V H;for(int i:WI)if(D[i].site==1)H.push_back(i);
 for(int spent:{4,5}){int limit=(argc>2?atoi(argv[2]):112),minalt=9999;map<tuple<int,V,int>,int>memH;set<string>seenH[6];int nh=0,ns=0;
 for(auto&q:bank){int w=q.q.size();if(w==spent)continue;string eq;int mp[100]{},nn=0;for(int i:H){int l=q.L[i];if(!mp[l])mp[l]=++nn;eq.push_back(mp[l]);}if(!seenH[w].insert(eq).second)continue;
 int am=amb(q,H,127);if(am>limit)continue;nh++;
 int add=0;for(auto&g:part(q,H)){if(g.empty())continue;int e=edges(g,127);if(!mixed(g,e))continue;auto key=make_tuple(w,g,e);if(!memH.count(key)){int b=weight(g);for(auto&v:bank)if(v.q.size()!=spent&&v.q.size()!=w){b=min(b,amb(v,g,e));if(!b)break;}memH[key]=b;}add+=memH[key];if(am+add>limit)break;}
 bool sameR=q.k==139&&q.q=="25046";if(!sameR)minalt=min(minalt,am+add);if(am+add<=limit){ns++;cout<<"Hsurvive "<<spent<<" "<<q.k<<" "<<q.q<<" "<<am<<" "<<add<<endl;}}
 cout<<"Hsummary "<<spent<<" "<<limit<<" "<<nh<<" "<<ns<<" "<<memH.size()<<" nongate lower "<<min(limit+1,minalt)<<endl;}
}
