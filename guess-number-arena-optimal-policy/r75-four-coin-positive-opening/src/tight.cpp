#include "hiindex.hpp"
#include "local.hpp"
using Action=pair<int,string>;string node(Action a,string ch=""){return "["+to_string(a.first)+",\""+a.second+"\",["+ch+"]]";}
void child(string&s,B g,const string&t){if(t=="null")return;if(s.size())s+=",";s+="[\""+T[list_ids(g)[0]]+"\","+t+"]";}
int hiOne(B g,int n){V ids=list_ids(g);V keys;for(int d=1;d<n;d++)for(int j=d;j<n;j++)keys.push_back(ids[j]*(ids[j]-1)/2+ids[j-d]);int mx=lim[n];for(int z=0;z*64<mx;z++){ll m=~0ull;if(mx-z*64<64)m=(1ull<<(mx-z*64))-1;for(int p:keys)if(!(m&=~bad[p][z]))break;if(m)return 64*z+__builtin_ctzll(m);}return -1;}
map<pair<B,int>,string> sm;
string threeTree(B g,int f){int n=nn(g);if(n==1)return "null";if(n>24)return "";auto key=make_pair(g,f);if(auto it=sm.find(key);it!=sm.end())return it->second;
 int j=one(g,f);if(j>=0)return sm[key]=node({D[j].k,D[j].q});if(n<=20){int a=hiOne(g,n);if(a>=0)return sm[key]=node({hi[a].k,hi[a].q});}
 for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),h=0;for(int u:{1,2,3,5})if(ff&bit(u))h=max(h,H[u]);if(n>H[w]*h)continue;for(int a:cheap[w]){if(D[a].h*h<n)break;bool ok=true;B gg[10];int ct=0;for(auto p:parts[a]){B t=meet(g,p);int s=nn(t);if(s>h){ok=false;break;}if(s>1)gg[ct++]=t;}if(!ok)continue;string ch;
 for(int j=0;j<ct;j++){int v=one(gg[j],ff);if(v<0){ok=false;break;}child(ch,gg[j],node({D[v].k,D[v].q}));}if(ok)return sm[key]=node({D[a].k,D[a].q},ch);}}
 if(n<=12){auto o=local(g);if(o.first==-2)return sm[key]="?";if(o.first>=0)return sm[key]=node(o);}return sm[key]="";}
string cheapFour(B c,int f){int n=nn(c);if(n==1)return "null";for(int w:{1,2,3,5})if(f&bit(w)){int ff=f^bit(w),cap=1;for(int k:{1,2,3,5})if(ff&bit(k))cap*=H[k];cap=max(20,min(24,cap));for(int a:cheap[w]){if(D[a].h*cap<n)break;bool ok=true;vector<B>v;for(auto p:parts[a]){B g=meet(p,c);int h=nn(g);if(h>cap){ok=false;break;}if(h>1)v.push_back(g);}if(!ok)continue;sort(v.begin(),v.end(),[](auto a,auto b){return nn(a)>nn(b);});string ch;for(B g:v){string s=threeTree(g,ff);if(s.empty()){ok=false;break;}child(ch,g,s);}if(ok)return node({D[a].k,D[a].q},ch);}}return "";}
string paidFour(B c,int f,Action o){map<int,B>d;for(int i:list_ids(c))d[reply(o.first,o.second,i)][i/64]|=1ull<<(i%64);string ch;for(auto [_,g]:d){if(nn(g)<2)continue;int a=one(g,f);if(a<0)return "";child(ch,g,node({D[a].k,D[a].q}));}return node(o,ch);}
int main(){loadHi();map<pair<B,int>,Action> ck;ifstream p("work/paid-cells.tsv");int F,n,ok,k;B c;string q;while(p>>F>>n>>hex>>c[0]>>c[1]>>c[2]>>dec>>ok){assert(nn(c)==n);if(ok){p>>k>>q;ck[{c,F}]={k,q};}else ck[{c,F}]={-1,""};}
 map<Action,int> ix;for(int w:{1,2,3,5})for(int a:cheap[w])ix[{D[a].k,D[a].q}]=a;ifstream f("work/roots.tsv");int w,t,j;ofstream result("work/tight.tsv"), missing("work/missing.tsv");while(f>>w>>k>>q>>t>>j>>n>>hex>>c[0]>>c[1]>>c[2]>>dec){if(t==2)continue;F=23^bit(w);int a=ix.at({k,q});if(t==1&&ck.at({c,F}).first<0)continue;bool blocked=false,unresolved=false;string ch;int proven=0;
 for(auto g:parts[a]){string s;auto it=ck.find({g,F});if(it!=ck.end()&&it->second.first>=0){s=paidFour(g,F,it->second);assert(!s.empty());}else s=cheapFour(g,F);
 if(s.empty()&&it!=ck.end()){blocked=true;result<<w<<" "<<k<<" "<<q<<" blocked "<<nn(g);for(auto v:g)result<<" "<<hex<<v;result<<dec<<"\n";break;}
 if(s.empty()){for(auto&o:hi){s=paidFour(g,F,{o.k,o.q});if(!s.empty())break;}}
 if(s.empty()||s.find('?')!=string::npos){missing<<F<<" "<<nn(g);for(auto z:g)missing<<" "<<hex<<z;missing<<dec<<endl;unresolved=true;continue;}proven+=nn(g);child(ch,g,s);}
 cout<<w<<" "<<k<<":"<<q<<" "<<(blocked?"blocked":unresolved?"unresolved":"FOUND")<<" witnessed "<<proven<<" exact last calls "<<exactCalls<<" unknown "<<unknowns.size()<<endl;if(!blocked){if(!unresolved){ofstream out("work/found-"+to_string(k)+"-"+q+".json");out<<node({k,q},ch)<<"\n";}result<<w<<" "<<k<<" "<<q<<" "<<(unresolved?"unresolved":"found")<<" "<<proven<<"\n";}}
 cout<<"local new paid exact cases";for(int v:statsLocal)cout<<" "<<v;cout<<" unknown "<<unknowns.size()<<endl;}
