#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
struct Case{int idx,n,perfect,ne;vector<string> C;set<pair<int,int>> E;};
struct Bank{vector<string> v;};
int R[256];
void addbank(Bank &B,unordered_set<string>&S,string const&v){if(S.insert(v).second)B.v.push_back(v);}
pair<bool,set<pair<int,int>>> solve(Case &c,long long &joins,long long &updates){
 int n=c.n;uint32_t M[10][10]={};bool used[10]={};for(int t=0;t<n;t++)for(int j=0;j<(int)c.C[t].size();j++){int x=c.C[t][j]-'0';used[x]=1;if(j)M[c.C[t][j-1]-'0'][x]|=1u<<t;}
 vector<int>A;bool absent=false;for(int d=0;d<10;d++){if(used[d])A.push_back(d);else if(!absent){A.push_back(d);absent=true;}}
 // Overlapping length-five banks, common symbol at position five. Store actual active-edge vectors.
 vector<Bank>L(10),H(10);vector<unordered_set<string>>LS(10),HS(10);
 for(int a:A)for(int b:A)for(int d:A)for(int e:A)for(int f:A){uint32_t V[4]={M[a][b],M[b][d],M[d][e],M[e][f]};string k(n,0);for(int t=0;t<n;t++)k[t]=((V[0]>>t)&1)|(((V[1]>>t)&1)<<1)|(((V[2]>>t)&1)<<2)|(((V[3]>>t)&1)<<3);addbank(L[f],LS[f],k);addbank(H[a],HS[a],k);}
 set<pair<int,int>> got;bool perfect=false;
 for(int center:A){auto &l=L[center].v,&h=H[center].v;
  if(l.size()>h.size()){} // keep orientation
  int words=(h.size()+63)/64, pairs=n*(n-1)/2;
  joins+=(long long)l.size()*h.size();
  vector<pair<int,int>> P;for(int i=0;i<n;i++)for(int j=i+1;j<n;j++)P.push_back({i,j});
  // Each equality set indexed by (pair,left nibble of each target). Right raw masks grouped first in 256 codes.
  vector<vector<uint64_t>> masks(pairs*256,vector<uint64_t>());
  vector<vector<vector<int>>> bins(pairs,vector<vector<int>>(256));
  for(int p=0;p<pairs;p++){auto[i,j]=P[p];for(int k=0;k<(int)h.size();k++)bins[p][(unsigned char)h[k][i]*16+(unsigned char)h[k][j]].push_back(k);}
  auto get=[&](int p,int a,int b)->vector<uint64_t>&{auto &out=masks[p*256+a*16+b];if(out.empty()){out.assign(words,0);for(int u=0;u<16;u++)for(int v=0;v<16;v++)if(R[a|(u<<4)]==R[b|(v<<4)])for(int k:bins[p][u*16+v])out[k/64]|=1ull<<(k%64);}return out;};
  vector<uint64_t> clean(words),once(words);
  vector<pair<int,int>> ord;ord.reserve(pairs);
  for(auto &s:l){
   fill(clean.begin(),clean.end(),~0ull);if(h.size()%64)clean.back()=(1ull<<(h.size()%64))-1;fill(once.begin(),once.end(),0);
   ord.clear();for(int p=0;p<pairs;p++){auto [i,j]=P[p];int a=s[i],b=s[j]; // pairs sharing same raw active left behavior likely collide
    ord.push_back({a==b?0:__builtin_popcount((unsigned)(a^b))+1,p});}sort(ord.begin(),ord.end());
   bool live=true;
   for(auto [priority,p]:ord){auto[i,j]=P[p];auto &eq=get(p,s[i],s[j]);uint64_t any=0;updates++;for(int k=0;k<words;k++){once[k]=(once[k]&~eq[k])|(clean[k]&eq[k]);clean[k]&=~eq[k];any|=clean[k]|once[k];}if(!any){live=false;break;}}
   if(!live)continue;
   for(auto x:clean)if(x){perfect=true;break;}
   if(perfect)return {true,got};
   for(int p=0;p<pairs;p++){if(got.count(P[p]))continue;auto[i,j]=P[p];auto&eq=get(p,s[i],s[j]);for(int k=0;k<words;k++)if(once[k]&eq[k]){got.insert(P[p]);break;}}
  }
 }
 return {false,got};
}
int main(){for(int m=0;m<256;m++){int run=0;for(int e=0;e<=8;e++){if(e<8&&(m>>e&1)){run++;continue;}if(run){int v=1;for(int r=1;r<run;r++)v*=9;R[m]+=v;run=0;}}}
 ifstream f("spectra.in");vector<Case>V;Case c;while(f>>c.idx>>c.n>>c.perfect>>c.ne){c.C.resize(c.n);c.E.clear();for(auto&t:c.C)f>>t;for(int i=0;i<c.ne;i++){int x,y;f>>x>>y;c.E.insert({x,y});}V.push_back(c);}
 atomic<int>done=0,bad=0;
 #pragma omp parallel for schedule(dynamic,1)
 for(int i=0;i<(int)V.size();i++){auto&c=V[i];long long joins=0,updates=0;auto[p,e]=solve(c,joins,updates);bool ok=p==bool(c.perfect)&&(p||c.ne<0||e==c.E);if(!ok)bad++;int d=++done;
 #pragma omp critical
 {ofstream o("spectra.tsv",ios::app);o<<c.idx<<" "<<p<<" "<<e.size()<<" "<<joins<<" "<<updates<<" "<<ok<<" ";for(auto [a,b]:e)o<<a<<","<<b<<";";o<<"\n";if(d%20==0||!ok)cerr<<d<<"/"<<V.size()<<" bad "<<bad<<" row "<<c.idx<<"\n";}
 }cout<<"complete "<<done<<" mismatch "<<bad<<"\n";
}
