#define main UNUSED_R76_DELETION_MAIN
#include "deletion.cpp"
#undef main
int main(){loadHi();for(int i:all)if(T[i].size()==7)heavy[i/64]|=1ull<<(i%64);int ix,F,cut;B c;ifstream req("work/target-delete.tsv");ofstream out("work/target-delete-out.tsv");while(req>>ix>>F>>cut>>hex>>c[0]>>c[1]>>c[2]>>dec){int best=-999,unresolved=0;for(int i:list_ids(c)){B g=c;g[i/64]^=1ull<<(i%64);int weight=T[i].size()==7?2:1;Sol s;while(true){s=cheapBest(g,F,{cut+weight,""});if(necessary.empty())break;for(auto [b,f]:necessary){auto o=local(b);if(o.first==-2){unresolved++;break;}memo3[{b,f}]=o.first<0?Sol{}:Sol{mass(b),node(o)};}if(unresolved)break;}
 if(unresolved)break;out<<ix<<" "<<T[i]<<" "<<s.sc-weight<<" "<<(!s.tr.empty())<<" "<<(s.tr.empty()?"-":s.tr)<<"\n";best=max(best,s.sc-weight);}cout<<ix<<" cut "<<cut<<" bestUpper "<<best<<" localPaid "<<exactCalls<<" unknown "<<unresolved<<endl;assert(!unresolved);}}
