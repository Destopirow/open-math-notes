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
 for(int i=0;i<N;i++){int j,m,F,H,B,Q,S,C,CF,np[3],slots,nb;cin>>j>>m>>F>>H>>B>>Q>>S>>C>>CF>>np[0]>>np[1]>>np[2]>>slots>>nb;Solver host;host.read(36);vector<pair<U,int>>facts(nb);for(auto&[s,v]:facts)cin>>s>>v;if(take>=0&&i%lanes!=take)continue;
 host.make(m);for(int k=0;k<3;k++)assert(int(host.P[k].size())==np[k]);
 if(nb==0){cout<<"WIDTH "<<j<<" "<<np[0]<<" "<<np[1]<<" "<<np[2]<<endl;continue;}
 unordered_map<U,int> paid;map<U,vector<int>> hist;long long rows=0;int bestA=0,bestH=0,bestB=0,bestC=0,bestFix=0;
 auto upper=[&](U s){auto it=paid.find(s);if(it!=paid.end())return it->second;int v=host.weight(s);for(auto [t,p]:facts)v=min(v,p+host.weight(s^t));return paid[s]=max(v,host.H(s,3));};
 auto label=[&](U s)->vector<int> const&{auto it=hist.find(s);if(it!=hist.end())return it->second;vector<int> z;for(U t=s;t;t&=t-1)z.push_back(host.w[__builtin_ctzll(t)]);sort(z.begin(),z.end());return hist[s]=z;};
 auto cheap=[&](U s,int k,int z){int v=host.H(s,3);for(auto&p:host.P[k]){int x=0;for(U a:p)if(a&s)x+=host.V2(a&s,1<<z);v=max(v,x);}return v;};
 unordered_map<U,int> cache[3][3];
 for(int k=0;k<3;k++){int a=(k+1)%3,b=(k+2)%3;
  for(auto&p:host.P[k]){int av=0,hv=0,pv=0,cv=0,xv=0,yv=0;map<vector<int>,pair<int,int>> h;
   for(U s:p){auto price=[&](int f,int t){auto &cc=cache[f][t];auto it=cc.find(s);if(it!=cc.end())return it->second;return cc[s]=cheap(s,f,t);};int x=price(a,b),y=price(b,a),c=max(x,y),u=upper(s);av+=max(c,u);pv+=u;cv+=c;xv+=x;yv+=y;auto&g=h[label(s)];g.first+=c;g.second+=u;}
   for(auto&[v,g]:h)hv+=max(g.first,g.second);
   bestA=max(bestA,av);bestH=max(bestH,hv);bestB=max(bestB,pv);bestC=max(bestC,cv);bestFix=max({bestFix,xv,yv});rows++;
  }
 }
 assert((int)paid.size()==slots&&bestC==C&&bestFix==CF);assert(max({S,Q,bestA})==F&&max({S,Q,bestH})==H&&max({S,Q,bestB,bestC})==B);
 cout<<"FRONT "<<j<<" rows "<<rows<<" cells "<<paid.size()<<" donors "<<nb<<" endpoints "<<F<<" "<<H<<" "<<B<<endl;
 }
 cout<<"PASS "<<take<<"/"<<lanes<<endl;
}
