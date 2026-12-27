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
int main(){int N;cin>>N;long long words=0,cells=0,splits=0,cardn=0,swn=0,realn=0,realsw=0;
for(int i=0;i<N;i++){
 int j,m,pn[3],wc,cc,sc,lc;cin>>j>>m>>pn[0]>>pn[1]>>pn[2]>>wc>>cc>>sc>>lc;Bank b;b.read(33);char yn;string gn;cin>>yn>>gn;int yes;cin>>yes;
 map<U,int> prices,regret;map<pair<U,int>,int> actual,expected;vector<Part> ties;int real=0,slots=0,actions=0,rs=0,ss=0,ps=0,opt=0;
 if(yes){int tp,cd;cin>>opt>>tp>>cd>>real>>slots>>actions>>rs>>ss>>ps;assert(cd==561);for(int z=0;z<tp;z++){auto q=readQ();auto p=getpart();assert(b.group(q)==p&&b.score(p,0)==opt);ties.push_back(p);}
 int sa=0,pa=0;
 for(int z=0;z<cd;z++){int a,c,v;cin>>a>>c>>v;Q q=readQ();U er=(U(1)<<a)|(c<0?0:U(1)<<c);assert(!prices.count(er)&&q.s.size()==9);assert(b.score(b.group(q),er)==v);int best=0;for(auto&p:ties)best=max(best,b.score(p,er));assert(best<=v&&v<=opt+b.weight(er));assert((v==opt+b.weight(er))==(best==opt+b.weight(er)));prices[er]=v;regret[er]=v-best;if(v>best)(c<0?sa:pa)++;}
 assert(sa==ss&&pa==ps);cardn+=cd;swn+=sa+pa;
 int nr;cin>>nr;assert(nr==real);for(int z=0;z<nr;z++){U er;int r;cin>>er>>r;for(int x=0;x<r;x++){int k,c;cin>>k>>c;Q q=readQ();auto p=b.group(q);assert(find(p.begin(),p.end(),b.full^er)!=p.end());assert(q.s.size()==k);assert(!expected.count({er,k}));expected[{er,k}]=c;}}
 }
 int W=0,C=0,S=0;set<U> last;int k0=0;
 for(int k:{1,2,m}){set<Part> uniq;gen(k,[&](Q q){auto p=b.group(q);++W;C+=p.size();uniq.insert(p);U v=0;for(U a:p){assert(!(a&v));v|=a;if(a&(U(1)<<32)){last.insert(a);S+=!(a&1);}if(yes&&prices.count(b.full^a))actual[{b.full^a,k}]++;}assert(v==b.full);
 Q pad=q;if(q.o=='R'||q.o=='L')pad.s+=string(9-k,q.s.back());else if(q.o=='Y')pad.s+=string(9-k,yn);else{pad.s+=gn.substr(k);if(k==1)pad.cut=1;}
 assert(b.group(pad)==p);});assert((int)uniq.size()==pn[k0++]);}
 assert(W==wc&&C==cc&&S==sc&&(int)last.size()==lc);words+=W;cells+=C;splits+=S;
 if(yes){assert(actual==expected);set<U> s;int ac=0,sw=0;for(auto [x,c]:actual){s.insert(x.first);ac+=c;}for(U er:s)sw+=regret[er]>0;assert((int)s.size()==real&&(int)actual.size()==slots&&ac==actions&&sw==rs);realn+=real;realsw+=sw;}
 cout<<"WIDE "<<j<<" "<<W<<" "<<C<<" "<<S<<" "<<last.size()<<" cards "<<prices.size()<<" switch "<<ss+ps<<" real "<<real<<"/"<<rs<<endl;
}
int roles;cin>>roles;for(int c=0;c<roles;c++){
 string k;int n,opt,np,nw,total,nrank;cin>>k>>n>>opt>>np>>nw>>total>>nrank;vector<int> target(nrank),rank(nrank);for(auto&a:target)cin>>a;Bank b;b.read(n);vector<Part> ps;int count=0;
 for(int i=0;i<np;i++){Q q=readQ();Part p=getpart();int mult;cin>>mult;count+=mult;assert(b.group(q)==p&&b.score(p,0)==opt);ps.push_back(p);}assert(count==nw);
 vector<int> atoms;auto admits=[&](U e){int cap=opt+b.weight(e);for(auto&p:ps)if(b.score(p,e)==cap)return true;return false;};
 for(int i=0;i<n;i++)if(admits(U(1)<<i))atoms.push_back(i);assert(atoms.size()<25);set<U> admitted;
 for(U t=0;t<(U(1)<<atoms.size());t++){U e=0;for(int i=0;i<(int)atoms.size();i++)if(t>>i&1)e|=U(1)<<atoms[i];if(admits(e)){admitted.insert(t);rank[__builtin_popcountll(t)]++;}}
 assert(rank==target&&(int)admitted.size()==total);map<int,int> minimal;for(U t=1;t<(U(1)<<atoms.size());t++)if(!admitted.count(t)){bool yes=true;for(U a=t;a;a&=a-1)if(!admitted.count(t^(a&-a)))yes=false;if(yes)minimal[__builtin_popcountll(t)]++;}
 if(k=="8399-7482613631"){assert(atoms.size()==6&&minimal[3]==6&&minimal[4]==1&&minimal[2]==0);U bad=0;for(int i:{0,1,6,9})bad|=U(1)<<i;assert(!admits(bad));for(int i:{0,1,6,9})assert(admits(bad^(U(1)<<i)));}
 cout<<"FACE "<<k<<" ties "<<np<<" words "<<nw<<" atoms "<<atoms.size()<<" total "<<total<<" holes";for(auto [a,z]:minimal)cout<<" "<<a<<":"<<z;cout<<endl;
}
assert(words==1608800&&cells==2705774&&splits==526792&&cardn==1683&&swn==265&&realn==52&&realsw==11);
cout<<"PASS "<<words<<" "<<cells<<" "<<splits<<" "<<cardn<<" "<<swn<<" "<<realn<<" "<<realsw<<endl;
}
