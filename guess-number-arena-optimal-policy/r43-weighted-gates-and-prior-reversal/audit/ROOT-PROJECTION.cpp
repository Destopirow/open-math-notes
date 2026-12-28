#include <bits/stdc++.h>
using namespace std;
constexpr int MX=134;
using U=uint64_t;
int N,H,weight[MX],pw[10],R[10],v[256],lead[256],trail[256],crossv[9][9],th;
string t[MX]; bool E[10][10][MX];
using Tab=vector<vector<int>>;
map<tuple<int,int,int>,Tab> memo;
Tab &price(int b,int F,int k=0);
Tab &price(int b,int F,int k){
 auto key=make_tuple(b,F,k);if(memo.count(key))return memo.at(key);
 Tab z(N+1,vector<int>(H+1,-1000000));
 if(k>1){
  auto&A=price(b,F,k/2);auto&B=price(b,F,k-k/2);
  for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int a=0;a<=n;a++)for(int x=max(0,h-n+a);x<=min(a,h);x++)z[n][h]=max(z[n][h],A[a][x]+B[n-a][h-x]);
 }else if(k==1)return price(b,F,0);
 else{
  z[0][0]=0;
  for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(0,(b+1)*(1+(h>0))-n-h);
  if(b>=3){int r=1;for(int w=1;w<=9;w++)if(!(F&(1<<w)))r=max(r,R[w]);auto&A=price(b-2,F,r);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
  if(b>=2)for(int w=1;w<=9;w++)if(F&(1<<w)){auto&A=price(b-1,F^(1<<w),R[w]);for(int n=0;n<=N;n++)for(int h=0;h<=min(n,H);h++)z[n][h]=max(z[n][h],A[n][h]);}
 }
 return memo.emplace(key,move(z)).first->second;
}
int lcs(string a,string b){int d[10]{};for(char c:a){int prev=0;for(int j=1;j<=int(b.size());j++){int x=d[j];d[j]=max({d[j],d[j-1],prev+(c==b[j-1])});prev=x;}}return d[b.size()];}
struct Mask{
 array<U,3> v{};
 void set(int i){v[i/64]|=1ull<<(i%64);}
 int count()const{return __builtin_popcountll(v[0])+__builtin_popcountll(v[1])+__builtin_popcountll(v[2]);}
 bool operator<(const Mask&o)const{return v<o.v;}bool operator==(const Mask&o)const{return v==o.v;}
 Mask operator&(const Mask&o)const{return {{v[0]&o.v[0],v[1]&o.v[1],v[2]&o.v[2]}};}
};
Mask heavy,universe;
using Part=vector<Mask>;
struct Row{int w;Part g;};
vector<Row> small[10],big,high;
map<tuple<Mask,int,int,bool,int>,int> cache;
int get(const Tab&a,Mask m){return a[m.count()][(m&heavy).count()];}
Part cells(string k){Part g(1+*max_element(k.begin(),k.end()));for(int i=0;i<N;i++)g[(unsigned char)k[i]].set(i);sort(g.begin(),g.end());return g;}
Part direct(int w,int q,int mode){
 string s=to_string(q);s=string(w-s.size(),'0')+s;map<int,Mask>out;
 for(int i=0;i<N;i++){
  int v=0;
  if(mode==0){for(char c:s)v+=t[i].find(c)!=string::npos;}
  else if(mode==1)v=lcs(s,t[i]);
  else if(mode==2){int mul=1;for(int l=2;l<=w;l++){for(int j=0;j+l<=w;j++)v+=mul*(t[i].find(s.substr(j,l))!=string::npos);mul*=10;}}
  else{int cut=w==1?0:mode-2;for(int j=0;j<w;j++)if(j<(int)t[i].size()&&s[j]==t[i][j])v+=j<cut?10:1;}
  out[v].set(i);
 }
 Part p;for(auto&[k,v]:out)p.push_back(v);sort(p.begin(),p.end());return p;
}
int stop(int b,Mask m){int n=m.count(),h=(m&heavy).count();return n?max(0,(b+1)*(1+(h>0))-n-h):0;}
int sumcost(const Part&p,Mask m,const Tab&V){int a=0;for(auto g:p)a+=get(V,m&g);return a;}
int upper(Mask m,int b,int F,bool tighten,int lowR){
 auto key=make_tuple(m,b,F,tighten,lowR);if(cache.count(key))return cache[key];
 int n=m.count(),h=(m&heavy).count(),best=stop(b,m),cap=get(price(b,F),m);
 if(n<=1||b<=1||best==cap)return best;
 if(b>=3){
  int r=1;for(int w=1;w<=9;w++)if(!(F>>w&1))r=max(r,R[w]);
  int relaxed=get(price(b-2,F,r),m),pay=relaxed;
  if(tighten&&r>11){
   pay=get(price(b-2,F,11),m);auto &V=price(b-2,F);vector<int>bound(r+1);
   for(int i=12;i<=r;i++)bound[i]=get(price(b-2,F,i),m);
   for(auto &x:high){int k=x.g.size();if(k<=r&&bound[k]<=pay)break;if(F>>x.w&1)continue;assert(k<=r);pay=max(pay,sumcost(x.g,m,V));if(pay>=relaxed)break;}
  }
  best=max(best,pay);
 }
 if(F>>7&1)best=max(best,get(price(b-1,F^(1<<7),lowR),m));
 if(best>=cap)return cap;
 struct Candidate{int w,u;Part p;};vector<Candidate>todo;
 for(int w:{1,2,3,4,7})if(F>>w&1){
  int f=F^(1<<w);auto&V=price(b-1,f);vector<int>rank(R[w]+1);
  for(int r=1;r<=R[w];r++)rank[r]=get(price(b-1,f,r),m);
  if(rank.back()<=best)continue;
  for(auto &a:(w==7?big:small[w])){
   int k=a.g.size();if(w==7&&k<=lowR)break;if(rank[k]<=best){if(w==7)break;continue;}
   int u=sumcost(a.g,m,V);if(u<=best)continue;
   Part p;int base=0;for(auto g:a.g){g=g&m;if(g.count()){p.push_back(g);base+=stop(b-1,g);}}
   if(p.size()<2)continue;
   best=max(best,base);if(best==cap)return cap;
   sort(p.begin(),p.end());if(u>best)todo.push_back({w,u,p});
  }
 }
 sort(todo.begin(),todo.end(),[](auto&a,auto&b){return a.u>b.u;});set<pair<int,Part>>seen;
 for(auto&a:todo){if(a.u<=best)break;if(!seen.insert({a.w,a.p}).second)continue;int f=F^(1<<a.w);const auto&V=price(b-1,f);int u=a.u;
  for(auto g:a.p){u+=upper(g,b-1,f,tighten,lowR)-get(V,g);if(u<=best)break;}
  best=max(best,u);
 }
 assert(best<=cap);return cache[key]=best;
}
int one(Mask m,int b,int F,int lowR){
 auto key=make_tuple(m,b,F,false,-lowR);if(cache.count(key))return cache[key];
 int best=stop(b,m),cap=get(price(b,F),m);if(best==cap||m.count()<=1)return cap;
 int r=1;for(int w=1;w<=9;w++)if(!(F>>w&1))r=max(r,R[w]);if(b>=3)best=max(best,get(price(b-2,F,r),m));
 for(int w:{1,2,3,4,7})if(F>>w&1){
  auto&V=price(b-1,F^(1<<w));if(w==7)best=max(best,get(price(b-1,F^(1<<w),lowR),m));
  vector<int>rank(R[w]+1);for(int k=1;k<=R[w];k++)rank[k]=get(price(b-1,F^(1<<w),k),m);
  if(rank.back()<=best)continue;
  for(auto&a:(w==7?big:small[w])){int k=a.g.size();if(w==7&&k<=lowR)break;if(rank[k]<=best){if(w==7)break;continue;}best=max(best,sumcost(a.g,m,V));if(best>=cap)break;}
  if(best>=cap)break;
 }
 return cache[key]=best;
}
int main(int ac,char**av){
 int id=atoi(av[1]),T0=atoi(av[2]);
 while(cin>>t[N]>>weight[N]){universe.set(N);if(weight[N]==2){heavy.set(N);H++;}N++;if(N==MX)break;}
 assert(N==134||N==105);pw[0]=1;for(int i=1;i<=9;i++)pw[i]=pw[i-1]*10;
 int rs[]={0,2,3,4,5,7,11,(N==134?12:14),16,(N==134?18:20)};copy(rs,rs+10,R);
 for(int w=1;w<=4;w++){set<Part>S;for(int q=0;q<pw[w];q++)for(int m=0;m<max(4,w+2);m++)S.insert(direct(w,q,m));for(auto&p:S)small[w].push_back({w,p});cout<<"small "<<w<<" "<<S.size()<<endl;}
 string base="banks"+to_string(id)+"/";
 set<Part> all7;string k(N,'\0');for(auto type:{"red","green"}){ifstream in(base+type+"-named7.bin",ios::binary);assert(in);while(in.read(k.data(),N))all7.insert(cells(k));}
 for(auto&p:all7)big.push_back({7,p});sort(big.begin(),big.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});cout<<"rank>=7 independent "<<big.size()<<endl;
 set<Part> gates;
 for(int w=5;w<=9;w++)for(auto fam:{"b","z","p","gp"}){
  if(w==7&&(string(fam)=="p"||string(fam)=="gp"))continue;
  ifstream in(base+fam+to_string(w)+".bin",ios::binary);assert(in);int32_t a,b;while(in.read((char*)&a,4)){assert(in.read((char*)&b,4)&&in.read(k.data(),N));Part p=cells(k);if(fam==string("p")||fam==string("gp"))gates.insert(p);else high.push_back({w,p});}
 }
 sort(high.begin(),high.end(),[](auto&a,auto&b){return a.g.size()>b.g.size();});
 int paid=id==11?356:305;int ub=0;auto&V=price(4,158);int refined=0;
 vector<pair<int,Part>> order;for(auto&p:gates)order.push_back({sumcost(p,universe,V),p});sort(order.begin(),order.end(),[](auto&a,auto&b){return a.first>b.first;});
 for(auto &[u,p]:order){int a=u;if(a>=paid){Part g=p;sort(g.begin(),g.end(),[](auto a,auto b){return a.count()>b.count();});for(auto m:g){if(a<paid)break;a+=one(m,4,158,8)-get(V,m);refined++;}}
  ub=max(ub,a);assert(a<paid);}
 cout<<"paid independently "<<gates.size()<<" partitions upper "<<ub<<" projections "<<refined<<" cache "<<cache.size()<<endl;
 // Independently reprice full list of first-level named candidates, not only survivors.
 vector<tuple<int,int,int,int>> candidates;for(int w:{1,2,3,4,7}){ifstream in("packet/work/g"+to_string(id)+"-"+to_string(w)+".out");assert(in);string line;
 while(getline(in,line)){istringstream q(line);string tag;q>>tag;if(tag=="candidate"){int z,a,m,u;q>>z>>a>>m>>u;assert(z==w);candidates.push_back({w,a,m,u});}}}
 int upperall=0,hard=0,more=0;
 for(auto [w,q,m,old]:candidates){
  Part p=direct(w,q,m);int F=158^(1<<w);const auto& V=price(5,F);int a=sumcost(p,universe,V);assert(a==old);
  sort(p.begin(),p.end(),[&](auto x,auto y){return get(V,x)>get(V,y);});
  if(a>=T0){for(auto g:p){a+=one(g,5,F,6)-get(V,g);if(a<T0)break;}}
  if(a>=T0){hard++;int a1=0;for(auto g:p)a1+=one(g,5,F,6);for(auto g:p){a1+=upper(g,5,F,false,6)-one(g,5,F,6);if(a1<T0)break;}a=min(a,a1);}
  if(a>=T0){more++;int a1=0;for(auto g:p)a1+=upper(g,5,F,false,6);for(auto g:p){a1+=upper(g,5,F,true,6)-upper(g,5,F,false,6);if(a1<T0)break;}a=min(a,a1);}
  upperall=max(upperall,a);if(a>=T0){cout<<"unclosed "<<w<<" "<<q<<" "<<m<<" "<<a<<endl;return 2;}
 }
 cout<<"fresh independently "<<candidates.size()<<" upper "<<upperall<<" recurse "<<hard<<" named paid "<<more<<" cache "<<cache.size()<<endl;
}
