#define PRICE_HIGH
#include "core.hpp"
int main(int ac,char**av){Solver s(atoi(av[1]));s.build();s.loadHigh();s.init();string q=av[3];int k=atoi(av[2]),w=q.size();map<int,M> groups;for(int i=0;i<s.n;i++)groups[s.label(k,q,s.pos[i])]|=M(1)<<i;for(auto [l,z]:groups){int ix=31^s.bit(w);auto a=s.localSolve(z,5,ix);cout<<s.grp<<" cell "<<l<<" "<<s.T[lo(z)]<<" n "<<cnt(z)<<" mass "<<s.mass(z)<<" range "<<a.v<<" "<<a.u<<" paidOracle "<<3*s.mass(z)<<" ";s.emit(cout,z,5,ix,a.i);cout<<endl;}}
