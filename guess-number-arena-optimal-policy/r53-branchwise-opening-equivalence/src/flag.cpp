#include <bits/stdc++.h>
using namespace std;using U=uint64_t;struct Part{string lab;int k;string act;};
struct World{
 vector<string> W;vector<int>wt;vector<array<int8_t,10>>pos;vector<Part>P;int n,distinct;string mode;
 World(string f,string m):mode(m){ifstream in(f);string t;while(getline(in,t)){W.push_back(t);array<int8_t,10>p;p.fill(-1);for(int i=0;i<t.size();i++)p[t[i]-48]=i;pos.push_back(p);int w=1;for(int k=2;k<=9-t.size();k++)w*=k;wt.push_back(w);}n=W.size();if(!n)throw 1;}
 void build(){map<string,string> all;for(int a=0;a<10;a++)for(int b=0;b<10;b++)for(char op:mode){int mp[8];fill(mp,mp+8,-1);int u=0;string lab(n,0);
 for(int i=0;i<n;i++){int x=pos[i][a],y=pos[i][b],v;if(op=='L')v=(x>=0||y>=0)+(x>=0&&x<y);else if(op=='Y')v=(x>=0)+(y>=0);else if(op=='G')v=(x==0)*2+(y==1);else if(op=='R')v=x>=0&&y==x+1;else throw 2;if(mp[v]<0)mp[v]=u++;lab[i]=mp[v];}
 all.emplace(move(lab),string(1,op)+char(48+a)+char(48+b));}
 distinct=all.size();vector<Part>A;while(!all.empty()){auto e=all.extract(all.begin());int k=*max_element(e.key().begin(),e.key().end())+1;A.push_back({move(e.key()),k,move(e.mapped())});}
 sort(A.begin(),A.end(),[](auto&a,auto&b){return a.k!=b.k?a.k>b.k:a.act<b.act;});
 for(auto&q:A){bool dom=false;for(auto&r:P){if(q.k>=r.k)continue;int mp[8];fill(mp,mp+8,-1);bool ok=true;
 auto step=[&](int i){int x=r.lab[i],y=q.lab[i];if(mp[x]<0)mp[x]=y;return mp[x]==y;};
 for(int k=0;k<251&&ok;k++)ok=step((uint64_t(k)*87559674821ULL)%n);for(int i=0;i<n&&ok;i++)ok=step(i);if(ok){dom=true;break;}}
 if(!dom)P.push_back(move(q));}}
 // Equality of true multisets implies equality of unsigned signatures. Collisions can only weaken this upper bound.
 static U mix(U z){z^=z>>30;z*=0xbf58476d1ce4e5b9ULL;z^=z>>27;z*=0x94d049bb133111ebULL;return z^(z>>31);}
 static U tag(U a,U b){return mix(a+0x9e3779b97f4a7c15ULL)^mix(b+0x243f6a8885a308d3ULL);}
 vector<int> refine(vector<int> cl,vector<array<int,2>>&log){int last=-1;
 for(int it=0;it<15;it++){int m=*max_element(cl.begin(),cl.end());vector<U>code(m+1);for(int j=0;j<=m;j++)code[j]=mix(j+90817);vector<U>out(n);
 for(auto&p:P){U H[8]={},v[8]={};for(int i=0;i<n;i++)H[(int)p.lab[i]]+=code[cl[i]];U ps=p.k;for(int j=0;j<p.k;j++)ps+=mix(H[j]+24251);for(int j=0;j<p.k;j++)v[j]=tag(H[j],ps);for(int i=0;i<n;i++)out[i]+=v[(int)p.lab[i]];}
 map<pair<int,U>,int>ids;vector<int>d(n);for(int i=0;i<n;i++){auto [e,b]=ids.try_emplace({cl[i],out[i]},ids.size());d[i]=e->second;}
 cl.swap(d);int k=ids.size();vector<int>sz(k);for(int c:cl)sz[c]++;log.push_back({k,*max_element(sz.begin(),sz.end())});if(k==n||k==last)break;last=k;}return cl;}
};
int main(int ac,char**av){if(ac<3)return 1;World w(av[1],av[2]);w.build();cout<<"N "<<w.n<<" distinct "<<w.distinct<<" maximal "<<w.P.size()<<endl;vector<int>init=w.wt;int k=*max_element(init.begin(),init.end())+1;for(int m=3;m<ac;m++){int a=stoi(av[m]);if(a<0||a>=w.n)throw 3;init[a]=k++;}
 vector<array<int,2>>L;auto cl=w.refine(init,L);cout<<"passes";for(auto r:L)cout<<" "<<r[0]<<":"<<r[1];cout<<endl;
 map<int,int>sz,h;for(int c:cl)sz[c]++;for(auto [_,c]:sz)h[c]++;cout<<"hist";for(auto [s,n]:h)cout<<" "<<s<<":"<<n;cout<<endl;
 ofstream o("flag-classes.tmp");for(auto c:cl)o<<c<<'\n';}
