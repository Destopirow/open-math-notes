#define main screenmain
#include "screen.cpp"
#undef main
int main(){
  read0();
  vector<N>A;
  for(auto n:D)if(n.site==1)A.push_back(n);
  sort(A.begin(),A.end(),[](auto&a,auto&b){
    return a.t<b.t;
  });
  assert(A.size()==129);
  vector<pair<int,int>>E{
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
  };
  auto W=[](const string&t){
    int n=1;
    for(int j=2;j<=9-(int)t.size();j++)n*=j;
    return n;
  };
  vector<int>w,ref;
  for(auto&n:A){
    ref.push_back(lab(139,"25046",n));
    w.push_back(W(n.t));
  }
  struct X{
    int v=999,n=0;
    string code;
  };
  X mins[2][128],raw[2][128];
  map<tuple<int,int,int>,int>clean;
  for(int width=1;width<=5;width++){
    int N=pow(10,width);
    for(int i=0;i<N;i++){
      auto q=to_string(i);
      q=string(width-q.size(),'0')+q;
      vector<int>ks;
      for(int c=width==1?0:1;c<width;c++)ks.push_back(128+c);
      for(int k:{
        137,138,139
      })ks.push_back(k);
      for(int k:ks){
        int last[100],ww[100]{
        },labv[129],xx[100]{
        },bits[100]{
        };
        fill(last,last+100,-1);
        int labels=0,base=0,baseN=0;
        for(int j=0;j<129;j++){
          int z=lab(k,q,A[j]);
          labv[j]=z;
          ww[z]+=w[j];
          xx[z]++;
          if(last[z]==-1)last[z]=ref[j],labels++;
          else if(last[z]!=ref[j])last[z]=-2;
        }
        for(int j=0;j<7;j++){
          auto[a,b]=E[j];
          if(labv[a]==labv[b])bits[labv[a]]|=1<<j;
        }
        vector<int>l;
        for(int j=0;j<100;j++){
          if(last[j]==-2)base+=ww[j],baseN+=xx[j];
          else if(bits[j])l.push_back(j);
        }
        if(!base){
          int k0=0;
          for(int j=0;j<7;j++)k0+=(labv[E[j].first]!=labv[E[j].second]);
          clean[{
            width,labels,k0
          }]++;
          cout<<"refine "<<width<<" "<<k<<" "<<q<<" "<<labels<<" "<<k0<<"\n";
        }
        for(int s=0;s<2;s++){
          if(width==4+s)continue;
          if(base>mins[s][127].v&&baseN>raw[s][127].v)continue;
          for(int e=0;e<128;e++){
            int z=base,n=baseN;
            for(auto j:l)if(e&bits[j])z+=ww[j],n+=xx[j];
            auto upd=[&](X&x,int v){
              if(v<x.v)x.v=v,x.n=0,x.code=to_string(k)+":"+q;
              if(v==x.v)x.n++;
            };
            upd(mins[s][e],z);
            upd(raw[s][e],n);
          }
        }
      }
    }
  }for(int s=0;s<2;s++)for(int e=0;e<128;e++){
    auto x=mins[s][e],y=raw[s][e];
    cout<<"cost "<<s+4<<" "<<e<<" "<<x.v<<" "<<x.n<<" "<<x.code<<" "<<y.v<<" "<<y.n<<" "<<y.code<<"\n";
  }
  for(auto [v,n]:clean){
    auto [w,l,e]=v;
    cerr<<"refinements "<<w<<" "<<l<<" "<<e<<" "<<n<<"\n";
  }
}
