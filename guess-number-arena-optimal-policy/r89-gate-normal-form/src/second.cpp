#include "prefix.hpp"
// Exact two-ply relaxation on pre-screen survivors. Branch memo; stronger admissible probes using adaptive class refinements.
struct T{int h=0,w;string L;vector<int> children;int leaf=-1;};vector<T>tr;V roots;
int build(V os,int w){int id=tr.size();tr.push_back(T{});T t;t.w=w;t.L.resize(375);if(os.size()==1){t.h=bank[os[0]].h;t.L=bank[os[0]].L;t.leaf=os[0];}else{
 // Full-width-independent canonical labels, possibly >255 for refined partitions.
 int len=os.size(),n=min(6,len);vector<int>sub;for(int b=0;b<n;b++){V a(os.begin()+b*len/n,os.begin()+(b+1)*len/n);sub.push_back(build(move(a),w));}t.children=sub;}
 tr[id]=move(t);return id;}
using V16=vector<unsigned short>;vector<V16> Ref;vector<int>sizes;
void calc(int id){if(Ref[id].size())return;const T &t=tr[id];V16 r(375);if(t.leaf>=0){int h=0;for(int i=0;i<375;i++){r[i]=(unsigned char)t.L[i];h=max(h,r[i]+1);}sizes[id]=h;}else{for(int z:t.children)calc(z);map<array<unsigned short,6>,int> seen;for(int i=0;i<375;i++){array<unsigned short,6> key{};int j=0;for(int z:t.children)key[j++]=Ref[z][i];auto it=seen.try_emplace(key,seen.size());r[i]=it.first->second;}sizes[id]=seen.size();}Ref[id]=move(r);}
int state[376],tick[376],mass1[376],timer=0;
int exactamb(int a,const V&g,int e,int cap){int n=0,tm=++timer;if(timer==1000000000){memset(tick,0,sizeof(tick));timer=tm=1;}
 auto&L=Ref[a];for(int k=0;k<7;k++)if(e>>k&1){auto[i,j]=E[k];int r=L[i];if(r==L[j]){tick[r]=tm;state[r]=-1;mass1[r]=0;}}
 for(int i:g){int r=L[i],u=w[i];if(tick[r]!=tm){tick[r]=tm;state[r]=target[i];mass1[r]=u;}else if(state[r]==-1)n+=u;else if(state[r]!=target[i]){state[r]=-1;n+=mass1[r]+u;}else mass1[r]+=u;if(n>=cap)return n;}return n;}
int walk(int a,const V&g,int e,int best,int targetCut){const auto&t=tr[a];if(sizes[a]<g.size()||t.leaf>=0){int lb=exactamb(a,g,e,best);if(lb>=best)return best;if(t.leaf>=0)return lb;}
 for(int z:t.children){best=walk(z,g,e,best,targetCut);if(best<=targetCut)break;}return best;}
#ifndef SECOND_LIBRARY
int main(int ac,char**av){int cap=ac>=2?atoi(av[1]):812;setup();map<pair<int,int>,V>classQ;for(int a=0;a<bank.size();a++)classQ[{bank[a].q.size(),bank[a].k}].push_back(a);
 for(auto&[k,v]:classQ)roots.push_back(build(v,k.first));Ref.resize(tr.size());sizes.resize(tr.size());for(int z:roots)calc(z);cerr<<"refinements "<<tr.size()<<endl;map<tuple<int,V,int>,int>memo;map<pair<int,string>,int>counts;ifstream f("work/survivors.tsv");int id,wid,k,d,L;string str;int processed=0;
 while(f>>id>>wid>>k>>str>>d>>L){if(L>cap)continue;auto&q=bank[id];assert(q.q==str&&wid==q.q.size()&&q.k==k&&amb(q,WI,127)==d);auto ls=part(q,WI);sort(ls.begin(),ls.end(),[](auto&a,auto&b){return a.size()>b.size();});int extra=0;for(auto&g:ls){if(g.empty())continue;int e=edges(g,127);if(!mixed(g,e))continue;auto key=make_tuple(wid,g,e);int b;if(auto it=memo.find(key);it!=memo.end())b=it->second;else{int lim=cap-400-d-extra+1;b=min(lim,weight(g));for(int z:roots)if(tr[z].w!=wid){b=walk(z,g,e,b,0);if(!b)break;}
 if(b<lim)memo[key]=b;}extra+=b;if(400+d+extra>cap)break;}
 if(d+extra+400<=cap){cout<<"surv "<<wid<<" "<<k<<" "<<str<<" "<<d<<" "<<extra<<" "<<400+d+extra<<endl;counts[{wid,"surv"}]++;}else counts[{wid,"drop"}]++;if(++processed%100==0)cerr<<processed<<" "<<memo.size()<<endl;}
 for(auto[k,n]:counts)cout<<"cnt "<<k.first<<" "<<k.second<<" "<<n<<endl;}
#endif
