#include<bits/stdc++.h>
using namespace std;
struct Name{string t;array<int,10>p;int h;Name(string z):t(z),h(z.size()==7){p.fill(-100);for(int i=0;i<(int)z.size();i++)p[z[i]-'0']=i;}};
using Histo=vector<pair<int,int>>;
int main(int ac,char**av){ifstream in(av[1]);string id,t;int n;while(in>>id>>n){
 vector<Name>T;int hh=0;for(int i=0;i<n;i++){in>>t;T.emplace_back(t);hh+=T.back().h;}
 int W=n+hh;if(n==1){cout<<id<<" "<<n<<" "<<hh<<" "<<4*W<<" -1 -1\n";continue;}
 array<set<Histo>,6> all;int H[6][150]{};
 for(int w=1;w<=5;w++){
  int limit=1;for(int z=0;z<w;z++)limit*=10;
  for(int v=0;v<limit;v++){
   int q[5],z=v;for(int j=w-1;j>=0;j--){q[j]=z%10;z/=10;}
   array<array<pair<int,int>,625>,7> cnt{}; // G 0..3; Y 4; L 5; RED 6 (literal substring vector)
   for(auto&x:T){
    int hit[6]={},y=0;for(int j=0;j<w;j++){hit[j+1]=hit[j]+(j<(int)x.t.size()&&x.t[j]-48==q[j]);y+=x.p[q[j]]>=0;}auto add=[&](int a,int b){cnt[a][b].first++;cnt[a][b].second+=x.h;};
    if(w==1)add(0,hit[w]);else for(int c=1;c<w;c++)add(c-1,10*hit[c]+hit[w]-hit[c]);
    add(4,y);int tails[5],s=0;for(int j=0;j<w;j++)if(x.p[q[j]]>=0){int p=x.p[q[j]],k=0;while(k<s&&tails[k]<p)k++;tails[k]=p;if(k==s)s++;}add(5,s);
    int red=0;for(int k=2;k<=w;k++){int count=0;for(int j=0;j+k<=w;j++){int p=x.p[q[j]];if(p<0)continue;bool ok=true;for(int l=1;l<k;l++)if(x.p[q[j+l]]!=p+l){ok=false;break;}count+=ok;}red=red*5+count;} // length2 count can be 4; later digits <=3, so unique
    add(6,red);
   }
   auto take=[&](int k){Histo g;for(auto a:cnt[k])if(a.first)g.push_back(a);sort(g.rbegin(),g.rend());if(!all[w].insert(g).second)return;vector<int>pref{0};for(auto [x,y]:g)pref.push_back(pref.back()+x);int a=g.size();
    for(int m=1;m<=n;m++)for(int s=min(a,m);s>H[w][m];s--)if(m<=s+pref[a-s]){H[w][m]=s;break;}
   };if(w==1)take(0);else for(int c=1;c<w;c++)take(c-1);for(int k=4;k<=6;k++)take(k);
  }
 }
 int fresh=0;for(int w=1;w<=5;w++)for(auto&g:all[w]){int total=0;for(auto [m,h]:g){if(m==1){total+=3*(m+h);continue;}int s=0;for(int w2=1;w2<=5;w2++)if(w2!=w)s=max(s,H[w2][m]);total+=max({0,4*(1+!!h)-m-h,m+h+s+min(s,h)});}fresh=max(fresh,total);}
 int s=min(n,n<=30?n:29),paid=W+s+min(s,hh);cout<<id<<" "<<n<<" "<<hh<<" "<<max({0,5*(1+!!hh)-W,paid,fresh})<<" "<<paid<<" "<<fresh<<"\n"<<flush;
 }}
