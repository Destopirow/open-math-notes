#include "pool.hpp"
#include "guard.hpp"
struct Act{int p;vector<int>G;};struct Part{vector<int>G;array<int,10> rep;int single,arity;};struct Res{int val,p;};
int main(int ac,char**av){ifstream in(av[1]);ofstream out(av[2]);string line;int nodes=0,wins=0;long long states=0,menus=0;while(getline(in,line)){
 istringstream is(line);int id,b0,M0,inc;is>>id>>b0>>M0>>inc;vector<string>X;string t;while(is>>t)X.push_back(t);int n=X.size(),N=1<<n;array<int,4096>W{},H{};for(int z=1;z<N;z++){int bit=__builtin_ctz((unsigned)z),u=z&(z-1),w=X[bit].size()==7?2:1;W[z]=W[u]+w;H[z]=max(H[u],w);}
 auto hold=[&](int z,int b){return max(0,(b+1)*H[z]-W[z]);};vector<P>P=bank(X);multip(P,X);vector<Act>A;for(int i=0;i<(int)P.size();i++){vector<int>m(P[i].ar);for(int j=0;j<n;j++)m[(unsigned char)P[i].lab[j]]|=1<<j;A.push_back({i,m});}
 vector<unsigned long long> codes(N);for(int z=1;z<N;z++){int first=__builtin_ctz((unsigned)z);for(int h=z;h;h&=h-1)codes[z]|=(unsigned long long)(first+1)<<(4*__builtin_ctz((unsigned)h));}
 vector<vector<Part>>cache(N);vector<char>known(N);auto menu=[&](int z)->const vector<Part>&{if(known[z])return cache[z];known[z]=1;menus++;
 unordered_map<unsigned long long,int> index;auto&V=cache[z];for(auto&a:A){unsigned long long sig=0;for(int h:a.G)sig|=codes[h&z];if(sig==codes[z])continue;int w=P[a.p].q.w.size();auto it=index.emplace(sig,V.size());if(it.second){array<int,10>rr;rr.fill(-1);vector<int>g;int s=0;for(int h:a.G)if(h&z){int v=h&z;g.push_back(v);if(!(v&(v-1)))s+=W[v];}sort(g.begin(),g.end());V.push_back({g,rr,s,(int)g.size()});}auto&v=V[it.first->second];if(v.rep[w]<0)v.rep[w]=a.p;}
 stable_sort(V.begin(),V.end(),[](auto&a,auto&b){return make_pair(a.single,a.arity)>make_pair(b.single,b.arity);});return V;};
 map<tuple<int,int,int>,Res>mem;function<Res(int,int,int)> dp=[&](int z,int b,int M)->Res{int h=hold(z,b),cap=max(h,(b-1)*W[z]);if(h>=cap)return {h,-1};
 auto key=make_tuple(z,b,M);auto it=mem.find(key);if(it!=mem.end())return it->second;states++;int best=h,win=-1;for(const auto&pp:menu(z)){bool paid=false;for(int t=0;t<2;t++)for(int w=1;w<=9;w++){if(pp.rep[w]<0||((M>>w)&1)!=t||(t&&paid))continue;if(t)paid=true;int bb=b-1-t,mm=M|1<<w;
 if(bb*W[z]<=best)continue;int ub=0;for(int g:pp.G)ub+=max(hold(g,bb),(bb-1)*W[g]);if(ub<=best)continue;
 int v=0;for(int g:pp.G)v+=dp(g,bb,mm).val;if(v>best){best=v;win=pp.rep[w];if(best==cap)goto done;}}}done:Res a{best,win};mem[key]=a;return a;};
 function<void(int,int,int)>emit=[&](int z,int b,int M){auto s=dp(z,b,M);if(s.p<0){out<<"null";return;}auto&q=P[s.p].q;int w=q.w.size(),bb=b-1-((M>>w)&1),mm=M|1<<w;out<<"["<<(q.k<10?128+q.k:q.k+127)<<",\""<<q.w<<"\",[";bool comma=false;for(int g:A[s.p].G)if((g&=z)&&dp(g,bb,mm).p>=0){if(comma)out<<",";comma=true;out<<"[\""<<X[__builtin_ctz((unsigned)g)]<<"\",";emit(g,bb,mm);out<<"]";}out<<"]]";};
 auto r=dp(N-1,b0,M0);if(r.val>inc){wins++;out<<id<<"\t"<<r.val<<"\t";emit(N-1,b0,M0);out<<"\n";}nodes++;if(nodes%100==0)cerr<<"completed "<<nodes<<"\n";
 }cout<<nodes<<" nontrivial candidate roots; "<<wins<<" improvements over original local continuations. "<<states<<" non-terminal state evaluations; "<<menus<<" subset partition menus.\n";}
