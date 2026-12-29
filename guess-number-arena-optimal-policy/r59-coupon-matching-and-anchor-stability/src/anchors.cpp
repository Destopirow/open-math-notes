#define main old_driver
#include "caps/portfolio.cpp"
#undef main
int main(int ac,char**av){ifstream f(av[1]);vector<Tgt>T;string t;while(f>>t)T.emplace_back(t);assert(T.size()==231);vector<int>a;vector<int>ord;
 for(int i=0;i<231;i++){int u=obs(Q(130,"6082"),T[i]);a.push_back(u==0?0:u==1?1:u==10?2:-1);if(a[i]>=0)ord.push_back(i);}
 for(int i=0;i<231;i++)if(a[i]<0)ord.push_back(i);assert(ord.size()==231);map<pair<int,vector<int>>,int>seen;for(int w=1,p=10;w<=5;w++,p*=10)for(int z=0;z<p;z++){string q=to_string(z);q=string(w-q.size(),'0')+q;vector<int>m={137,138,139};for(int j=w==1?0:1;j<w;j++)m.push_back(128+j);
 for(int k:m){Q x(k,q);int v[3]={-1,-1,-1};bool ok=true;vector<int>labels(231);
 for(int i:ord){int y=obs(x,T[i]);labels[i]=y;if(a[i]>=0){if(v[a[i]]<0)v[a[i]]=y;if(v[a[i]]!=y){ok=false;break;}}else if(y==v[0]||y==v[1]||y==v[2]){ok=false;break;}}
 if(!ok||v[0]==v[1]||v[0]==v[2]||v[1]==v[2])continue;map<int,int>mp;for(auto&x:labels)x=mp.emplace(x,mp.size()).first->second;auto[it,added]=seen.emplace(make_pair(w,labels),seen.size());cout<<w<<" "<<k<<" "<<q<<" "<<mp.size()<<" "<<it->second<<" "<<added<<'\n';}}}
