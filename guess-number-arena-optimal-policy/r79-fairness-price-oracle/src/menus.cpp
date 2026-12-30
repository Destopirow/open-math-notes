#define HIGH_THRESHOLD 16
#include "bank.hpp"
#include "high.hpp"
using Sets=map<V,string>; struct Opt {Sets v[3];}; // 0 strict, 1 no-loss at most two zero, 2 at most one nonpositive; soft menus used ONLY on a compulsory non-strict group.
string cmd(int a,const string&ch=""){return "["+to_string(D[a].k)+",\""+D[a].q+"\",["+ch+"]]";}
string guess(int i){return "[\"guess\",\""+T[i]+"\"]";}
void add(string&ch,int i,string s){if(s=="null")return;if(ch.size())ch+=",";ch+="[\""+T[i]+"\","+s+"]";}
int maxcap(int f){int v=0;for(int w:{1,2,3,5})if(f&bit(w))v=max(v,H[w]);return v;}
int injection(const V&C,int f){for(int w:{1,2,3,5})if(f&bit(w))for(int j:cheap[w]){auto&o=D[j];if(o.h<C.size())break;unsigned mask=0;bool ok=true;for(int i:C){auto b=1u<<o.l[i];if(mask&b){ok=false;break;}mask|=b;}if(ok)return j;}return -1;}
map<pair<V,int>,int>inj;
int cached(const V&C,int f){auto it=inj.find({C,f});if(it!=inj.end())return it->second;return inj[{C,f}]=injection(C,f);}
int collision(const V&C,int a,int&x,int&y){int arr[32]{};int d=0;for(int j=0;j<C.size();j++){int&t=arr[D[a].l[C[j]]];if(t){if(++d>1)return 2;x=t-1;y=j;}else t=j+1;}return d;}
Opt bad2(const V&C,int f){Opt out;int n=C.size();assert(n>=2 && cached(C,f)<0);
 if(n==2){out.v[1][V(2,0)]="[\"pass\"]";for(int i:{0,1}){V v(2,-1);v[i]=2;out.v[2][v]=guess(C[i]);}}
 for(int w:{1,2,3,5})if(f&bit(w))for(int j:cheap[w]){if(D[j].h<n-1)break;int x,y;auto d=collision(C,j,x,y);assert(d!=0);if(d!=1)continue;V v(n,1);v[x]=v[y]=0;string ch;add(ch,C[x],"[\"pass\"]");out.v[1].try_emplace(v,cmd(j,ch));for(int i:{x,y}){V v(n,1);v[i]=-1;string ch;add(ch,C[x],guess(C[i==x?y:x]));out.v[2].try_emplace(v,cmd(j,ch));}}
 return out;}
map<pair<V,int>,Opt> memo;
Opt enum3(const V&C,bool soft){
 int n=C.size();Opt out;auto &ss=out.v[0]; if(n==1){ss[{3}]="null";return out;}
 if(!soft){int a=cached(C,23);if(a>=0){ss[V(n,2)]=cmd(a);return out;}}
 else assert(n>=17); // so a paid last word of arity >=n-1 is in the exact bank; stopping immediately is impossible.
 for(int j:high){auto&o=D[j];if(o.h<n-int(soft))break;int x,y;int d=collision(C,j,x,y);if(!d){assert(!soft);ss.try_emplace(V(n,1),cmd(j));break;}if(!soft||d!=1)continue;
 V v(n,1);v[x]=v[y]=0;string ch;add(ch,C[x],"[\"pass\"]");out.v[1].try_emplace(v,cmd(j,ch));for(int i:{x,y}){V v(n,1);v[i]=-1;string ch;add(ch,C[x],guess(C[i==x?y:x]));out.v[2].try_emplace(v,cmd(j,ch));}}
 for(int w:{1,2,3,5}){set<string> seen;int f=23&~bit(w),cap=maxcap(f);for(int a:cheap[w]){auto&o=D[a];if(o.h*cap<n-int(soft))break;char ptr[8]{};int cnt[8]{},h=0,d=0;string sig;for(int i:C){int y=o.l[i];if(!ptr[y])ptr[y]=++h;sig+=ptr[y];if(++cnt[y]>cap && ++d>int(soft))break;}if(d>int(soft)||h*cap<n-int(soft)||!seen.insert(sig).second)continue;
 vector<V> g(h),ix(h);for(int i=0;i<n;i++){int j=sig[i]-1;g[j].push_back(C[i]);ix[j].push_back(i);}int bad=-1;V v(n,1);string ch;
 for(int j=0;j<h;j++){if(g[j].size()==1){v[ix[j][0]]=2;continue;}int b=cached(g[j],f);if(b<0){if(bad>=0){bad=-2;break;}bad=j;}else add(ch,g[j][0],cmd(b));}
 if(bad==-2)continue;if(bad<0){assert(!soft);ss.try_emplace(v,cmd(a,ch));continue;}if(!soft)continue;
 auto key=make_pair(g[bad],f);if(!memo.count(key))memo[key]=bad2(g[bad],f);for(int m:{1,2})for(auto&[t,tree]:memo[key].v[m]){V vv=v;for(int i=0;i<t.size();i++)vv[ix[bad][i]]=t[i];string z=ch;add(z,g[bad][0],tree);out.v[m].try_emplace(vv,cmd(a,z));}
 }}return out;}
Sets maximal(Sets x){Sets y;for(auto&[v,t]:x){bool keep=true;for(auto&[u,_]:x)if(v!=u&&equal(v.begin(),v.end(),u.begin(),less_equal<int>())){keep=false;break;}if(keep)y.emplace(v,t);}return y;}
int main(){init();bank();for(int w:{4,6,7,8,9}){green(w);redhigh(w);}stable_sort(high.begin(),high.end(),[](int a,int b){return D[a].h>D[b].h;});assert(high.size()==4287);
 ifstream f("inputs/roots.tsv");ofstream os("cert/menus.tsv");string line;getline(f,line);set<string>roots0;while(getline(f,line)){istringstream r(line);int k,m,z,s;string q;r>>k>>q>>m>>z>>s;if(z>=0)roots0.insert(q);}
 map<V,Opt> mem3;for(auto q:roots0){map<int,V> gs;for(int i:all)gs[reply(132,q,i)].push_back(i);int hard=0,nd=0,total=0;
 for(auto&[_,C]:gs){if(!mem3.count(C)){auto o=enum3(C,false);if(o.v[0].empty()){assert(C.size()>=17);o=enum3(C,true);}for(int m:{0,1,2})o.v[m]=maximal(move(o.v[m]));mem3[C]=move(o);}auto&o=mem3[C];if(o.v[0].empty()){hard++;assert(!o.v[1].empty()&&!o.v[2].empty());}
 for(int m:{0,1,2})for(auto&[v,t]:o.v[m]){os<<q<<' '<<m<<' '<<C.size();for(int i:C)os<<' '<<i;for(int x:v)os<<' '<<x;os<<' '<<t<<'\n';total++;}nd++;}
 assert(hard==1);cout<<"opener "<<q<<" branches "<<nd<<" Pareto menu rows "<<total<<" compulsory defects "<<hard<<endl;}}

