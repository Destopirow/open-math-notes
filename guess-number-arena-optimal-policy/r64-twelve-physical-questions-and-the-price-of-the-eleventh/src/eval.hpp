#include<bits/stdc++.h>
using namespace std; using M=uint64_t;using I=vector<int>;int n;vector<string>names;M heavy;int pop(M s){return __builtin_popcountll(s);}int mass(M s){return pop(s)+pop(s&heavy);}int hold(M s,int b){return s?max(0,(b+1)*(1+!!(s&heavy))-mass(s)):0;}
struct P{int k,z,c,w;vector<M> g;};vector<P>a;
string word(P const&t){auto s=to_string(t.z);return string(t.w-s.size(),'0')+s;}
M universe(){return (1ull<<n)-1;}
void load(string path){ifstream f(path),g(path+".cat",ios::binary);string s;while(f>>s){if(s.size()==7)heavy|=1ull<<names.size();else assert(s.size()==9);names.push_back(s);}n=names.size();
 for(int w=1;w<=6;w++){int m;g.read((char*)&m,4);assert(g&&m>0);for(int j=0;j<m;j++){int h[4];g.read((char*)h,16);string k(n,' ');g.read(k.data(),n);assert(g);P t{h[0],h[1],h[2],w,vector<M>(h[3])};for(int i=0;i<n;i++)t.g[(unsigned char)k[i]]|=1ull<<i;a.push_back(move(t));}}}
int singles(P const&q,M s){int v=0;for(M g:q.g){M e=s&g;if(!(e&(e-1)))v+=mass(e);}return v;}
int rankcaps[7][64]{};void ranks(){for(auto&q:a){int g=q.g.size(),v[64]{},i=0;for(M z:q.g)v[++i]=pop(z);sort(v+1,v+g+1,greater<int>());for(i=1;i<=g;i++)v[i]+=v[i-1];for(int m=1;m<=n;m++){int s=min(m,g);while(s&&s+v[g-s]<m)s--;rankcaps[q.w][m]=max(rankcaps[q.w][m],s);}}}
int rankcap(M s,int mask){int m=pop(s),best=0;for(int w=1;w<=6;w++)if(mask>>w&1)best=max(best,rankcaps[w][m]);return best+min(best,pop(s&heavy));}
int twoupper(P const&q,M S,int b,int F){int v=0;for(auto g:q.g){M t=g&S;if(!t)continue;if(!(t&(t-1))){v+=(b-1)*mass(t);continue;}v+=max(hold(t,b-1), (b-3)*mass(t)+rankcap(t,F&~(1<<q.w)));}return v;}
