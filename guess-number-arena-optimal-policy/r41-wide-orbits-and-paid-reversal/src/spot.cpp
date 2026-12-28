#include "kernel.hpp"
// Probe-to-partition bridge. No rank tables. The caller compares rowwise name equivalence,
// on the input order over all limbs, not just a count, cardinality, or hash.
int main(int argc,char**argv){init();ifstream f(argv[1]);int w,q,m;while(f>>w>>q>>m){auto g=partition(w,q,m);int a[192]{};for(auto x:g){int first=x.head();for(int i=0;i<N;i++)if(x.has(i))a[i]=first;}if(m==1){auto qs=digits(w,q);map<int,int> first;for(int i=0;i<N;i++){unsigned state=0;for(char c:qs){auto z=T[i].find(c);auto match=z==string::npos?0U:1U<<z;unsigned x=state|match;state=x&~(x-((state<<1)|1));}int v=__builtin_popcount(state);first.emplace(v,i);assert(first[v]==a[i]);}}cout<<w<<" "<<q<<" "<<m;for(int i=0;i<N;i++)cout<<" "<<a[i];cout<<"\n";}}
