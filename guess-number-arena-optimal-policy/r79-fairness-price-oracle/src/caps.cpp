#include "bank.hpp"
// Two-observation bound for cheap-first policies. A cover has at most one defective child.
// Output possibly generous alternative sets of rows which could earn 3 instead of 2.
int main(){init();bank();ifstream f("inputs/cheap-upper.tsv");string line;getline(f,line);ofstream os("cert/singleton-masks.tsv");int k,st,z,s;string q;
 while(f>>k>>q>>st>>z>>s){if(max(z,s)<0)continue;int fw=q.size(),F=23^bit(fw);map<int,V>d;for(int i:all)d[reply(k,q,i)].push_back(i);
 for(auto&[_,C]:d){if(C.size()<=2)continue;for(int mode:{1,2}){set<V> fam;fam.insert(V{});for(int w:{1,2,3,5})if(F&bit(w)){int ff=F^bit(w),p=1;for(int t:{1,2,3,5})if(ff&bit(t))p*=H[t];const int cap=max(20,min(24,p));
 for(int a:cheap[w]){auto&o=D[a];if(o.h*cap+1<C.size())break;int n[8]{},ov=0;for(int i:C)if(++n[o.l[i]]>cap&&++ov>1)break;if(ov>1)continue;
 V h;for(int i:C)if(n[o.l[i]]==1)h.push_back(i);fam.insert(h);if(mode==2 && !ov)for(int l=0;l<o.h;l++)if(n[l]==2){for(int i:C)if(o.l[i]==l){V v=h;v.push_back(i);sort(v.begin(),v.end());fam.insert(v);}}}}
 // Retain maximal masks; a strict component can only increase bonus by adding names.
 vector<V> cols;for(auto&v:fam){bool dominated=false;for(auto&t:fam)if(t.size()>v.size()&&includes(t.begin(),t.end(),v.begin(),v.end())){dominated=true;break;}if(!dominated)cols.push_back(v);}
 for(auto&v:cols){os<<k<<" "<<q<<" "<<mode<<" "<<C[0];for(int i:v)os<<" "<<i;os<<"\n";}
 }}
 }}

