#include <bits/stdc++.h>
using namespace std;using U=uint32_t;
struct Word{char op;string s;int cut;};
using Part=vector<U>;
string reply(Word q,string t){
 if(q.op=='Y'){int n=0;for(char c:q.s)n+=t.find(c)!=string::npos;return to_string(n);}
 if(q.op=='G'){int a=0,b=0;for(int i=0;i<(int)q.s.size();i++)if(i<(int)t.size()&&q.s[i]==t[i]){if(i<q.cut)a++;else b++;}return to_string(a)+","+to_string(b);}
 if(q.op=='L'){int d[11]{};for(char x:q.s){int prev=0;for(int j=1;j<=int(t.size());j++){int old=d[j];d[j]=max({d[j],d[j-1],prev+(x==t[j-1])});prev=old;}}return to_string(d[t.size()]);}
 assert(q.op=='R');string z;for(int k=2;k<=int(q.s.size());k++){int n=0;for(int i=0;i+k<=int(q.s.size());i++)n+=t.find(q.s.substr(i,k))!=string::npos;z+=char('0'+n);}return z;
}
struct Bank{
 vector<string>C;vector<int>w;U full;vector<Part>P[4];unordered_map<U,pair<int,int>> mass;unordered_map<uint64_t,int> memo2,memo3,rep;
 Part group(Word q){map<string,U>m;for(int i=0;i<(int)C.size();i++)m[reply(q,C[i])]|=U(1)<<i;Part p;for(auto&[k,v]:m)p.push_back(v);sort(p.begin(),p.end());return p;}
 pair<int,int> weights(U s){auto it=mass.find(s);if(it!=mass.end())return it->second;int W=0,h=0;for(U t=s;t;t&=t-1){int i=__builtin_ctz(t);W+=w[i];h=max(h,w[i]);}return mass[s]={W,h};}
 int H(U s,int b){auto [W,h]=weights(s);return max(0,(b+1)*h-W);}
 int tariff(U S,Part const&p){int v=0;for(U x:p)v+=H(S&x,1);return v;}
 int F2(U S,int widths){uint64_t key=(uint64_t(widths)<<32)|S;auto it=memo2.find(key);if(it!=memo2.end())return it->second;int v=H(S,2);for(int k=1;k<=3;k++)if(widths>>k&1){for(auto&p:P[k])v=max(v,tariff(S,p));}return memo2[key]=v;}
 int F3(U S,int widths){uint64_t key=(uint64_t(widths)<<32)|S;auto it=memo3.find(key);if(it!=memo3.end())return it->second;int v=H(S,3);for(int k=1;k<=3;k++)if(widths>>k&1){for(auto&p:P[k]){int u=0;for(U a:p)if(a&S)u+=F2(a&S,widths^(1<<k));v=max(v,u);}}return memo3[key]=v;}
 int repeat(U S,int k){uint64_t key=(uint64_t(k)<<32)|S;auto it=rep.find(key);if(it!=rep.end())return it->second;int v=0;for(auto&p:P[k])v=max(v,tariff(S,p));return rep[key]=v;}
 void gen(){for(int k=1;k<=3;k++){set<Part>p;int A=1;for(int i=0;i<k;i++)A*=10;for(int i=0;i<A;i++){string s=to_string(i);s=string(k-s.size(),'0')+s;for(char a:string("YLR"))p.insert(group({a,s,0}));for(int c=(k==1?0:1);c<max(k,1);c++)p.insert(group({'G',s,c}));}P[k]=vector<Part>(p.begin(),p.end());}}
 void init(){full=C.size()==32?~U(0):(U(1)<<C.size())-1;for(auto t:C){int z=1;for(int k=2;k<=9-(int)t.size();k++)z*=k;w.push_back(z);}gen();}
};
using A3=array<int,3>;
struct E{int q;A3 v;};
int sum(A3 a){return a[0]+a[1]+a[2];}
A3 join(A3 a,A3 b){for(int i=0;i<3;i++)a[i]=max(a[i],b[i]);return a;}
int main(){int cases;cin>>cases;for(int k=0;k<cases;k++){
 int id,j,n,base,ns,nw,nr;cin>>id>>j>>n>>base>>ns>>nw>>nr;
 Bank B;for(int i=0;i<n;i++){string t;cin>>t;B.C.push_back(t);}B.init();
 Word e;cin>>e.op>>e.s>>e.cut;array<U,3>A;A3 b;
 for(auto&x:A)cin>>x;for(auto&x:b)cin>>x;
 auto part=B.group(e);auto a2=A;sort(a2.begin(),a2.end());assert(part==Part(a2.begin(),a2.end()));assert(sum(b)==base);
 for(int i=0;i<3;i++)assert(B.F3(A[i],14^(1<<e.s.size()))==b[i]);
 auto evaluate=[&](Word q){auto p=B.group(q);E z{0,{}};for(U s:p)z.q+=B.F2(s,14);for(int i=0;i<3;i++)z.v[i]=max(0,B.tariff(A[i],p)-b[i]);return z;};
 auto rdword=[](){Word q;cin>>q.op>>q.s>>q.cut;return q;};set<pair<int,A3>> pts;
 for(int i=0;i<ns;i++){auto q=rdword();int ex;A3 v;cin>>ex>>v[0]>>v[1]>>v[2];auto z=evaluate(q);assert(z.q==ex&&z.v==v);pts.insert({z.q,z.v});}
 vector<E> words(1,{0,{}});for(int i=0;i<nw;i++){auto z=evaluate(rdword());assert(pts.count({z.q,z.v}));words.push_back(z);}
 long long pairs=0;
 for(int r=0;r<nr;r++){int sense,q,nrows;cin>>sense>>q>>nrows;auto allow=[&](int a){return sense==0||(sense==1?a>=q:a<=q);};set<A3> sv{{0,0,0}},wv=sv;for(auto[z,v]:pts)if(allow(z))sv.insert(v);for(int i=1;i<=nw;i++)if(allow(words[i].q))wv.insert(words[i].v);assert(sv==wv);
 vector<A3> vv(sv.begin(),sv.end());A3 top{};int one=0,two=0;for(auto a:vv){one=max(one,sum(a));top=join(top,a);}for(auto a:vv)for(auto b:vv)two=max(two,sum(join(a,b)));pairs+=vv.size()*vv.size();int opt[]={one,two,sum(top)};
 for(int l=0;l<nrows;l++){int target,ni;cin>>target>>ni;assert(ni<=l+1&&l<3);A3 x{};for(int i=0;i<ni;i++){int ix;cin>>ix;assert(ix>0&&ix<=nw&&allow(words[ix].q));x=join(x,words[ix].v);}assert(base+sum(x)==target&&base+opt[l]==target);}
 }
 cout<<"PASS "<<id<<" "<<j<<" "<<ns<<" physical records "<<nw<<" menu words "<<nr<<" all rays "<<pairs<<" vector pairs"<<endl;
}}
