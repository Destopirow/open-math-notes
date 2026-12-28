#include <bits/stdc++.h>
using namespace std;
constexpr int N=68;
struct Opt{array<unsigned char,N> hit{};int mult=0;};
vector<Opt> opt[9];array<unsigned char,N> pref[10];
uint64_t hist[69]{},total=0;set<string> high;int w;
void visit(int j,uint64_t mass){
 if(j==w){
  total+=mass;
  for(int c=1;c<w;c++){
   int labels[100];fill(labels,labels+100,-1);int ranks=0;string key(N,'\0');
   for(int i=0;i<N;i++){int x=10*pref[c][i]+(pref[w][i]-pref[c][i]);if(labels[x]<0)labels[x]=ranks++;key[i]=labels[x];}
   hist[ranks]+=mass;if(ranks>=12)high.insert(key);
  }return;
 }
 for(auto&x:opt[j]){for(int i=0;i<N;i++)pref[j+1][i]=pref[j][i]+x.hit[i];visit(j+1,mass*x.mult);}
}
int main(int argc,char**argv){
 string t[N];int m;for(int i=0;i<N;i++){cin>>t[i]>>m;assert(m==1);}
 w=atoi(argv[1]);assert(w>=2&&w<=9);
 for(int j=0;j<w;j++){
  map<array<unsigned char,N>,int> p;
  for(char d='0';d<='9';d++){array<unsigned char,N> h{};for(int i=0;i<N;i++)h[i]=t[i][j]==d;if(accumulate(h.begin(),h.end(),0)==N)h={};p[h]++;}
  for(auto&[h,k]:p)opt[j].push_back({h,k});
 }
 visit(0,1);cout<<"width "<<w<<" words "<<total<<" high "<<high.size()<<"\n";for(int j=1;j<=68;j++)if(hist[j])cout<<"rank "<<j<<" "<<hist[j]<<"\n";
 if(argc>2){ifstream f(argv[2],ios::binary);assert(f);set<string> check;int32_t a,b;string k(N,'\0');while(f.read((char*)&a,4)){assert(f.read((char*)&b,4));assert(f.read(k.data(),N));check.insert(k);}assert(check==high);cout<<"all high green partitions identical "<<high.size()<<"\n";}
}
