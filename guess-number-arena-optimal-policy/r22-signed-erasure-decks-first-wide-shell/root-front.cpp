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

struct Solver:Bank{
 vector<Part> P[3];unordered_map<U,pair<int,int>> mass;unordered_map<U,int> mem2[8],mem3[8];
 pair<int,int> wh(U x){auto it=mass.find(x);if(it!=mass.end())return it->second;int W=0,h=0;for(U s=x;s;s&=s-1){int i=__builtin_ctzll(s);W+=w[i];h=max(h,w[i]);}return mass[x]={W,h};}
 int H(U s,int b){auto [W,h]=wh(s);return max(0,(b+1)*h-W);}
 int term(U s,Part const&p){int z=0;for(U a:p)z+=H(a&s,1);return z;}
 int V2(U s,int mask){if(!s)return 0;auto &M=mem2[mask];auto it=M.find(s);if(it!=M.end())return it->second;int v=H(s,2),roof=max(v,wh(s).first);if(v<roof)for(int k=0;k<3;k++)if(mask>>k&1){for(auto&p:P[k]){v=max(v,term(s,p));if(v==roof)break;}if(v==roof)break;}return M[s]=v;}
 int V3(U s,int mask){if(!s)return 0;auto&M=mem3[mask];auto it=M.find(s);if(it!=M.end())return it->second;int v=H(s,3);for(int k=0;k<3;k++)if(mask>>k&1)for(auto&p:P[k]){int z=0;for(U a:p)if(a&s)z+=V2(a&s,mask^(1<<k));v=max(v,z);}return M[s]=v;}
 void make(int m){int i=0;for(int k:{1,2,m}){set<Part>S;gen(k,[&](Q q){S.insert(group(q));});P[i++]={S.begin(),S.end()};}}
};
int main(int argc,char**argv){int N;cin>>N;int take=argc>1?atoi(argv[1]):-1;int lanes=argc>2?atoi(argv[2]):1;
for(int i=0;i<N;i++){
 int j,m,L,U0,LO,UP,paidL,paidU,oldL,oldU,oldF,oldP,oldStop,erows,ebins,eslots;cin>>j>>m>>L>>U0>>LO>>UP>>paidL>>paidU>>oldL>>oldU>>oldF>>oldP>>oldStop>>erows>>ebins>>eslots;Solver B;B.read(33);char yn;string gn;cin>>yn>>gn;int nb;cin>>nb;vector<Q>bank;for(int z=0;z<nb;z++)bank.push_back(readQ());
 struct Fact{U s;int u,strict;Q q;};int nf;cin>>nf;vector<Fact> facts;for(int z=0;z<nf;z++){Fact f;cin>>f.s>>f.u>>f.strict;f.q=readQ();facts.push_back(f);}
 int np;cin>>np;vector<pair<int,Q>>pq;for(int z=0;z<np;z++){int v;cin>>v;pq.emplace_back(v,readQ());}
 if(take>=0&&i%lanes!=take)continue;
 for(auto t:B.C)for(char op:string("YLRG")){Q q{op,t,op=='G'?max(1,int(t.size())/2):0};int k=t.size();if(op=='Y')q.s+=string(9-k,yn);else if(op=='G'){q.s+=gn.substr(k);if(k==1)q.cut=1;}else q.s+=string(9-k,t.back());bank.push_back(q);}
 vector<Part> seed;for(Q q:bank)seed.push_back(B.group(q));B.make(m);map<U,pair<int,int>>R;long long rows=0,bins=0,updates=0;
 for(int k=0;k<3;k++)for(auto&p:B.P[k]){rows++;bins+=p.size();for(U s:p)if(!R.count(s)){int low=0;int m=B.wh(s).first;for(auto&q:seed){low=max(low,B.term(s,q));if(low==m)break;}R[s]={low,m};}}
 assert(rows==erows&&bins==ebins&&(int)R.size()==eslots);
 for(auto f:facts){Part p;if(f.q.o!='-'){p=B.group(f.q);int v=B.term(f.s,p);assert(v<=f.u&&(!f.strict||v==f.u));}
 for(auto&[s,iv]:R){int v=min(iv.second,f.u+B.wh(s^f.s).first);if(v<iv.second)updates++;iv.second=v;if(!p.empty())iv.first=max(iv.first,B.term(s,p));assert(iv.first<=iv.second);}}
 int lo=0,hi=0;for(int k=0;k<3;k++)for(auto&p:B.P[k]){int a=0,c=0;for(U s:p){int b=B.V3(s,7^(1<<k));auto [l,u]=R[s];a+=max(b,l);c+=max(b,u);}lo=max(lo,a);hi=max(hi,c);}
 int pl=0;for(auto [v,q]:pq){int a=0;for(U s:B.group(q))a+=B.V2(s,7);assert(a==v);pl=max(pl,a);}
 assert(lo==L&&hi==U0&&pl==paidL);assert(max({oldL,pl,lo})==LO&&min(oldU,max({oldStop,B.H(B.full,4),paidU,min(oldF,hi)}))==UP);
 cout<<"FRONT "<<j<<" "<<rows<<" "<<bins<<" "<<R.size()<<" "<<nf<<" "<<lo<<" "<<hi<<" "<<pl<<" ["<<LO<<","<<UP<<"] updates "<<updates<<endl;
}
cout<<"PASS "<<take<<"/"<<lanes<<endl;
}
