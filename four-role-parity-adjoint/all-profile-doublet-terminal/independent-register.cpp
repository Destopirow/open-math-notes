#include <bits/stdc++.h>
using namespace std;using U=uint64_t;
int pop(U x){return __builtin_popcountll(x);}
U trans(U x,int t){U z=0;while(x){int j=__builtin_ctzll(x);x&=x-1;z|=U(1)<<(j^t);}return z;}
vector<int> pts(U x){vector<int>a;while(x){int j=__builtin_ctzll(x);x&=x-1;a.push_back(j);}return a;}
struct Color{array<int,64> c;array<int,256> hist{};};
Color color(U p){
 Color out;for(int x=0;x<64;x++){int z=pop(p&trans(p,x));int val=z*2+((p>>x)&1);out.c[x]=val;out.hist[val]++;}return out;
}
struct Result{long long common=0,placements=0;int min=65;array<long long,65> hist{};};
struct Match{
 U P,Q,E,F;Color C,D;int source[64],tgt[64],lens[6];Result &ans;bool mixed;
 Match(U p,U q,U e,U f,Result &a,bool m):P(p),Q(q),E(e),F(f),C(color(p)),D(color(q)),ans(a),mixed(m){}
 void basis(){int m=1;source[0]=0;U used=1;
  for(int i=0;i<6;i++){int best=-1;array<int,64> hist{};vector<int> quality;for(int x=1;x<64;x++)if(!(used>>x&1)){vector<int> score;for(int j=0;j<m;j++)score.push_back(C.hist[C.c[source[j]^x]]);sort(score.begin(),score.end());if(best<0||score<quality){best=x;quality=score;}}
   for(int j=0;j<m;j++){source[j+m]=source[j]^best;used|=U(1)<<source[j+m];}m*=2;
  }
 }
 void done(){
  U r=0,e=0;for(int i=0;i<64;i++){if(P>>source[i]&1)r|=U(1)<<tgt[i];if(E>>source[i]&1)e|=U(1)<<tgt[i];}
  if(r!=Q)throw runtime_error("rooted carrier not matched");ans.common++;
  for(int z=0;z<(mixed?1:64);z++){int h=pop(trans(e,z)&F);ans.min=min(ans.min,h);ans.hist[h]++;ans.placements++;}
 }
 void rec(int m,U used){if(m==64){done();return;}for(int w=1;w<64;w++)if(!(used>>w&1)){
   bool ok=true;for(int i=0;i<m;i++)if(C.c[source[m+i]]!=D.c[tgt[i]^w]){ok=false;break;}if(!ok)continue;
   U next=used;for(int i=0;i<m;i++){tgt[m+i]=tgt[i]^w;next|=U(1)<<tgt[m+i];}rec(m*2,next);
  }}
 void run(){if(C.hist!=D.hist)return;basis();tgt[0]=0;rec(1,1);}
};
int main(){
 ifstream s("independent-sectors.txt"),jobs("independent-pairs.txt");vector<array<U,2>> a;int k;U b,c;while(s>>k>>b>>c){if(k!=(int)a.size())throw runtime_error("index");a.push_back({b,c});}
 int kind,i,j;Result agg[2];int counts[2]={},with[2]={};
 while(jobs>>kind>>i>>j){U P=a[i][kind],Q=a[j][kind],E=a[i][1-kind],F=a[j][1-kind];if(kind==0){P|=1;Q|=1;}else{E&=~U(1);F&=~U(1);}
  Result r;
  if(kind==0){Match m(P,Q,E,F,r,false);m.run();}
  else{ // Root source in its actual affine common carrier. For each target point root, compare centered memberships.
   int root=__builtin_ctzll(P);
   for(int t:pts(Q)){Match m(trans(P,root),trans(Q,t),E,F,r,true);m.run();}
  }
  if(r.hist[0])throw runtime_error("zero overlap");
  cout<<kind<<' '<<i<<' '<<j<<' '<<r.common<<' '<<r.placements<<' '<<r.min<<'\n';counts[kind]++;with[kind]+=r.common!=0;auto &x=agg[kind];x.common+=r.common;x.placements+=r.placements;x.min=min(x.min,r.min);for(int z=0;z<65;z++)x.hist[z]+=r.hist[z];
  if((counts[0]+counts[1])%25==0)cerr<<"completed "<<counts[0]+counts[1]<<endl;
 }
 for(int k=0;k<2;k++){auto &r=agg[k];cerr<<"kind "<<k<<" pair "<<counts[k]<<" with "<<with[k]<<" common "<<r.common<<" placements "<<r.placements<<" min "<<r.min<<" hist";for(int z=0;z<65;z++)cerr<<' '<<r.hist[z];cerr<<endl;}
}
