#include <bits/stdc++.h>
using namespace std;
struct T {string s; int pos[10],w,old; T(string x):s(x),w(x.size()==7?2:1),old(0){fill(pos,pos+10,-1);for(int i=0;i<(int)x.size();i++)pos[x[i]-48]=i;}};
int green(const vector<int>& q,int c,const T&t){int x=0,y=0;for(int i=0;i<(int)q.size();i++)if(t.pos[q[i]]==i){if(i<c)x++;else y++;}return x*10+y;}
int yellow(const vector<int>&q,const T&t){int x=0;for(int d:q)x+=t.pos[d]>=0;return x;}
int lcs(const vector<int>&q,const T&t){int a[10]={},b[10];for(int x:q){b[0]=0;for(int j=1;j<=(int)t.s.size();j++)b[j]=max({a[j],b[j-1],a[j-1]+int(t.s[j-1]-48==x)});copy(b,b+t.s.size()+1,a);}return a[t.s.size()];}
int red(const vector<int>&q,const T&t){int v=0;for(int i=0;i<(int)q.size();i++){int p=t.pos[q[i]];if(p<0)continue;int code=1;for(int j=i+1;j<(int)q.size()&&t.pos[q[j]]==p+j-i;j++){v+=code;code*=6;}}return v;}
int get(vector<int> q,int k,const T&t){if(k==137)return yellow(q,t);if(k==138)return lcs(q,t);if(k==139)return red(q,t);return green(q,k-128,t);}
vector<int> digits(string s){vector<int> v;for(char c:s)v.push_back(c-48);return v;}
using Hist=vector<pair<int,int>>;int main(int ac,char**av){ifstream f(av[1]);vector<T>Tt;string s;while(f>>s)Tt.emplace_back(s);for(auto anch: {0,1,10}){vector<T> X;for(auto&t:Tt)if(green(digits("6082"),2,t)==anch)X.push_back(t);int n=X.size();set<Hist> hists[6][4];int H[6][65]{};for(int w=1,p=10;w<=5;w++,p*=10){for(int z=0;z<p;z++){string s=to_string(z);s=string(w-s.size(),'0')+s;auto d=digits(s);vector<int>ks={137,138,139};for(int k=(w==1?0:1);k<w;k++)ks.push_back(128+k);
 for(int k:ks){map<int,pair<int,int>> g;for(auto&t:X){auto&v=g[get(d,k,t)];v.first++;v.second+=t.w==2;}Hist h;for(auto [_,v]:g)h.push_back(v);sort(h.rbegin(),h.rend());hists[w][k<137?0:k==138?1:k==139?2:3].insert(h);}}
 for(int j=0;j<4;j++)for(auto &h:hists[w][j]){int a=h.size();vector<int> p(a+1);for(int i=0;i<a;i++)p[i+1]=p[i]+h[i].first;for(int m=1;m<=n;m++)for(int t=min(a,m);t>H[w][m];t--)if(m<=t+p[a-t]){H[w][m]=t;break;}}
 }cout<<n<<" profile";for(int w=1;w<=5;w++){for(int i=1;i<=n;i++)cout<<" "<<H[w][i];}cout<<"\n";
 for(int w=1;w<=5;w++){cout<<n<<" "<<w;for(int j=0;j<4;j++){int mx=0;for(auto&h:hists[w][j]){int sc=0;for(auto [sz,hv]:h){int W=sz+hv;int m=0;for(int k=1;k<=5;k++)if(k!=w)m=max(m,H[k][sz]);int hold=max(0,4*(1+!!hv)-W);sc+=sz==1?3*W:max(hold,W+m+min(m,hv));}mx=max(mx,sc);}cout<<" "<<mx;}cout<<endl;}}
}
