#define main screenmain
#include "screen.cpp"
#undef main
using V=vector<int>;
struct Cell{
  int j,arity=-1,optim=-1;
  V g;
  int bk;
  string bq;
};
int ar(int k,string const&q,V const&g){
  bool z[100]{
  };
  int n=0;
  for(int i:g){
    int j=lab(k,q,D[i]);
    if(!z[j])z[j]=true,n++;
  }return n;
}
int main(){
  read0();
  V H;
  for(int i=0;i<D.size();i++)if(D[i].site==1)H.push_back(i);
  sort(H.begin(),H.end(),[](int a,int b){
    return D[a].t<D[b].t;
  });
  V g;
  for(auto i:H)if(lab(139,"25046",D[i])==lab(139,"25046",D[H[0]]))g.push_back(i);
  assert(g.size()==45);
  auto E=vector<pair<int,int>>{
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
  vector<pair<int,string>>third;
  for(int w=1;w<=3;w++)for(int i=0;i<pow(10,w);i++){
    string q=to_string(i);
    q=string(w-q.size(),'0')+q;
    auto ks=vector<int>{
      137,138,139
    };
    for(int c=w==1?0:1;c<w;c++)ks.push_back(128+c);
    for(int k:ks){
      bool ok=true;
      for(auto [j,t]:E)if(lab(k,q,D[H[j]])==lab(k,q,D[H[t]]))ok=false;
      if(ok)third.push_back({
        k,q
      });
    }
  }vector<Cell>cells;
  for(auto [k,q]:third){
    map<int,V>d;
    for(int j:g)d[lab(k,q,D[j])].push_back(j);
    for(auto [r,gl]:d)cells.push_back({
      r,-1,-1,gl,k,q
    });
  }
  for(auto c:cells){
    auto upd=[&](int k,string q,int &best,int&bk,string&bq){
      int v=ar(k,q,c.g);
      if(v>best)best=v,bk=k,bq=q;
    };
    int bp=0,pk;
    string pq;
    ifstream h("work/high.tsv");
    assert(h);
    string q;
    int k,t,count=0;
    while(h>>k>>q>>t){
      count++;
      if(bp<c.g.size())upd(k,q,bp,pk,pq);
    }assert(count==146700);
    // Extra known low-arity physical answers provide witnesses only. The certified cutoff is still 12.
    for(int w=3;w<=5;w++)if(bp<min(12,(int)c.g.size()))for(int i=0;i<pow(10,w);i++){
      auto q=to_string(i);
      q=string(w-q.size(),'0')+q;
      for(int k:{
        137,138,139
      })upd(k,q,bp,pk,pq);
      for(int j=1;j<w;j++)upd(128+j,q,bp,pk,pq);
    }
    int pu=max(bp,min(12,(int)c.g.size()));
    int cheapcap=0;
    string cq;
    for(int w:{
      1,2
    }){
      int rem=3-w;
      for(int i=0;i<pow(10,w);i++){
        auto q=to_string(i);
        q=string(w-q.size(),'0')+q;
        for(int k:vector<int>{
          w==1?128:129,137,138,139
        }){
          map<int,V>d;
          for(int j:c.g)d[lab(k,q,D[j])].push_back(j);
          int su=0;
          string t=to_string(k)+":"+q;
          for(auto [l,gl]:d){
            int b=1;
            string repr="stop";
            for(int z=0;z<pow(10,rem);z++){
              auto p=to_string(z);
              p=string(rem-p.size(),'0')+p;
              for(int rk:vector<int>{
                rem==1?128:129,137,138,139
              }){
                int s=ar(rk,p,gl);
                if(s>b)b=s,repr=to_string(rk)+":"+p;
              }
            }su+=b;
            t+=","+to_string(l)+"="+repr;
          }if(su>cheapcap)cheapcap=su,cq=t;
        }
      }
    }
    cout<<"cap "<<c.bk<<" "<<c.bq<<" "<<c.j<<" "<<c.g.size()<<" "<<bp<<" "<<pu<<" "<<pk<<" "<<pq<<" "<<cheapcap<<" "<<cq<<" => "<<max(bp,cheapcap)<<" "<<max(pu,cheapcap)<<"\n";
  }
}
