#include <bits/stdc++.h>
using namespace std; using U=uint64_t; using Part=vector<U>;
struct Q{char o;string s;int cut;};
Q readQ(){Q q;cin>>q.o>>q.s>>q.cut;return q;}
int reply(Q const&q,string const&t){
 int k=q.s.size();
 if(q.o=='Y'){int a=0;for(char c:q.s)a+=t.find(c)!=string::npos;return a;}
 if(q.o=='G'){int l=0,r=0;for(int i=0;i<k&&i<(int)t.size();++i)if(q.s[i]==t[i]) (i<q.cut?l:r)++;return 10*l+r;}
 if(q.o=='L'){int a[10]{};for(char x:q.s){int prev=0;for(int j=1;j<=int(t.size());j++){int old=a[j];a[j]=max({a[j],a[j-1],prev+(x==t[j-1])});prev=old;}}return a[t.size()];}
 assert(q.o=='R');int z=0;for(int a=2;a<=k;a++){int n=0;for(int i=0;i+a<=k;i++)n+=t.find(q.s.substr(i,a))!=string::npos;z=10*z+n;}return z;
}
struct Bank{vector<string>C;vector<int>w;U full;
 void read(int n){C.resize(n);for(auto&t:C)cin>>t;full=(U(1)<<n)-1;for(auto&t:C){int v=1;for(int i=2;i<=9-(int)t.size();i++)v*=i;w.push_back(v);}}
 Part group(Q const&q){map<int,U> b;for(int i=0;i<(int)C.size();i++)b[reply(q,C[i])]|=U(1)<<i;Part p;for(auto [k,x]:b)p.push_back(x);sort(p.begin(),p.end());return p;}
 int weight(U p){int z=0;while(p){int a=__builtin_ctzll(p);z+=w[a];p&=p-1;}return z;}
 int score(Part const&p,U del){int val=0;for(U b:p){b&=~del;int W=0,h=0;while(b){int j=__builtin_ctzll(b);W+=w[j];h=max(h,w[j]);b&=b-1;}val+=max(0,2*h-W);}return val;}
};
template<class F>void gen(int k,F f){int N=1;for(int i=0;i<k;i++)N*=10;for(int a=0;a<N;a++){string s=to_string(a);s=string(k-s.size(),'0')+s;for(char o:string("YLR"))f(Q{o,s,0});if(k==1)f(Q{'G',s,0});else for(int c=1;c<k;c++)f(Q{'G',s,c});}}
Part getpart(){int n;cin>>n;Part p(n);for(auto&v:p)cin>>v;sort(p.begin(),p.end());return p;}


int main(){
 int n,M,cut;char md;string q;cin>>n>>M>>md>>q>>cut;
 Bank b;b.read(n);long long named=0,raw=0;
 Part target;if(n==31)target=b.group(Q{'G',"0807",1});
 for(int k=1;k<=9;k++)if(!(M&(1<<k))){
  set<Part> S;long long cnt=0,match=0;vector<string> spell;
  gen(k,[&](Q x){auto p=b.group(x);S.insert(p);cnt++;if(n==31&&k==4&&p==target){match++;spell.push_back(string(1,x.o)+x.s+"/"+to_string(x.cut));}});
  cout<<"width "<<k<<" named "<<S.size()<<" raw "<<cnt<<endl;named+=S.size();raw+=cnt;
  if(n==31&&k==4){sort(spell.begin(),spell.end());assert(match==10);for(auto&s:spell)cout<<s<<" ";cout<<endl;}
 }
 cout<<"TOTAL "<<n<<" "<<named<<" "<<raw<<endl;
 if(n==18)assert(named==26350);if(n==27)assert(named==21315&&raw==765440);if(n==31)assert(named==290370&&raw==8065440);
}
