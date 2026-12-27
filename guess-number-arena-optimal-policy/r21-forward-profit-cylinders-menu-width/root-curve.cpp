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
 void init(){full=(U(1)<<C.size())-1;for(auto t:C){int z=1;for(int k=2;k<=9-(int)t.size();k++)z*=k;w.push_back(z);}gen();}
};
int main(){int cases;cin>>cases;for(int ix=0;ix<cases;ix++){
 int j,n,m,beta,raw,top,nh,nb;cin>>j>>n>>m>>beta>>raw>>top>>nh>>nb;assert(n<32&&m==3);Bank B;for(int i=0;i<n;i++){string t;cin>>t;B.C.push_back(t);}B.init();vector<Part>high;vector<int>Q;int qmax=0;
 for(int i=0;i<nh;i++){Word q;int ex;cin>>q.op>>q.s>>q.cut>>ex;Part p=B.group(q);int got=0;for(U S:p)got+=B.F2(S,14);assert(got==ex&&got>=beta);qmax=max(qmax,got);high.push_back(p);Q.push_back(got);}assert(qmax==top);
 vector<array<int,3>> expected;for(int i=0;i<nb;i++){array<int,3>x;cin>>x[0]>>x[1]>>x[2];expected.push_back(x);}
 map<U,vector<int>> cells;long long count=0;for(int k=1;k<=3;k++)for(auto&p:B.P[k])for(U S:p)cells.try_emplace(S);for(auto&[S,v]:cells){v.resize(nh);for(int i=0;i<nh;i++)v[i]=B.tariff(S,high[i]);count+=nh;}
 vector<int>bestA(top+1,top),bestC(top+1,top),bestAe(top+1,top),bestCe(top+1,top);int short0=0,shortE=0;for(int k=1;k<=3;k++)for(auto&p:B.P[k]){
 vector<int>b,be;for(U S:p){int z=B.F3(S,14^(1<<k));b.push_back(z);be.push_back(max(z,B.repeat(S,k)));}int base=accumulate(b.begin(),b.end(),0),baseE=accumulate(be.begin(),be.end(),0);short0=max(short0,base);shortE=max(shortE,baseE);
 vector<int>common(top+1,base),commonE(top+1,baseE);vector<vector<int>>single(p.size(),vector<int>(top+1));for(int i=0;i<nh;i++){int z=0,ze=0;for(int y=0;y<int(p.size());y++){int t=cells.at(p[y])[i];z+=max(b[y],t);ze+=max(be[y],t);single[y][Q[i]]=max(single[y][Q[i]],t);}common[Q[i]]=max(common[Q[i]],z);commonE[Q[i]]=max(commonE[Q[i]],ze);}
 for(int q=top-1;q>=beta;q--){common[q]=max(common[q],common[q+1]);commonE[q]=max(commonE[q],commonE[q+1]);for(auto&v:single)v[q]=max(v[q],v[q+1]);}
 for(int q=beta;q<=top;q++){int a=0,ae=0;for(int y=0;y<int(p.size());y++){a+=max(b[y],single[y][q]);ae+=max(be[y],single[y][q]);}bestA[q]=max(bestA[q],a);bestC[q]=max(bestC[q],common[q]);bestAe[q]=max(bestAe[q],ae);bestCe[q]=max(bestCe[q],commonE[q]);}}
 assert(bestA[beta]==raw&&bestC[beta]==raw);for(int q=0;q<beta;q++)bestA[q]=bestC[q]=bestAe[q]=bestCe[q]=raw;
 vector<array<int,3>>br;for(int q=0;q<=top;q++){assert(bestA[q]==bestAe[q]&&bestC[q]==bestCe[q]);if(q==0||bestA[q]!=bestA[q-1]||bestC[q]!=bestC[q-1])br.push_back({q,bestC[q],bestA[q]});}assert(br==expected);cout<<"PASS "<<j<<" partitions "<<B.P[1].size()<<" "<<B.P[2].size()<<" "<<B.P[3].size()<<" high "<<nh<<" prices "<<count<<" fallbacks "<<short0<<" "<<shortE<<" breaks";for(auto a:br)cout<<" "<<a[0]<<":"<<a[1]<<"/"<<a[2];cout<<endl;
}}
