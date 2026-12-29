#define main unused_oldmain
#include "base.cpp"
#undef main
struct Node{int a;map<int,int>ch;};
struct X {
 int n,b0,M0;vector<Tgt>T;vector<Q>Qv;map<pair<int,string>,int>ix;vector<vector<unsigned char>>L;vector<Node>N;map<tuple<V,int,int>,pair<int,int>>oCache;vector<int>source;vector<vector<int>>Sb;vector<int>leafBank;
 int add(int k,string s){auto[it,newq]=ix.emplace(make_pair(k,s),Qv.size());int j=it->second;if(!newq)return j;Qv.emplace_back(k,s);vector<unsigned char>x;map<int,int>tab;for(auto&t:T){int y=obs(Qv[j],t);x.push_back(tab.emplace(y,tab.size()).first->second);}L.push_back(move(x));return j;}
 int w(int a){return Qv[a].n;}int fee(int a,int M){return 1+((M>>w(a))&1);}int upd(int a,int M){return M|(1<<w(a));}
 int term(V const&z,int b){int W=0,t=0;for(int i:z){W+=T[i].w;t=max(t,T[i].w);}return max(0,(b+1)*t-W);}
 int W(V const&z){int v=0;for(int i:z)v+=T[i].w;return v;}
 P mk(int v,int a=-1,vector<pair<string,P>>ch={}){return make_shared<Plan>(Plan{v,a<0?-1:Qv[a].k,a<0?"":Qv[a].s,move(ch)});}
 map<int,V> split(V const&z,int a){map<int,V>g;for(int i:z)g[L[a][i]].push_back(i);return g;}
 int load(string name){ifstream f(name);int nn,root;f>>n>>b0>>M0>>nn>>root;string s;map<string,int>Ti;for(int i=0;i<n;i++){f>>s;T.emplace_back(s);Ti[s]=i;}for(int i=0;i<nn;i++){int k,p;f>>k>>s>>p;int a=add(k,s);N.push_back({a,{}});for(int j=0;j<p;j++){int t;f>>s>>t;N[i].ch[L[a][Ti.at(s)]]=t;}}
 source.resize(Qv.size());iota(source.begin(),source.end(),0);
 for(int w=1;w<=3;w++){int v=1;for(int k=0;k<w;k++)v*=10;for(int j=0;j<v;j++){s=to_string(j);s=string(w-s.size(),'0')+s;for(int k=128+(w>1);k<=139;k++){if(k<137&&k>=128+w)continue;add(k,s);}}}
 Solver ss;ss.n=n;ss.T=T;ss.rng.seed(61061);for(int w=4;w<=9;w++)ss.randoms(w,150);for(auto&q:ss.a)add(q.k,q.s);
 leafBank.resize(Qv.size());iota(leafBank.begin(),leafBank.end(),0);stable_sort(leafBank.begin(),leafBank.end(),[&](int a,int b){int wa=w(a),wb=w(b);return wa>wb;});return root;}
 // Optimal one-read then stop in a stated finite bank, with a safe zero-coin fallback. No claimed global upper.
 P last(V const&z,int b,int M){int val=term(z,b),mass=W(z);if(z.size()==1||b<=1||val>=(b-1)*mass)return mk(val);auto key=make_tuple(z,b,M);if(auto it=oCache.find(key);it!=oCache.end())return mk(it->second.first,it->second.second);
 int best=-1,sz=z.size(),sum[96]{},mx[96]{},ys[96];for(int a:leafBank){int b2=b-fee(a,M);if(b2*mass<=val)continue;int m=0,v=0;for(int i:z){int y=L[a][i];if(!sum[y])ys[m++]=y;sum[y]+=T[i].w;mx[y]=max(mx[y],T[i].w);}
 for(int j=0;j<m;j++){int y=ys[j];v+=max(0,(b2+1)*mx[y]-sum[y]);sum[y]=mx[y]=0;}
 if(v>val){val=v;best=a;if(val>=(b-1)*mass)break;}}
 if(oCache.size()<300000)oCache[key]={val,best};return mk(val,best);}
 int child(int p,int y){auto it=N[p].ch.find(y);return it==N[p].ch.end()?-1:it->second;}
 // Reprice a donor tree on the true fiber; if the root answer is constant, skip it and preserve its coupon.
 P fit(const V&z,int p,int b,int M,bool strong){if(z.size()==1||b<=1)return mk(term(z,b));if(p<0)return strong&&z.size()<=25?last(z,b,M):mk(term(z,b));int a=N[p].a;auto g=split(z,a);if(g.size()==1)return fit(z,child(p,g.begin()->first),b,M,strong);int b2=b-fee(a,M);P best=mk(term(z,b));if(b2<0)return best;vector<pair<string,P>>ch;int v=0;for(auto&[y,ts]:g){P sub=fit(ts,child(p,y),b2,upd(a,M),strong);v+=sub->v;if(sub->k>=0)ch.emplace_back(T[ts[0]].t,sub);}
 if(v>best->v)best=mk(v,a,ch);if(strong&&z.size()<=12&&best->v<(b-1)*W(z)){P l=last(z,b,M);if(l->v>best->v)best=l;}return best;}
 vector<int>neighbors(int p){int a=N[p].a;auto q=Qv[a];set<int>v{a};for(auto&[u,t]:N[p].ch)if(t>=0)v.insert(N[t].a);
 if(q.k<137){for(int i=0;i<q.n;i++){for(char c='0';c<='9';c++){string s=q.s;s[i]=c;v.insert(add(q.k,s));}if(q.n>2){auto s=q.s;s.erase(i,1);for(int d=1;d<s.size();d++)v.insert(add(128+d,s));}}
 for(int d=1;d<q.n;d++)v.insert(add(128+d,q.s));
 }else{for(int i=0;i<q.n;i++)for(char c='0';c<='9';c++){string s=q.s;s[i]=c;v.insert(add(q.k,s));}}
 return V(v.begin(),v.end());}
 P rot(const V&z,int p,int b,int M,int depth,ostream&log){
 if(p<0||z.size()<3||b<=1)return fit(z,p,b,M,true);
 int a=N[p].a;auto g=split(z,a);P best=fit(z,p,b,M,true);int initial=best->v,old=0;vector<pair<string,P>>oc;for(auto&[v,ts]:g){P sub=rot(ts,child(p,v),b-fee(a,M),upd(a,M),depth+1,log);old+=sub->v;if(sub->k>=0)oc.emplace_back(T[ts[0]].t,sub);}if(old>best->v)best=mk(old,a,oc);
 if(b<=2||z.size()<8)return best;
 V neigh=neighbors(p); // select representative by exact observable partition and width.
 set<pair<int,V>>seen;vector<tuple<int,int,int>>rank; // quick transfer, then retrain only the best few
 auto price=[&](int f,bool strong){int b2=b-fee(f,M),M2=upd(f,M),v=0;vector<pair<string,P>>cc;
 for(auto&[u,ts]:split(z,f)){map<int,int>mass;for(auto i:ts)mass[L[a][i]]+=T[i].w;vector<pair<int,int>>ds;for(auto&[l,w]:mass)ds.emplace_back(-w,l);sort(ds.begin(),ds.end());P r=mk(term(ts,b2));set<int>tried;
 for(int j=0;j<min<int>(ds.size(),strong?4:2);j++){int t=child(p,ds[j].second);if(!tried.insert(t).second)continue;P s=fit(ts,t,b2,M2,strong);if(s->v>r->v)r=s;}
 if(f!=a){P s=fit(ts,p,b2,M2,strong);if(s->v>r->v)r=s;}
 if(strong&&ts.size()<=24){P s=last(ts,b2,M2);if(s->v>r->v)r=s;}
 v+=r->v;if(r->k>=0)cc.emplace_back(T[ts[0]].t,r);}
 return mk(v,f,cc);};
 for(int f:neigh){if(f==a||b-fee(f,M)<=0)continue;int rem=b-fee(f,M);if(rem*W(z)<=best->v)continue;V code;array<int,100>lab;lab.fill(-1);int c=0;for(int i:z){int &j=lab[L[f][i]];if(j<0)j=c++;code.push_back(j);}if(c<2||!seen.emplace(w(f),code).second)continue;P q=price(f,false);rank.emplace_back(-q->v,f,0);}
 sort(rank.begin(),rank.end());int tested=min<int>(rank.size(),depth==0?12:depth==1?5:2);int bestAlt=-1,alt=-1;P ap;for(int j=0;j<tested;j++){int f=get<1>(rank[j]);P q=price(f,true);if(q->v>bestAlt){bestAlt=q->v;alt=f;ap=q;}if(q->v>best->v)best=q;}
 if(depth<=1){log<<depth<<" "<<z.size()<<" "<<b<<" "<<M<<" "<<Qv[a].k<<":"<<Qv[a].s<<" "<<initial<<" "<<old<<" "<<best->v<<" "<<bestAlt<<" "<<(alt<0?"-":to_string(Qv[alt].k)+":"+Qv[alt].s)<<"\n";
 if(depth==0&&ap){ofstream o("work/"+tag+".alt.json");emit(o,ap);o<<"\n";}}
 return best;}
 string tag;
};
int main(int ac,char**av){X s;s.tag=av[1];int r=s.load("inputs/"+s.tag+".tree");V z(s.n);iota(z.begin(),z.end(),0);ofstream log("cert/"+s.tag+".rot.tsv");P p=s.rot(z,r,s.b0,s.M0,0,log);ofstream o("cert/"+s.tag+".policy.json");emit(o,p);o<<"\n";cerr<<s.tag<<" "<<p->v<<" queries "<<s.Qv.size()<<" states "<<s.oCache.size()<<"\n";}
