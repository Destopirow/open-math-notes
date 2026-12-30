#include <bits/stdc++.h>
using namespace std;
using U=uint64_t;
int main(){ifstream s("cert/site.txt");string l,t;vector<string> H;while(getline(s,l)){istringstream z(l);int id;z>>id;if(id!=1)continue;while(z>>t)H.push_back(t);}sort(H.begin(),H.end());
auto red=[](string q,string t){vector<int> r;for(int n=2;n<=q.size();n++){int a=0;for(int i=0;i+n<=q.size();i++)a+=t.find(q.substr(i,n))!=string::npos;r.push_back(a);}return r;};
vector<string> hard;for(auto t:H)if(red("25046",t)==red("25046",H[0]))hard.push_back(t);assert(hard.size()==45);
int sig[256]; for(int bits=0;bits<256;bits++){int s=0;for(int n=1;n<=8;n++){int k=0;for(int i=0;i+n<=8;i++)k+=((bits>>i)&((1<<n)-1))==((1<<n)-1);s=s*10+k;}sig[bits]=s;}
map<int,int> index;for(auto v:sig)index.try_emplace(v,index.size());for(auto &v:sig)v=index[v];
ifstream f("cert/refine-input.txt");U mask;while(f>>mask){vector<string> g;for(int j=0;j<hard.size();j++)if(mask>>j&1)g.push_back(hard[j]);int n=g.size();assert(n==11||n==12);
array<vector<int>,10> pos; for(int j=0;j<n;j++)for(int i=0;i<g[j].size();i++){} // build literal masks
int greenbest=0,ybest=0,lbest=0,rb=0;long long gc=0,yc=0,rc=0;vector<U> pm[9];for(int i=0;i<9;i++){set<U> ss;for(char d='0';d<='9';d++){U u=0;for(int j=0;j<n;j++)if(i<g[j].size()&&g[j][i]==d)u|=U(1)<<j;ss.insert(u);}assert(ss.count(0));pm[i].assign(ss.begin(),ss.end());}
U used[9];auto gg=[&](auto&& self,int i)->void{if(i<9){for(auto m:pm[i]){used[i]=m;self(self,i+1);}return;}for(int cut=1;cut<9;cut++){gc++;bool ans[100]={};int r=0;for(int j=0;j<n;j++){int a=0,b=0;for(int k=0;k<9;k++)if(used[k]>>j&1)(k<cut?a:b)++;if(!ans[a*10+b])ans[a*10+b]=1,r++;}greenbest=max(greenbest,r);}};gg(gg,0);
int ys[10]={};auto yy=[&](auto&& self,int d,int rem)->void{if(d==9){ys[d]=rem;yc++;bool ans[10]={};int r=0;for(auto t:g){int a=0;for(int i=0;i<10;i++)if(t.find(char(i+'0'))!=string::npos)a+=ys[i];if(!ans[a])ans[a]=1,r++;}ybest=max(ybest,r);return;}for(int v=0;v<=rem;v++){ys[d]=v;self(self,d+1,rem-v);}};yy(yy,0,9);
for(auto q:g)if(q.size()==9){set<int> s;for(auto t:g){int l[10]={};for(char c:q){int p=0;for(int i=1;i<=t.size();i++){int o=l[i];l[i]=max({l[i],l[i-1],p+(c==t[i-1])});p=o;}}s.insert(l[t.size()]);}lbest=max(lbest,(int)s.size());}
U edge[100]={};for(int x=0;x<10;x++)for(int y=0;y<10;y++)for(int i=0;i<n;i++){string q={char('0'+x),char('0'+y)};if(g[i].find(q)!=string::npos)edge[x*10+y]|=U(1)<<i;}
for(int d=0;d<10;d++){vector<U> half[2];for(int side=0;side<2;side++){set<U> seen;for(int u=0;u<10000;u++){int ds[5];int p=u;if(side==0){ds[4]=d;for(int j=3;j>=0;j--){ds[j]=p%10;p/=10;}}else{ds[0]=d;for(int j=4;j>=1;j--){ds[j]=p%10;p/=10;}}U m=0;for(int j=0;j<4;j++){U x=edge[ds[j]*10+ds[j+1]];for(int i=0;i<n;i++)if(x>>i&1)m|=U(1)<<(4*i+j);}seen.insert(m);}half[side].assign(seen.begin(),seen.end());}for(U x:half[0])for(U y:half[1]){rc++;U labels=0;for(int j=0;j<n;j++)labels|=U(1)<<sig[((x>>(4*j))&15)|(((y>>(4*j))&15)<<4)];rb=max(rb,__builtin_popcountll(labels));}}
int best=max({greenbest,ybest,lbest,rb});assert(best>=9);cout<<mask<<" "<<n<<" "<<best<<" G "<<greenbest<<" Y "<<ybest<<" L "<<lbest<<" R "<<rb<<" "<<gc<<" "<<yc<<" "<<rc<<"\n";}}
