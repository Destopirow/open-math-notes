// All optimal loss sets in one positive-cost-free cell, forcing success on each A name.
#include <bits/stdc++.h>
using namespace std;using M=uint64_t; using X=__uint128_t;
int pc(M m){return __builtin_popcountll(m);}
vector<string>N;vector<int>I; bool adj[45][100];int code[256];
M C,Double=(1ull<<22)|(1ull<<31),High=4095;int n,need,ell;
int z[45];map<M,pair<int,string>>recipe;
long long trials[3]{},candidate[3]{}; string word(9,'0');int kind;
int mass(M v){return pc(v)+pc(v&Double);}
void consume(int ty,auto getword){
 ++trials[ty]; unsigned long long seen[2]{};int distinct=0;
 for(int i=0;i<n;i++){int k=z[i],p=k>>6;k&=63;auto bit=1ull<<k;if(!(seen[p]&bit)){seen[p]|=bit;distinct++;}
 if(distinct+n-i-1<need)return;}
 candidate[ty]++;
 M g[100]{};for(int i=0;i<n;i++)g[z[i]]|=1ull<<I[i]; M opts[45]; int k=0,loss=0;
 for(auto cell:g) if(cell){M a=cell&High,b=cell&Double;if(pc(a)>1)return;M w=a?a:(b?b:cell);
 loss+=mass(cell & ~High)-(a?0:(b?2:1)); opts[k++]=w;}
 if(loss>ell)return;
 if(loss<ell){cerr<<"bad asserted local optimum "<<C<<" "<<loss<<" "<<ell<<" "<<kind<<" "<<getword()<<endl;exit(2);}
 auto go=[&](auto&&self,int i,M w)->void{if(i==k){M L=C^w;if(!recipe.count(L))recipe.emplace(L,make_pair(kind,getword()));return;}for(M u=opts[i];u;u&=u-1)self(self,i+1,w|(u&-u));};
 go(go,0,0);
}
int reply(int k,const string&q,int i){
 const auto&t=N[i];int n=q.size();
 if(k<=136){int a=0,b=0;for(int j=0;j<min(n,(int)t.size());j++)if(t[j]==q[j])(j<k-128?a:b)++;return a*10+b;}
 if(k==139){int e=0;for(int j=0;j+1<n;j++)e|=int(adj[i][10*(q[j]-48)+q[j+1]-48])<<j;return code[e];}
 if(k==137){int s=0;for(char c:q)s+=t.find(c)!=string::npos;return s;}
 int d[10]{};for(char c:q){int prev=0;for(int j=1;j<=t.size();j++){int old=d[j];d[j]=max({d[j],d[j-1],prev+int(c==t[j-1])});prev=old;}}return d[t.size()];
}
int main(int ac,char**av){assert(ac==5); C=stoull(av[1]);ell=stoi(av[2]);ifstream f(av[3]);string t;while(f>>t)N.push_back(t);assert(N.size()==45);
 for(int i=0;i<45;i++)if(C>>i&1){I.push_back(i);for(int j=1;j<N[i].size();j++)adj[i][10*(N[i][j-1]-48)+N[i][j]-48]=true;}
 n=I.size();need=n-ell;assert(need>=12);
 map<vector<int>,int>codes;for(int u=0;u<256;u++){vector<int>run;for(int j=0;j<8;){if(!(u>>j&1)){j++;continue;}int k=j;while(u>>k&1)k++;run.push_back(k-j);j=k;}sort(run.begin(),run.end());code[u]=codes.try_emplace(run,codes.size()).first->second;}assert(codes.size()==30);
 if(need>=13){ifstream bank(av[4]);int k,r,rows=0;string q;while(bank>>k>>q>>r){rows++;for(int i=0;i<n;i++)z[i]=reply(k,q,I[i]);kind=k;consume(2,[&]{return q;});}assert(rows==146700);}
 else{
 array<vector<char>,9>opt;
 for(int j=0;j<9;j++){map<M,char>p;for(char d='0';d<='9';d++){M u=0;for(int i:I)if(j<N[i].size()&&N[i][j]==d)u|=1ull<<i;p.try_emplace(u,d);}for(auto[u,d]:p)opt[j].push_back(d);}
 for(int cut=1;cut<9;cut++){kind=128+cut;auto go=[&](auto&&self,int j)->void{if(j==9){for(int i=0;i<n;i++)z[i]=reply(kind,word,I[i]);consume(0,[&](){return word;});}else for(auto d:opt[j]){word[j]=d;self(self,j+1);}};go(go,0);}
 kind=139;
 for(int c=0;c<10;c++){array<vector<pair<X,string>>,2>half;
  for(int b=0;b<2;b++){map<X,string>rep;for(int u=0;u<10000;u++){string a=to_string(10000+u).substr(1);a=b?char(c+48)+a:a+char(c+48);X v=0;for(int i=0;i<n;i++)for(int j=0;j<4;j++)if(adj[I[i]][10*(a[j]-48)+a[j+1]-48])v|=X(1)<<(4*i+j);rep.try_emplace(v,a);}half[b]={rep.begin(),rep.end()};}
  for(auto const&[u,qs]:half[0])for(auto const&[v,qt]:half[1]){X a=u,b=v;for(int i=0;i<n;i++){z[i]=code[(a&15)|((b&15)<<4)];a>>=4;b>>=4;}consume(1,[&](){return qs+qt.substr(1);});}
 }}
 for(auto const&[m,kv]:recipe)cout<<C<<" "<<m<<" "<<kv.first<<":"<<kv.second<<"\n";
 cerr<<C<<" n="<<n<<" min-rank="<<need<<" loss="<<ell<<" distinct="<<recipe.size()<<" trials G/R/catalog="<<trials[0]<<"/"<<trials[1]<<"/"<<trials[2]<<" rank-qualified="<<candidate[0]<<"/"<<candidate[1]<<"/"<<candidate[2]<<endl;
}
