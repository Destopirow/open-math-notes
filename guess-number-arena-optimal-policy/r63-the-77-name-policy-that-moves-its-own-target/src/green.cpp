#include "catalog.cpp"
struct X:S{using S::S;int W3[160][32]{},W4[160][32]{};void loadval(string fn){ifstream f(fn);assert(f);int m0,n0,h,v,u;while(f>>m0>>n0>>h>>v>>u)if(m0==(1022^m)){W3[n0][h]=v;W4[n0][h]=u;}}
int valh(int l,int h){if(!l)return 0;int W=l+h;return min(W3[l][h],max(4*(1+!!h)-W,W+cap[l]+min(h,cap[l])));}int cap[160]{},best=-1,ex=0;using G=vector<Z>;using Book=map<G,string>;map<pair<int,int>,Book>D;
Book& half(int f,int t){auto key=make_pair(f,t);if(D.count(key))return D.at(key);auto& res=D[key];string s;V hits(n);
function<void(int)>go=[&](int pos){if(pos==t){map<int,Z>c;for(int i=0;i<n;i++)c[hits[i]].put(i);G g;for(auto&[h,z]:c)g.push_back(z);sort(g.begin(),g.end());res.emplace(g,s);return;}
map<V,char> opts;for(char d='0';d<='9';d++){V delta(n);for(int j=0;j<n;j++)delta[j]=T[j].p[d-48]==pos;int k=delta.front();for(int&v:delta)v-=k;opts.emplace(delta,d);}for(auto&[dx,d]:opts){s+=d;for(int i=0;i<n;i++)hits[i]+=dx[i];go(pos+1);for(int i=0;i<n;i++)hits[i]-=dx[i];s.pop_back();}};go(f);return res;}
void profile(){for(int w=1;w<=9;w++)for(auto&a:AQ[w]){V c;for(Z x:a.g)c.push_back(x.sz());sort(c.rbegin(),c.rend());int ar=c.size();V acc(1,0);for(int j:c)acc.push_back(acc.back()+j);
for(int m=1;m<=n;m++){int s=min(ar,m);while(s>cap[m]&&m>s+acc[ar-s])s--;cap[m]=max(cap[m],s);}}}
map<pair<int,int>,int> hs;map<int,long long> hist;vector<tuple<int,string,int,int>> opts;
int val(Z z){int l=z.sz(),h=(z&H).sz(),W=l+h;if(!l)return 0;return valh(l,h);}
void run(){profile();for(int i=1;i<=n;i++)cout<<"H "<<i<<" "<<cap[i]<<"\n";
for(int w=1;w<=9;w++)if(m>>w&1)for(int c=w==1?0:1;c<w;c++){auto&L=half(0,c);auto&R=half(c,w);map<int,long long>h;int mx=-1;string arg;vector<tuple<int,string>> survive;for(auto&[l,sl]:L)for(auto&[r,sr]:R){int v=0;for(Z a:l)for(Z b:r)v+=val(a&b);h[v]++;if(v>mx){mx=v;arg=sl+sr;}if(v>=271)survive.emplace_back(v,sl+sr);}
cout<<"P "<<w<<" "<<c<<" "<<L.size()<<" "<<R.size()<<" "<<mx<<" "<<arg<<" "<<survive.size()<<"\n";for(auto&[v,N]:h)cout<<"D "<<w<<" "<<c<<" "<<v<<" "<<N<<"\n";cerr<<w<<" "<<c<<" => "<<mx<<" at "<<arg<<" pass271="<<survive.size()<<"\n";}}
};
int oldgreen_main(int ac,char**av){X x(av[1]);x.fresh();x.loadval(av[2]);x.run();return 0;}
