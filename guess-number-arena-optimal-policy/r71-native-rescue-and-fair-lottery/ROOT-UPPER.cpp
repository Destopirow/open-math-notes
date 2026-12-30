#include <bits/stdc++.h>
using namespace std;
using M=unsigned;
using V=vector<M>;
using P=pair<int,int>;
int pc(M m){return __builtin_popcount(m);}
struct Board {
 vector<string> t; vector<int> old, weight; vector<V> bank[6]; M all;
 Board(string file){ifstream f(file);int b,s;f>>b>>s;string x;int a;while(f>>x>>a){t.push_back(x);old.push_back(a);weight.push_back(x.size()==7?2:1);}all=(1u<<t.size())-1;}
 int mass(M m){int r=0;for(int j=0;j<t.size();++j)if(m>>j&1)r+=weight[j];return r;}
 int ans(int k,string const&q,string const&x){
  if(k<10){int a=0,b=0;for(int i=0;i<min(q.size(),x.size());i++) if(q[i]==x[i]) (i<k?a:b)++;return 10*a+b;}
  if(k==10){int n=0;for(char a:q)n+=x.find(a)!=string::npos;return n;}
  if(k==11){int dp[10][10]={};for(int i=0;i<q.size();i++)for(int j=0;j<x.size();j++)dp[i+1][j+1]=max({dp[i][j+1],dp[i+1][j],dp[i][j]+(q[i]==x[j])});return dp[q.size()][x.size()];}
  int n=0;for(int l=2;l<=q.size();l++){int m=0;for(int i=0;i+l<=q.size();i++)m+=x.find(q.substr(i,l))!=string::npos;n=10*n+m;}return n;
 }
 void build(int f){
 for(int w=1;w<=5;w++)if(f>>(w-1)&1){
  set<V> done;string q(w,'0');int N=1;for(int i=0;i<w;i++)N*=10;
  for(int code=0;code<N;code++){
   int v=code;for(int j=w-1;j>=0;j--)q[j]='0'+v%10,v/=10;
   for(int k=0;k<13;k++)if((k>=10)||(w==1?k==0:k>0&&k<w)){
    map<int,M> g;for(int i=0;i<t.size();i++)g[ans(k,q,t[i])]|=1u<<i;
    V p;for(auto [r,m]:g)p.push_back(m);sort(p.begin(),p.end());if(p.size()>1)done.insert(p);
   }
  }
  bank[w].assign(done.begin(),done.end());cerr<<"WIDTH "<<w<<" "<<bank[w].size()<<"\n";
 }}
 // Exact no-loss objectives for the late board. An optional must name
 // must receive positive payoff; non-positive budget cannot cover it.
 map<tuple<M,int,int,int,bool>,int> memo;
 int late(M z,int b,int f,int must,bool signedfirst){
  bool required=must>=0&&(z>>must&1);int bad=-100000;
  if(pc(z)==1)return b>0?(signedfirst?64*b*mass(z)+1:64+b*mass(z)):(required?bad:0);
  if(b<2)return required?bad:0;
  auto key=make_tuple(z,b,f,must,signedfirst);
  if(memo.count(key))return memo[key];
  int best=required?bad:0;
  for(int w=1;w<=5;w++)if(f>>(w-1)&1)for(auto &p:bank[w]){
   int v=0,parts=0;for(M r:p)if(M u=r&z){parts++;int a=late(u,b-1,f&~(1<<(w-1)),must,signedfirst);if(a<0){v=bad;break;}v+=a;}
   if(parts>1)best=max(best,v);
  }
  return memo[key]=best;
 }
 map<tuple<M,int,int>,int> signedmemo;
 int signedopt(M z,int b,int f){
  int maxw=0;for(int j=0;j<t.size();j++)if(z>>j&1)maxw=max(maxw,weight[j]);
  int best=max(0,(b+1)*maxw-mass(z));
  if(b<2||pc(z)==1)return best;
  auto key=make_tuple(z,b,f);if(signedmemo.count(key))return signedmemo[key];
  for(int w=1;w<=5;w++)if(f>>(w-1)&1)for(auto &p:bank[w]){
   int v=0,parts=0;for(M r:p)if(M u=r&z){parts++;v+=signedopt(u,b-1,f&~(1<<(w-1)));}
   if(parts>1)best=max(best,v);
  }
  return signedmemo[key]=best;
 }
 // Complete ideal-paid Pareto upper: a true paid read cannot dominate
 // magical full identification at equal cost. Retain exact cheap reads.
 map<tuple<M,int,int>,vector<P>> fm;
 vector<P> red(vector<P> a){sort(a.begin(),a.end(),[](P x,P y){return x.first!=y.first?x.first<y.first:x.second>y.second;});vector<P> v;int best=-1;for(auto p:a)if(p.second>best)best=p.second,v.push_back(p);return v;}
 P direct(M z,int b){int l=0;for(int j=0;j<t.size();j++)if(z>>j&1)l+=weight[j]*max(0,old[j]-b);return {l,b*mass(z)};}
 vector<P> front(M z,int b,int f){
  auto key=make_tuple(z,b,f);if(fm.count(key))return fm[key];
  vector<P> out;if(b<=0)return out;if(pc(z)==1)return {direct(z,b)};if(b<=1)return out;
  if(b>=3)out.push_back(direct(z,b-2));
  for(int w=1;w<=5;w++)if(f>>(w-1)&1)for(auto &p:bank[w]){
   V cells;for(M r:p)if(M u=r&z)cells.push_back(u);
   if(cells.size()<2)continue;
   vector<P> a={{0,0}};for(M u:cells){auto c=front(u,b-1,f&~(1<<(w-1)));vector<P> n;for(auto x:a)for(auto y:c)n.emplace_back(x.first+y.first,x.second+y.second);a=red(move(n));if(a.empty())break;}
   out.insert(out.end(),a.begin(),a.end());out=red(move(out));
  }
  return fm[key]=out;
 }
};
int main(){
 Board l("work/node4");l.build(23);int s=l.late(l.all,3,23,-1,false);cout<<"late cheap coverage "<<s/64<<" score "<<s%64<<endl;assert(s==16*64+19);
 int un=l.signedopt(l.all,3,23);cout<<"late unrestricted cheap signed "<<un<<endl;assert(un==19);
 s=l.late(l.all,3,23,-1,true);cout<<"late cheap signed "<<s/64<<endl;assert(s/64==19);
 int j=find(l.t.begin(),l.t.end(),"046258317")-l.t.begin();assert(j<l.t.size());s=l.late(l.all,3,23,j,true);cout<<"late bottleneck positive cheap signed "<<s/64<<endl;assert(s/64==18);
 int best=0;for(int w=1;w<=5;w++)if(23>>(w-1)&1)for(auto &p:l.bank[w])if(find(p.begin(),p.end(),1u<<j)!=p.end()){int s=0;for(auto z:p)s+=l.late(z,2,23&~(1<<(w-1)),-1,true);best=max(best,s/64);}
 cout<<"late bottleneck payoff2 cheap signed "<<best<<endl;assert(best==16);
 vector<P> exp={{5,20},{4,21},{3,22},{1,23}};
 for(int i=0;i<2;i++){Board a("work/node"+to_string(i));a.build(15);int j=0;for(int f:{3,7,11,15}){auto v=a.front(a.all,4,f);assert(v.size()==1&&v[0]==exp[j++]);cout<<"twin "<<i<<" stock "<<f<<" ideal upper "<<v[0].first<<" "<<v[0].second<<endl;}}
 cout<<"PASS independent complete cheap partitions and ideal paid frontier"<<endl;
}
