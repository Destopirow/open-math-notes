#define main aux
#include "base.cpp"
#undef main
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string ad,t,old;int b,M,v,k,n;while(f>>ad>>b>>M>>v>>k>>old>>n){vector<Tgt>T;vector<int>yy;for(int i=0;i<n;i++){f>>t;T.emplace_back(t);yy.push_back(obs(Q(k,old),T.back()));}if(ad!="r.4.1")continue;set<string>seen;int raw=0;
 for(int z=0;z<10000;z++){string w=to_string(z);w=string(4-w.size(),'0')+w;for(int l:{129,130,131,137,138,139}){Q a(l,w);int labels[3]={-1,-1,-1},q[250];bool good=true;map<int,int>h;string code;
 for(int i=0;i<n;i++){q[i]=obs(a,T[i]);int j=yy[i]==0?0:yy[i]==1?1:yy[i]==10?2:-1;if(j>=0){if(labels[j]<0)labels[j]=q[i];else if(q[i]!=labels[j]){good=false;break;}}}
 if(!good||labels[0]==labels[1]||labels[1]==labels[2]||labels[0]==labels[2])continue;for(int i=0;i<n;i++){if(yy[i]!=0&&yy[i]!=1&&yy[i]!=10&&(q[i]==labels[0]||q[i]==labels[1]||q[i]==labels[2])){good=false;break;}code+=char(h.emplace(q[i],h.size()).first->second);}
 if(good){raw++;if(seen.insert(code).second)o<<l<<" "<<w<<" "<<h.size()<<endl;}
 }}cerr<<ad<<" anchor raw "<<raw<<" distinct "<<seen.size()<<endl;}return 0;}
