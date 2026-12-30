#include<bits/stdc++.h>
using namespace std;
struct N{
  string t;
  int site;
  int p[10];
  int edge[100];
};
vector<N>D;
int runs[256];
int lab(int k,string const&q,N const&n){
  int a=0,b=0;
  if(k<137){
    int cut=k-128;
    for(int j=0;j<q.size();j++)if(n.p[q[j]-48]==j)(j<cut?a:b)++;
    return a*10+b;
  }if(k==137){
    for(char x:q)a+=n.p[x-48]>=0;
    return a;
  }if(k==138){
    unsigned z=0;
    for(char x:q){
      int h=n.p[x-48];
      unsigned u=z|(h<0?0:1u<<h);
      z=u&~(u-2*z-1);
    }return __builtin_popcount(z);
  }for(int j=1;j<q.size();j++)a|=n.edge[10*(q[j-1]-48)+(q[j]-48)]<<(j-1);
  return runs[a];
}
void read0(){
  ifstream f("cert/site.txt");
  string l,t;
  int s;
  while(getline(f,l)){
    istringstream z(l);
    z>>s;
    while(z>>t){
      N n{
      };
      n.t=t;
      n.site=s;
      fill(n.p,n.p+10,-1);
      for(int j=0;j<t.size();j++){
        n.p[t[j]-48]=j;
        if(j)n.edge[10*(t[j-1]-48)+t[j]-48]=1;
      }D.push_back(n);
    }
  }assert(D.size()==375);
  map<vector<int>,int>m;
  for(int i=0;i<256;i++){
    vector<int>v;
    for(int j=0;j<8;){
      if(i>>j&1){
        int h=j;
        while(i>>h&1)h++;
        v.push_back(h-j);
        j=h;
      }else j++;
    }sort(v.begin(),v.end());
    runs[i]=m.try_emplace(v,m.size()).first->second;
  }
}
int main(){
  read0();
  for(int w=1;w<=5;w++){
    int N=pow(10,w);
    map<tuple<int,int,int,int>,int>stats;
    int least=400;
    vector<string>best;
    for(int i=0;i<N;i++){
      auto q=to_string(i);
      q=string(w-q.size(),'0')+q;
      vector<int>ks;
      for(int c=w==1?0:1;c<w;c++)ks.push_back(128+c);
      for(int k:{
        137,138,139
      })ks.push_back(k);
      for(int k:ks){
        int in[100]{
        },out[100]{
        },sites[100]{
        },sum=0;
        for(auto&n:D){
          int j=lab(k,q,n);
          (n.site==1?in[j]:out[j])++;
          sites[j]|=1<<n.site;
        }int err=0,pure=0,arity=0,lmax=0,div=0,nonref=0;
        for(int j=0;j<100;j++){
          err+=min(in[j],out[j]);
          if(in[j]&&!out[j])pure+=in[j],div++;
          if(in[j])lmax=max(lmax,in[j]);
          if(in[j]+out[j])arity++;
          if(sites[j]&(sites[j]-1))nonref++;
        }if(!err){
          stats[{
            div,lmax,arity,nonref
          }]++;
          cout<<"clean "<<w<<" "<<k<<" "<<q<<" "<<div<<" "<<arity<<" "<<nonref<<"\n";
        } if(div>=1&&div+!!err>=2){
          if(err<least)least=err,best.clear();
          if(err==least&&best.size()<5)best.push_back(to_string(k)+" "+q+" pure "+to_string(pure)+" lmax "+to_string(lmax));
        }
      }
    }cerr<<w<<" stats ";
    for(auto [k,n]:stats){
      auto[a,b,c,d]=k;
      cerr<<"("<<a<<","<<b<<","<<c<<","<<d<<")="<<n<<" ";
    }cerr<<"\nleast "<<least;
    for(auto&t:best)cerr<<" | "<<t;
    cerr<<"\n";
  }return 0;
}
