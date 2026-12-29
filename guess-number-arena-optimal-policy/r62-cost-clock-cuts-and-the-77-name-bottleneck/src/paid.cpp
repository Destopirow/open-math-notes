#define main old_main
#include "base.cpp"
#undef main
using Z=uint32_t;using H=vector<Z>;int pc(Z x){return __builtin_popcount(x);}
struct Paid{
 vector<Tgt>T;int n,b,M,top,kbest=-1,threshold;Z F,heavy=0;string qbest="-";long long joins=0;map<pair<int,int>,map<H,string>>hm;
 int h(Z z){return z?max(0,2*(1+!!(z&heavy))-pc(z)-pc(z&heavy)):0;}
 map<H,string>& halves(int st,int end){auto key=make_pair(st,end);if(hm.count(key))return hm.at(key);map<H,string>s;s[{F}]="";
 for(int j=st;j<end;j++){map<Z,char>opts;for(int d=0;d<10;d++){Z z=0;for(int i=0;i<n;i++)if(T[i].p[d]==j)z|=Z(1)<<i;opts.try_emplace(z,48+d);}map<H,string>ns;for(auto&[a,q]:s)for(auto[z,d]:opts){H g(a.size()+1);for(int k=0;k<a.size();k++){g[k]|=a[k]&~z;g[k+1]|=a[k]&z;}if(!g.front())g.erase(g.begin());if(!g.back())g.pop_back();ns.try_emplace(move(g),q+d);}s=move(ns);}
 map<H,string>v;for(auto&[a,q]:s){auto g=a;g.erase(remove(g.begin(),g.end(),0),g.end());sort(g.begin(),g.end());v.try_emplace(move(g),q);}return hm.emplace(key,move(v)).first->second;}
 int ar_ub(int a){return min(n+pc(heavy),a+pc(heavy)-(n>a));}
 void green(int w){for(int c=w==1?0:1;c<w;c++){if(ar_ub((c+1)*(w-c+1))<=top)continue;auto&L=halves(0,c),&R=halves(c,w);
 for(auto&[l,x]:L)for(auto&[r,y]:R){joins++;if(ar_ub(l.size()*r.size())<=top)continue;int v=0;for(auto a:l)for(auto b:r)v+=h(a&b);if(v>top){top=v;kbest=128+c;qbest=x+y;}}}}
 const int sc[10]={0,0,1,5,12,20,26,28,9,16};struct Red{unsigned char s[32]{},g[32]{};string q;};
 vector<Red>redpart(int len,bool left,char a,char b){vector<Red>out;unordered_set<string>seen;string q(len,'0');int cut=left?len-1:0;
 function<void(int)>rec=[&](int j){if(j<len){if(j==cut){q[j]=a;rec(j+1);}else for(char d='0';d<='9';d++){q[j]=d;rec(j+1);}return;}Red r;r.q=q;string key;for(int i=0;i<n;i++){auto&p=T[i].p;int pre=0,tot=0,run=0,last=-5;for(int j=0;j<len;j++){int x=p[q[j]-48];if(x>=0&&last+1==x)run++;else{tot+=sc[run];run=x>=0;}if(run==j+1)pre=run;last=x;}int u=p[a-48],v=p[b-48];bool e=(u>=0&&v>=0&&(left?v==u+1:u==v+1));r.g[i]=e?(left?run:pre):0;r.s[i]=tot+sc[run];key+=char(r.s[i]);key+=char(r.g[i]);}if(seen.insert(key).second)out.push_back(r);};rec(0);return out;}
 void red(int w){set<vector<int>>cls;for(int x=0;x<(1<<(w-1));x++){V a;int run=0;for(int i=0;i<w;i++){if((x>>i)&1)run++;else{if(run)a.push_back(run);run=0;}}sort(a.begin(),a.end());cls.insert(a);}if(w<2||ar_ub(cls.size())<=top)return;
 for(char a='0';a<='9';a++)for(char b='0';b<='9';b++){auto L=redpart(w/2,true,a,b),R=redpart(w-w/2,false,b,a);for(auto&l:L){int adj[7][32]{};for(int j=0;j<=w-w/2;j++)for(int i=0;i<n;i++)adj[j][i]=l.s[i]+sc[l.g[i]+j]-sc[l.g[i]]-sc[j];
 for(auto&r:R){int z[32];uint64_t one=0,multi=0;for(int i=0;i<n;i++){int y=z[i]=r.s[i]+adj[r.g[i]][i];assert(y>=0&&y<64);uint64_t g=1ull<<y;multi|=one&g;one|=g;}joins++;if(__builtin_popcountll(one&~multi)+2*pc(heavy)<=top)continue;Z mask[64]{};int v=0;for(int i=0;i<n;i++)mask[z[i]]|=Z(1)<<i;while(one){int j=__builtin_ctzll(one);v+=h(mask[j]);one&=one-1;}if(v>top){top=v;kbest=139;qbest=l.q+r.q;}}}}}
};
int main(int ac,char**av){ifstream in(av[1]);ofstream out(av[2]);string ad;char mode=av[3][0];while(in>>ad){Paid p;string q,t;int k,dummy;in>>p.b>>p.M>>p.threshold>>k>>q>>p.n;assert(p.b==3&&p.n<32);p.F=(Z(1)<<p.n)-1;for(int i=0;i<p.n;i++){in>>t;p.T.emplace_back(t);if(t.size()==7)p.heavy|=Z(1)<<i;}p.top=p.threshold;for(int w=1;w<=9;w++)if(p.M>>w&1){p.joins=0;if(mode=='G')p.green(w);else p.red(w);out<<ad<<" "<<mode<<" "<<w<<" "<<p.top<<" "<<p.kbest<<" "<<p.qbest<<" "<<p.joins<<endl;}}}
