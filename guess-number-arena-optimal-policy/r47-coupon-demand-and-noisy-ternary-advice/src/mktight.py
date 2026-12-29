from pathlib import Path
p=Path('src');d=Path('work');s=(d/'gate-opt.cpp').read_text()
a=s.index('int cap2(');b=s.index('// A physical one-step',a)
s=s[:a]+'''
unordered_map<M,int> sgmem[128];vector<const Act*>wides[128];bool ready[128]{};
int exactsing(M s,int F){
 auto&mm=sgmem[F];if(auto it=mm.find(s);it!=mm.end())return it->second;
 if(!ready[F]){ready[F]=true;for(int w=1;w<=6;w++)if(F>>w&1)for(auto&a:bank[w])wides[F].push_back(&a);
 stable_sort(wides[F].begin(),wides[F].end(),[](auto a,auto b){return a->n>b->n;});}
 int n=pc(s),mass=W(s),heavy=pc(s&H),best=0;for(auto a:wides[F]){int bound=a->n>=n?mass:a->n-1+min(heavy,a->n-1);if(bound<=best)break;
 int val=0;for(int i=0;i<a->n;i++){M c=s&a->g[i];if(c&&(c&(c-1))==0)val+=1+bool(c&H);}best=max(best,val);}
 return mm[s]=best;}
int cap2(M s,int b,int F){if(pc(s)<=1||b<3)return holdcap(s,b);return max(stop(s,b),(b-2)*W(s)+exactsing(s,F));}
'''+s[b:]
(d/'gate-tight.cpp').write_text(s);(d/'local-tight.cpp').write_text((p/'local.cpp').read_text().replace('#include "gate.cpp"','#include "gate-tight.cpp"'))
