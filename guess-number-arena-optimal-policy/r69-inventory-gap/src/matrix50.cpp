#include "joint50.hpp"
// Exact optimum of a relaxation. A paid question may be replaced by an omniscient
// separator, so this is an upper bound, not a physical strategy.
struct Oracle:J50{
 using J50::J50;
 map<tuple<M,int,int>,int>o;
 long long visits=0,scans=0;
 int price(M z,int b){int W=mass(z),n=cnt(z);int cap=(b-2)*W;int ka=17;if((z & ~M(17581489995301511168ull))==0)ka=15;if(b>=4&&n>ka)cap=min(cap,(b-3)*W+ka-1+min(ka-1,cnt(z&heavy)));return cap;}
 int get(M z,int b,int F){auto key=make_tuple(z,b,F);if(auto it=o.find(key);it!=o.end())return it->second;
 int best=max(term(z,b),price(z,b)),ub=joint(z,b,F);if(cnt(z)<=1||b<=1||best>=ub)return min(best,ub);
 ++visits;
 // Try free perfect separators in arity order first (large arity banks shrink extremely fast).
 for(int w=1;w<=6;w++)if(F&bit(w)){if(sep(z,w)>=0)return o[key]=(b-1)*mass(z);}
 struct E{int u,i,h;};vector<E> es;
 for(int w=1;w<=6;w++)if(F&bit(w)){int G=F^bit(w);auto &d=dp(b-1,G);unordered_set<string>seen;
 for(int i:by[w]){auto &a=A[i];int u=0,v=0,nn=0;M cc[32];for(M p:a.g)if(M t=p&z){cc[nn++]=t;u+=d[ix(cnt(t&~heavy),cnt(t&heavy))];v+=max(term(t,b-1),price(t,b-1));}
 // This lower is attainable within the relaxed game, not necessarily in the physical game.
 if(nn<2)continue;if(v>best){best=v;if(best>=ub)return o[key]=ub;}
 if(u<=best)continue;sort(cc,cc+nn);if(seen.emplace((char*)cc,nn*sizeof(M)).second)es.push_back({u,i,v});}
 scans+=by[w].size();
 }
 sort(es.begin(),es.end(),[](E a,E b){return a.u!=b.u?a.u>b.u:a.h>b.h;});
 for(auto q:es){if(q.u<=best)break;auto &a=A[q.i];int G=F^bit(a.w);auto &d=dp(b-1,G);int u=q.u;M cc[32];int nn=0;for(M p:a.g)if(M t=p&z)cc[nn++]=t;sort(cc,cc+nn,[&](M a,M c){return cnt(a)>cnt(c);});for(int j=0;j<nn&&u>best;j++){M t=cc[j];u+=get(t,b-1,G)-d[ix(cnt(t&~heavy),cnt(t&heavy))];}best=max(best,u);if(best>=ub)return o[key]=ub;}
 return o[key]=best;}
 void process(){build();read6();init();prep(2);map<pair<int,string>,int> ids;for(int w:{5,6})for(int i:by[w])ids[{A[i].k,A[i].word}]=i;int k;string q;int j=0;
 while(cin>>k>>q){int i=ids.at({k,q});auto&a=A[i];int G=55^bit(a.w);int v=0;vector<int>zs;for(M p:a.g){int g=get(p,5,G);zs.push_back(g);v+=g;}cout<<k<<" "<<q<<" "<<v<<" ";for(int s:zs)cout<<s<<",";cout<<endl;
 if(++j%10==0)cerr<<j<<" "<<visits<<" "<<scans<<" "<<o.size()<<endl; }
 }
};

struct Trace:Oracle{using Oracle::Oracle;
 void rec(M z,int b,int F,int lv){
 int n=cnt(z),W=mass(z),u=get(z,b,F),p=price(z,b),st=term(z,b);if(n<2||st==u)return;
 if(p==u && p==(b-2)*W)for(int w=1;w<=9;w++)if(!(F&bit(w))){int i=sep(z,w);if(i<0)continue;auto &a=A[i];cout<<"QUERY "<<lv<<" "<<b<<" "<<F<<" "<<n<<" "<<a.k<<" "<<a.word<<" "<<z<<endl;return;}
 for(int w=1;w<=6;w++)if(F&bit(w)){int G=F^bit(w);auto&d=dp(b-1,G);for(int i:by[w]){auto&a=A[i];M cc[32];int m=0,tot=0;for(M y:a.g)if(M t=y&z){cc[m++]=t;tot+=d[ix(cnt(t&~heavy),cnt(t&heavy))];}if(m<2||tot<u)continue;
 for(int j=0;j<m&&tot>=u;j++){auto t=cc[j];tot+=get(t,b-1,G)-d[ix(cnt(t&~heavy),cnt(t&heavy))];}if(tot!=u)continue;
 cout<<"QUERY "<<lv<<" "<<b<<" "<<F<<" "<<n<<" "<<a.k<<" "<<a.word<<" "<<z<<endl;for(int j=0;j<m;j++)rec(cc[j],b-1,G,lv+1);return;}}
 cout<<"UNRESOLVED "<<lv<<" "<<b<<" "<<F<<" "<<n<<" "<<W<<" "<<u<<" "<<z<<endl;}
 void one(int k,string q,int G){map<int,M> g;for(int j=0;j<n;j++)g[label(k,q,pos[j])]|=M(1)<<j;cout<<"CASE "<<k<<" "<<q<<" "<<G<<endl;for(auto[l,z]:g){cout<<"ROW "<<k<<" "<<q<<" "<<l<<" "<<cnt(z)<<" "<<mass(z)<<" "<<get(z,5,G)<<" "<<z<<endl;rec(z,5,G,1);}}
};
int main(){Trace x(13);x.build();x.read6();x.init();x.prep(2);int k;string q;int G;while(cin>>k>>q>>G)x.one(k,q,G);}
