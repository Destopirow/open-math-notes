// Exact RED injection search: concatenate two honest half-words, combining additive spectra plus crossing substrings.
#include <bits/stdc++.h>
using namespace std;
const int N=12;int Cc[10][10],pow10v[9];struct Half{array<int,N>r,a;string word;};struct Target{array<int,10> p;string s;Target(string u):s(u){p.fill(-30);for(int j=0;j<(int)u.size();j++)p[u[j]-48]=j;}};
struct Solver{
 vector<Target>X;int n;array<vector<Half>,10> halves(int w,bool left){array<vector<Half>,10>H;array<set<array<int,2*N>>,10>seen;int lim=1;for(int i=0;i<w;i++)lim*=10;for(int z=0;z<lim;z++){string s=to_string(z);s=string(w-s.size(),'0')+s;int endpoint=(left?s.back():s.front())-'0';Half h{};h.word=s;array<int,2*N>key{};for(int i=0;i<n;i++){int pref=0,suff=0,r=0;auto&p=X[i].p;
 for(int j=0;j<w;j++){int b=p[s[j]-48];suff=(b<0?0:j&&b==p[s[j-1]-48]+1?suff+1:1);if(suff==j+1)pref=suff;for(int k=2;k<=suff;k++)r+=pow10v[k-2];}
 h.r[i]=key[2*i]=r;h.a[i]=key[2*i+1]=left?suff:pref;
 }if(seen[endpoint].insert(key).second)H[endpoint].push_back(h);}return H;}
 string solve(int w,long long&eval){int cut=w/2;if(!cut)return "";auto L=halves(cut,true),R=halves(w-cut,false);for(int u=0;u<10;u++)for(int v=0;v<10;v++){bool cross[N];for(int i=0;i<n;i++)cross[i]=X[i].p[u]>=0&&X[i].p[v]==X[i].p[u]+1;
 // Each actually possible left/right half signature carries its own honest word. Check every joined pair.
 for(const Half&l:L[u])for(const Half&r:R[v]){eval++;int a[N],j=0;for(;j<n;j++){a[j]=l.r[j]+r.r[j]+(cross[j]?Cc[l.a[j]][r.a[j]]:0);int k=0;while(k<j&&a[k]!=a[j])k++;if(k<j)break;}if(j==n)return l.word+r.word;}}
 return "";}
};
int main(int ac,char**av){pow10v[0]=1;for(int i=1;i<9;i++)pow10v[i]=10*pow10v[i-1];for(int i=1;i<=5;i++)for(int j=1;i+j<=9&&j<=5;j++){for(int x=1;x<=i;x++)for(int y=1;y<=j;y++)Cc[i][j]+=pow10v[x+y-2];}
 ifstream in(av[1]);ofstream out(av[2]);string addr,head,t;int b,M,old,n;while(in>>addr>>head>>b>>M>>old>>n){Solver s;s.n=n;int W=0;for(int i=0;i<n;i++){in>>t;s.X.emplace_back(t);W+=1+(t.size()==7);}int best=old,winner=0;string q;long long eval=0;vector<int>covered;for(int w=9;w>=2;w--){int val=(b-1-((M>>w)&1))*W;if(val<=best)continue;covered.push_back(w);auto u=s.solve(w,eval);if(u.size()){best=val;winner=w;q=u;}}
 out<<addr<<"\t"<<head<<"\t"<<old<<"\t"<<best<<"\t"<<(q.size()?q:"-")<<"\t";for(auto w:covered)out<<w;out<<"\t"<<eval<<endl;}
}
