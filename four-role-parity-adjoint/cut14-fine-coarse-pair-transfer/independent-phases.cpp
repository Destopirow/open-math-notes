#include <bits/stdc++.h>
using namespace std;
using A=array<int,64>;using Proj=array<uint8_t,256>;
void check(bool b,const char*s){if(!b)throw runtime_error(s);}
int sg(int a,int b){return __builtin_parity((unsigned)(a&b))?-1:1;}
int mod(int a){a%=3;return a<0?a+3:a;}
void wal(A& x){for(int d=32;d;d>>=1)for(int i=0;i<64;i++)if(!(i&d)){int a=x[i],b=x[i|d];x[i]=a+b;x[i|d]=a-b;}}
bool ins(vector<int>&s,int x){if(find(s.begin(),s.end(),x)!=s.end())return false;int m=s.size();for(int i=0;i<m;i++)s.push_back(s[i]^x);return true;}
map<int,Proj> cache;
const Proj& projection(int K){
 auto it=cache.find(K);if(it!=cache.end())return it->second;
 int a=K%256,b=K/256;check(0<a&&a<b&&b<(a^b)&&b<256,"kernel");
 vector<int>s{0},bass;for(int k=255;k>0;k--)if(sg(k,a)==1&&sg(k,b)==1&&ins(s,k))bass.push_back(k);
 check(bass.size()==6,"rank6");Proj p{};int n[64]={};for(int y=0;y<256;y++){int i=0;for(int h:bass)i=2*i+(sg(y,h)<0);p[y]=i;n[i]++;}
 for(int i:n)check(i==4,"fiber");check(p[0]==0&&p[a]==0&&p[b]==0&&p[a^b]==0,"grounded kernel");return cache.emplace(K,p).first->second;
}
struct Stat{long long charts=0,phases=0,support=0,color=0,pair=0,facet=0,mass=0,reg=0;};
Stat st[15];
int main(){ifstream in("independent-charts.txt");int n;in>>n;check(n==582,"atlas n");for(int k=0;k<n;k++){
 int V[14];for(int&i:V)in>>i;
 for(int q: {2,3,5,6}){int M;in>>M;while(M--){
 int mask,p,K;in>>mask>>p>>K;check(in.good(),"chart input");check(__builtin_popcount((unsigned)mask)==q,"mark");
 Stat& s=st[p];s.charts++;const auto& pi=projection(K);A sh{},uh{};
 int signs[14];for(int i=0;i<14;i++){signs[i]=(mask>>i&1)?-1:1;sh[pi[V[i]]]+=signs[i];uh[pi[V[i]]]++;}wal(sh);wal(uh);
 vector<int>bspan{0},Z,free;for(int x=63;x>=1;x--)if(mod(sh[x])==0){Z.push_back(x);if(!ins(bspan,x))free.push_back(x);}
 check(free.size()<=20,"phase count");const int phases=1<<free.size();s.phases+=phases;A spec{};spec[0]=1;for(int x:Z)spec[x]=1;
 int posN=0,negN=0,g0[64]={},h0[64]={},ng=0,nh=0;A uFine{},vFine{};bool initialized=false;
 for(int f=0;f<phases;f++){
  // Fresh full inverse each phase, descending gauge, not author Gray recurrence.
  A r=spec;for(int j=0;j<(int)free.size();j++)if(f>>j&1)r[free[j]]=-1;wal(r);
  int P0=0,N0=0;for(int&i:r){i=mod(i);P0+=i==1;N0+=i==2;}
  int occ=P0+N0;if(occ>27)continue;s.support++;check(p!=0,"support-only failed");
  if(!initialized){initialized=true;int c=19-p,d=8+p;bool norm=mod(c-d)==1;posN=norm?c:d;negN=27-posN;
   for(int i=0;i<14;i++){bool actualPlus=((mask>>i&1)!=0)==(p<7);if(actualPlus==norm){h0[pi[V[i]]]++;nh++;}else{g0[pi[V[i]]]++;ng++;}}
   // Count ordered physical pairs first; divide by two (not author's unordered recurrence).
   int trit[256]={};for(int i=0;i<14;i++)for(int j=0;j<14;j++)if(i!=j)trit[V[i]^V[j]]+=signs[i]*signs[j];
   for(int y=1;y<256;y++){check(trit[y]%2==0,"pair parity");int t=mod(-1-trit[y]/2);if(t==1)uFine[pi[y]]++;if(t==2)vFine[pi[y]]++;}
  }
  int ga=2*posN+negN-2*P0-N0,ha=posN+2*negN-P0-2*N0;check(ga%3==0&&ha%3==0,"credit integrality");if(ga<0||ha<0)continue;s.color++;ga/=3;ha/=3;
  A same{},opp{};for(int x=0;x<64;x++)if(r[x])for(int y=x+1;y<64;y++)if(r[y]){if(r[x]==r[y])same[x^y]++;else opp[x^y]++;}
  int l=0,rr=0,tot=0;for(int z=0;z<64;z++){l+=max(uFine[z]+2*vFine[z],same[z]+2*opp[z]);rr+=max(2*uFine[z]+vFine[z],2*same[z]+opp[z]);tot+=max(uFine[z]+vFine[z],same[z]+opp[z]);}
  int S=(posN*(posN-1)+negN*(negN-1))/2,O=posN*negN;if(l>S+2*O||rr>2*S+O||tot>S+O){s.pair++;continue;}
  A u{};for(int i=0;i<64;i++)u[i]=r[i]!=0;wal(u);bool flag=false;for(int i=1;i<64;i++)if(abs(u[i])+abs(uh[i])>40-occ)flag=true;if(flag){s.facet++;continue;}
  A demand{};int total=0;for(int z=0;z<64;z++){int W=0;for(int x=0;x<64;x++){int t=r[x^z];if(t)W+=g0[x]*(t==1?2:1)+h0[x]*(t==1?1:2);}check((8-W)%3==0,"weight mod");demand[z]=max(0,(8-W)/3);total+=demand[z];}
  if(total>ga*ng+ha*nh){s.mass++;continue;}
  int G=0,H=0;for(int z=0;z<64;z++){int a=0,b=0;for(int x=0;x<64;x++)if(demand[x^z]){a+=g0[x];b+=h0[x];}G=max(G,a);H=max(H,b);}
  if(total>ga*G+ha*H){s.reg++;continue;}
  cerr<<"SURVIVOR "<<k<<' '<<q<<' '<<mask<<' '<<p<<' '<<K<<' '<<f<<endl;return 2;
 }
 } }
 if(k%50==0)cerr<<"geometry "<<k<<endl;
 }
 for(int p=0;p<15;p++)if(st[p].charts){auto s=st[p];cout<<p<<' '<<s.charts<<' '<<s.phases<<' '<<s.support<<' '<<s.color<<' '<<s.pair<<' '<<s.facet<<' '<<s.mass<<' '<<s.reg<<'\n';}
 cout<<"physical kernels "<<cache.size()<<endl;
}
