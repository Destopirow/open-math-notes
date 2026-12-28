#include "../up/factor/solver.hpp"
struct W{int w,q,m; vector<U>g;};vector<W> high;
string fmt(int q,int w){auto s=to_string(q);return string(w-s.size(),'0')+s;}
string wp(int w,int q,int m,vector<U> const&g,int b,int F){string s="["+to_string(K(m,w))+",\""+fmt(q,w)+"\",[";bool first=true;for(U a:g){auto p=plan(a,b,F);if(p!="null"){if(!first)s+=",";first=false;s+="[\""+T[ix(a)]+"\","+p+"]";}}return s+"]]";}
int main(int ac,char**av){setup();for(int w=1;w<=4;w++)build(w);for(int w=5;w<=8;w++)build(w,true);sortRows();vector<string>T0;ifstream st("work/s21.in");string ss;int v;while(st>>ss>>v)T0.push_back(ss);int lut[64];for(int j=0;j<N;j++){lut[j]=find(T0.begin(),T0.end(),T[j])-T0.begin();assert(lut[j]<68);}set<vector<U>> seen;
for(int w:{6,7,8,9})for(string fam:{"b","green"}){ifstream f("work/"+fam+to_string(w)+".bin",ios::binary);assert(f.good());int hd[2];uint8_t lab[68];while(f.read((char*)hd,8)){f.read((char*)lab,68);U bin[32]{};for(int i=0;i<N;i++)bin[lab[lut[i]]]|=U(1)<<i;vector<U>g;for(U x:bin)if(x)g.push_back(x);sort(g.begin(),g.end());if(seen.insert(g).second)high.push_back({w,hd[0],fam=="b"?2:hd[1],g});}}
for(int w:{5,6,7,8})for(int i=0;i<(int)B[w].q.size();i++){auto g=cells(ALL,w,i);sort(g.begin(),g.end());if(seen.insert(g).second){int z=B[w].q[i].code;high.push_back({w,z/10,z%10,g});}}
int fresh=stop(ALL,5),best=stop(ALL,5);string pf="null",p="null";
for(int w=1;w<=4;w++)for(int id=0;id<(int)B[w].q.size();id++){auto g=cells(ALL,w,id);int l=0,f=30^(1<<w);for(U x:g)l+=solve(x,4,f).l;if(l>fresh){fresh=l;int z=B[w].q[id].code;pf=wp(w,z/10,z%10,g,4,f);}}
struct C{int i,u;};vector<C>c;for(int i=0;i<(int)high.size();i++){int u=0;for(U x:high[i].g)u+=val(rt(3,30),x);if(u>best)c.push_back({i,u});}sort(c.begin(),c.end(),[](auto a,auto b){return make_tuple(-a.u,a.i)<make_tuple(-b.u,b.i);});
for(auto a:c){if(a.u<=best)break;auto &e=high[a.i];int u=0,l=0;for(U g:e.g){u+=cap1(g,3,30);}if(u<=best)continue;for(U g:e.g)l+=solve(g,3,30).l;if(l>best){best=l;p=wp(e.w,e.q,e.m,e.g,3,30);}}
cout<<T[0]<<" "<<N<<" fresh "<<fresh<<" "<<pf<<endl<<T[0]<<" "<<N<<" paid "<<best<<" "<<p<<endl;}
