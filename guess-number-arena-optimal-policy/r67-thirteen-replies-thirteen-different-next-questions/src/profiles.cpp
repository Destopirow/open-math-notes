#include "arena.hpp"
struct MB:Board{
 using Board::Board;map<vector<M>,int>grades[6];
 vector<M> partition(int k,const string&q){int lab[40],m=0;M mask[40]={};for(int j=0;j<n;j++){int r=label(k,q,pos[j]),i=0;while(i<m&&lab[i]!=r)i++;if(i==m)lab[m++]=r;mask[i]|=M(1)<<j;}sort(mask,mask+m);return vector<M>(mask,mask+m);}
 int slack(int k,const string&q){auto key=partition(k,q);if(grp>=7){int n=0;for(M z:key)if(cnt(z)>1)n+=cnt(z);return n;}auto &mp=grades[q.size()];auto it=mp.find(key);return it==mp.end()?5:it->second;}
};
int main(){vector<MB>B;int val[]={131,119,56,90,79,83,52};for(int i=0;i<11;i++){B.emplace_back(i);if(i<7){ifstream f("work/proof"+to_string(i));assert(f.good());string l;while(getline(f,l)){stringstream io(l);string tag,s;int k,u;io>>tag;if(tag!="possible")continue;io>>k>>s>>u;auto &b=B.back();assert(b.grades[s.size()].emplace(b.partition(k,s),val[i]-u).second);}}}
 map<string,pair<int,string>>rep;map<string,int>counts;int optimal[13]{},near[11]{};map<int,int>support;
 for(int w=1;w<=5;w++){int N=1;for(int j=0;j<w;j++)N*=10;for(int i=0;i<N;i++){string s=to_string(i);s=string(w-s.size(),'0')+s;auto go=[&](int k){string d;int mask=0;for(auto&b:B){int x=b.slack(k,s);d+=char('0'+x);if(x<=1)near[b.grp]++;if(x==0)mask|=1<<b.grp;}
 bool old0=k==139&&s=="58340",old1=k==130&&s=="4047";if(old0)mask|=1<<11;if(old1)mask|=1<<12;for(int g=0;g<13;g++)optimal[g]+=(mask>>g)&1;support[mask]++;
 if(old0||old1)cout<<"reserved "<<d<<" "<<k<<" "<<s<<"\n";if(!counts[d]++)rep[d]={k,s};};for(int c=w==1?0:1;c<w;c++)go(128+c);for(int k=137;k<=139;k++)go(k);}}
 for(auto [d,n]:counts){auto [k,s]=rep[d];cout<<"profile "<<d<<" "<<n<<" "<<k<<" "<<s<<"\n";}cout<<"relaxed 55555544444\n";for(auto [m,n]:support)cout<<"support "<<m<<" "<<n<<"\n";}
