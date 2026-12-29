#define R46_GATE_LIB
#include "gate.cpp"
unordered_map<M,int>memoS[7];vector<const Act*> high[7];long long hits=0;
int singled(M s,int banned){
 if(pc(s)==1)return W(s);auto&mm=memoS[banned];if(auto p=mm.find(s);p!=mm.end())return p->second;
 int n=pc(s),heavy=pc(s&H),Wn=n+heavy,best=0;for(auto a:high[banned]){int bound=a->n>=n?Wn:a->n-1+min(heavy,a->n-1);if(bound<=best)break;
 int v=0;for(int i=0;i<a->n;i++){M c=s&a->g[i];if(c&&(c&(c-1))==0)v+=1+bool(c&H);}best=max(v,best);}
 return mm[s]=best;
}
int upper(M c,int w){int m=W(c);return pc(c)==1?6*m:max(stop(c,6),4*m+singled(c,w));}
int main(int ac,char**av){init();load(av[1]);
 for(int ban=1;ban<=6;ban++){for(int w=1;w<=6;w++)if(w!=ban)for(auto&a:bank[w])high[ban].push_back(&a);stable_sort(high[ban].begin(),high[ban].end(),[](auto a,auto b){return a->n>b->n;});}
 for(int w=1;w<=6;w++){cout<<w<<" -1 "<<upper(ALL,w)<<"\n";int i=0;for(auto&a:bank[w]){int h=0;for(int k=0;k<a.n;k++)h+=upper(a.g[k],w);cout<<w<<" "<<i++<<" "<<h<<"\n";}}}
