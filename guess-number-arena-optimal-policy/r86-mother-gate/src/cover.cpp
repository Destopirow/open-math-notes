#define main screenmain
#include "screen.cpp"
#undef main
using M=uint64_t;
using V=vector<int>;
struct Q0{
  int k;
  string q;
  vector<M>p;
};
int cnt(M m){
  return __builtin_popcountll(m);
}int first(M m){
  return __builtin_ctzll(m);
}vector<Q0>A[4],paid;
V G;
vector<pair<int,int>>E;
vector<int>nn;
Q0 project(int k,string q){
  M sets[100]{
  };
  for(int i=0;i<G.size();i++)sets[lab(k,q,D[G[i]])]|=1ull<<i;
  vector<M>part;
  for(auto x:sets)if(x)part.push_back(x);
  sort(part.begin(),part.end());
  return {
    k,q,part
  };
}
void add(int k,string q,vector<Q0>&bank,set<vector<M>>&seen){
  auto a=project(k,q);
  if(seen.insert(a.p).second)bank.push_back(a);
}
string repr(const Q0&a){
  return to_string(a.k)+":"+a.q;
}
void initialize(){
  read0();
  V H;
  for(int i=0;i<D.size();i++)if(D[i].site==1)H.push_back(i);
  sort(H.begin(),H.end(),[](int i,int j){
    return D[i].t<D[j].t;
  });
  for(int j:H)if(lab(139,"25046",D[j])==lab(139,"25046",D[H[0]]))G.push_back(j);
  for(auto [i,j]:vector<pair<int,int>>{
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
  }){
    int x=find(G.begin(),G.end(),H[i])-G.begin(),y=find(G.begin(),G.end(),H[j])-G.begin();
    E.push_back({
      x,y
    });
  }assert(G.size()==45);
  for(int w=1;w<=3;w++){
    set<vector<M>>seen;
    for(int i=0;i<pow(10,w);i++){
      auto q=to_string(i);
      q=string(w-q.size(),'0')+q;
      vector<int>ks;
      for(int c=w==1?0:1;c<w;c++)ks.push_back(128+c);
      for(int k:{
        137,138,139
      })ks.push_back(k);
      for(int k:ks)add(k,q,A[w],seen);
    }
  }
  ifstream h("work/high.tsv");
  int k,t,n=0;
  string q;
  set<vector<M>>seen;
  while(h>>k>>q>>t){
    n++;
    add(k,q,paid,seen);
  }assert(n==146700);
  // Physical low bank supplements (always paid width 4/5). Additional words are not presumed exhaustive above width five outside the high bank.
  for(int w:{
    4,5
  })for(int i=0;i<pow(10,w);i++){
    auto q=to_string(i);
    q=string(w-q.size(),'0')+q;
    for(int c=1;c<w;c++)add(128+c,q,paid,seen);
    for(int k:{
      137,138,139
    })add(k,q,paid,seen);
  }
  stable_sort(paid.begin(),paid.end(),[](auto&a,auto&b){
    return a.p.size()>b.p.size();
  });
  for(int w=1;w<=3;w++)stable_sort(A[w].begin(),A[w].end(),[](auto&a,auto&b){
    return a.p.size()>b.p.size();
  });
}
int ar(Q0 const&a,M m){
  int n=0;
  for(auto t:a.p)n+=bool(t&m);
  return n;
}
struct Res{
  int lo=0,hi=0;
  string s="stop";
};
map<M,pair<int,string>>Pcache;
map<pair<M,int>,pair<int,string>>Fcache;
map<pair<M,int>,Res>S;
pair<int,string>last(M m,int f){
  if(cnt(m)==1)return {
    1,"stop"
  };
  auto&g=Fcache[{
    m,f
  }];
  if(g.first)return g;
  for(auto&a:A[f]){
    if(a.p.size()<=g.first)break;
    int v=ar(a,m);
    if(v>g.first)g={
      v,repr(a)
    };
    if(v==cnt(m))break;
  }return g;
}
Res calc(M m,int w){
  auto key=make_pair(m,w);
  if(S.count(key))return S[key];
  int n=cnt(m);
  if(n==1)return {
    1,1,"stop"
  };
  auto&pr=Pcache[m];
  if(!pr.first){
    for(auto&a:paid){
      if(a.p.size()<=pr.first)break;
      int v=ar(a,m);
      if(v>pr.first)pr={
        v,repr(a)
      };
      if(v==n)break;
    }
  }
  int lower=pr.first,upper=max(lower,min(n,12));
  string witness=pr.second;
  for(int a=1;a<=3;a++)if(a!=w){
    int f=6-w-a;
    for(auto&u:A[a]){
      int s=0;
      string tree=repr(u);
      for(auto b:u.p)if(b&m){
        auto[v,q]=last(b&m,f);
        s+=v;
        tree+=","+to_string(first(b&m))+"="+q;
      }if(s>lower)lower=s,witness=tree;
      upper=max(upper,s);
      if(lower==n)break;
    }
  }
  return S[key]={
    lower,upper,witness
  };
}
int main(){
  initialize();
  map<pair<int,M>,Res>ans;
  int lo[128]{
  },hi[128]{
  },cnt0[128]{
  };
  string witness[128];
  for(int w=1;w<=3;w++)for(auto&a:A[w]){
    int mask=127;
    for(int i=0;i<7;i++){
      auto [x,y]=E[i];
      for(auto r:a.p)if((r>>x&1)&&(r>>y&1))mask^=1<<i;
    }
    if(!mask)continue;
    int L=0,U=0;
    string desc;
    for(auto r:a.p){
      auto v=calc(r,w);
      L+=v.lo;
      U+=v.hi;
      desc+=" "+to_string(r)+"/"+to_string(v.lo)+"/"+to_string(v.hi)+"/"+v.s;
    }
    cout<<"row "<<w<<" "<<repr(a)<<" "<<mask<<" "<<L<<" "<<U<<desc<<"\n";
    for(int b=mask;b;b=(b-1)&mask){
      if(L>lo[b])lo[b]=L,witness[b]=repr(a);
      hi[b]=max(hi[b],U);
      cnt0[b]++;
    }
  }for(int e=1;e<=127;e++)cout<<"result "<<e<<" "<<lo[e]<<" "<<hi[e]<<" "<<witness[e]<<" "<<cnt0[e]<<"\n";
  cerr<<"fresh projected "<<A[1].size()<<" "<<A[2].size()<<" "<<A[3].size()<<" paid physical catalog "<<paid.size()<<" distinct three-coin subproblems "<<S.size()<<" paid subsets "<<Pcache.size()<<" fresh-last subproblems "<<Fcache.size()<<"\n";
}
