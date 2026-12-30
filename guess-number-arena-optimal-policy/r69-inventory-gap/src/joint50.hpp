#include "bell6.hpp"
// Stratified finite supply envelope. One actual width, one joint heavy/light profile per question.
struct J50:Solver{
 using Solver::Solver;
 struct Box{vector<int> h,l,sl,sh;int hits=0;};
 vector<Box> boxes[7];int N0,H0,CEL;map<pair<int,int>,vector<int>>cache;
 void read6(){ifstream f("work/bank6.bin",ios::binary);int N;f.read((char*)&N,4);assert(N==362778);by[6].clear();for(int j=0;j<N;j++){int k,m;string q(6,' ');f.read((char*)&k,4);f.read(q.data(),6);f.read((char*)&m,4);vector<M>g(m);f.read((char*)g.data(),m*sizeof(M));by[6].push_back(A.size());A.push_back({k,6,q,move(g)});}assert(f);}
 int ix(int l,int h)const{return h*(N0+1)+l;}
 void prep(int bin){
 N0=cnt(all^heavy);H0=cnt(heavy);CEL=(N0+1)*(H0+1);
 for(int w=1;w<=6;w++){map<vector<int>,int>where;
 for(int i:by[w]){vector<pair<int,int>> cells;for(M z:A[i].g)cells.emplace_back(cnt(z&heavy),cnt(z&~heavy));sort(cells.rbegin(),cells.rend());int n=cells.size();vector<int>key{n};for(auto [h,l]:cells){if(!h)break;key.push_back(h);}key.push_back(-1);
 if(bin==0 || bin==1 && w<3){for(auto [h,l]:cells)key.push_back(l);}
 else if(bin==2){int top=0;for(auto[h,l]:cells)top=max(top,l);key.push_back(top/8);}
 auto[it,ins]=where.emplace(key,boxes[w].size());if(ins)boxes[w].push_back({vector<int>(n),vector<int>(n),vector<int>(n),vector<int>(n),0});auto &p=boxes[w][it->second];p.hits++;
 int tl=0,th=0;for(int j=n-1;j>=0;j--){auto[h,l]=cells[j];tl+=l;th+=h;p.h[j]=max(p.h[j],h);p.l[j]=max(p.l[j],l);p.sl[j]=max(p.sl[j],tl);p.sh[j]=max(p.sh[j],th);}
 }
 cerr<<"width "<<w<<" boxes "<<boxes[w].size()<<endl;
 }}
 const vector<int>& dp(int b,int F){auto key=make_pair(b,F);auto [it,new_]=cache.emplace(key,vector<int>());auto &v=it->second;if(!new_)return v;v.assign(CEL,0);
 for(int l=0;l<=N0;l++)for(int h=0;h<=H0;h++)if(l+h){int wt=l+2*h;v[ix(l,h)]=max({0,(b+1)*(h?2:1)-wt,(b-2)*wt});}
 if(b>=2)for(int w=1;w<=6;w++)if(F&bit(w)){auto &down=dp(b-1,F^bit(w));for(auto&p:boxes[w]){
 vector<int> a(CEL,-2000),d(CEL,-2000);a[0]=0;int ul=0,uh=0;
 for(int j=(int)p.h.size()-1;j>=0;j--){fill(d.begin(),d.end(),-2000);int nl=p.sl[j],nh=p.sh[j];for(int h=0;h<=uh;h++)for(int l=0;l<=ul;l++){int from=a[ix(l,h)];if(from<0)continue;for(int y=0;y<=min(nh-h,p.h[j]);y++){int* out=&d[ix(l,h+y)];const int* cost=&down[ix(0,y)];int nx=min(nl-l,p.l[j]);for(int x=0;x<=nx;x++)out[x]=max(out[x],from+cost[x]);}}
 ul=nl;uh=nh;a.swap(d);}
 for(int i=0;i<CEL;i++)v[i]=max(v[i],a[i]);
 }}
 for(int h=0;h<=H0;h++)for(int l=0;l<=N0;l++)v[ix(l,h)]=min(v[ix(l,h)],tab[0][b][F][l+h]+tab[1][b][F][h]);return v;
 }
 int joint(M z,int b,int F){auto &d=dp(b,F);return d[ix(cnt(z&~heavy),cnt(z&heavy))];}
 int jsharp(M z,int b,int F){auto key=make_tuple(z,b,F);if(auto it=sharpMemo.find(key);it!=sharpMemo.end())return it->second;int ub=joint(z,b,F),u=max(term(z,b),(b-2)*mass(z));if(u>=ub)return ub;
 for(int w=1;w<=6;w++)if(F&bit(w)){int G=F^bit(w);auto &d=dp(b-1,G);for(int i:by[w]){int v=0;for(M p:A[i].g){auto t=p&z;if(t)v+=d[ix(cnt(t&~heavy),cnt(t&heavy))];}u=max(u,v);if(u>=ub)return sharpMemo[key]=ub;}}
 return sharpMemo[key]=min(u,ub);}
 void run(int bin,int sh){build();read6();init();prep(bin);int F=55;ofstream ct("work/joint-profiles.tsv");for(int w=1;w<=6;w++)for(auto&p:boxes[w]){ct<<w<<" "<<p.hits;for(int i=0;i<p.h.size();i++)ct<<" "<<p.h[i]<<","<<p.l[i]<<","<<p.sh[i]<<","<<p.sl[i];ct<<"\n";}ct.close();
 for(int w:{1,2,3,5,6}){int G=F^bit(w);auto &d=dp(5,G);vector<pair<int,int>>sur;int peak=0,old=0;for(int i:by[w]){int v=0;for(M p:A[i].g)v+=d[ix(cnt(p&~heavy),cnt(p&heavy))];peak=max(peak,v);if(v>=235)sur.emplace_back(-v,i);else old=max(old,v);}
 sort(sur.begin(),sur.end());cerr<<"summary "<<w<<" "<<by[w].size()<<" "<<peak<<" "<<sur.size()<<" "<<old<<endl;for(auto [m,i]:sur){auto&a=A[i];int q=-m;if(sh){q=0;for(M p:a.g)q+=jsharp(p,5,G);}cout<<w<<" "<<a.k<<" "<<a.word<<" "<<-m<<" "<<q<<endl;}
 }}
};
