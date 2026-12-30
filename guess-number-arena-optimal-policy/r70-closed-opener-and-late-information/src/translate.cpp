#include "arena.hpp"
// All physical query acts on the twin posteriors in a COMMON target indexing.
// Canonical labels by first occurrence (actual names identify coordinates).
using Key=std::array<unsigned char,17>;
struct Pair{
 int w,q[9],lg[64],scratch[64],p[2][17][10],go[7][2][17]{},ye[7][2][17]{},edge[7][2][17]{},ls[7][2][17]{},rc[64],pairct=0,raw[4]{};
 std::map<Key,std::string> seen[2][4],u[2];std::set<std::string> win[2];Key want[2];long same[4]{}; 
 std::string word(){std::string s;for(int h=0;h<w;h++)s+=char(48+q[h]);return s;}
 Key label(int side,int k){int c=k-128;Key v;int a[64];fill(a,a+64,-1);int next=0;for(int i=0;i<17;i++){int t=k==137?ye[w][side][i]:k==138?__builtin_popcount((unsigned)ls[w][side][i]):k==139?rc[edge[w][side][i]]:__builtin_popcount((unsigned)(go[w][side][i]&((1<<c)-1)))*8+__builtin_popcount((unsigned)(go[w][side][i]>>c));if(a[t]<0)a[t]=next++;v[i]=a[t];}return v;}
 void record(int k){int m=k<137?0:k-136;auto x=label(0,k),y=label(1,k);same[m]+=x==y;raw[m]++;for(int j=0;j<2;j++){auto v=j==0?x:y;auto [it,new_]=seen[j][m].try_emplace(v);if(new_)it->second=to_string(k)+":"+word();if(w==6&&v==want[j])win[j].insert(to_string(k)+":"+word());}}
 void dfs(int t){if(t==w){for(int c=w==1?0:1;c<w;c++)record(128+c);record(137);record(138);record(139);return;}for(int d=0;d<=9;d++){q[t]=d;for(int s=0;s<2;s++)for(int j=0;j<17;j++){int v=p[s][j][d];go[t+1][s][j]=go[t][s][j]|((v==t)<<t);ye[t+1][s][j]=ye[t][s][j]+(v>=0);edge[t+1][s][j]=t?edge[t][s][j]|((p[s][j][q[t-1]]>=0&&v==p[s][j][q[t-1]]+1)<<(t-1)):0;unsigned a=ls[t][s][j]|(v>=0?1U<<v:0);ls[t+1][s][j]=a&~(a-((ls[t][s][j]<<1)|1));}dfs(t+1);}}
 std::string f(std::string t){swap(t[0],t[1]);for(char&c:t){if(c=='8')c='0';else if(c=='0')c='8';}return t;}
 void run(){map<vector<int>,int> m;for(int k=0;k<64;k++){vector<int>a;int e=0;for(int t=0;t<=6;t++){if(k>>t&1)e++;else if(e){a.push_back(e);e=0;}}sort(a.begin(),a.end());rc[k]=m.emplace(a,m.size()).first->second;}
 Board A(14),B(17);for(int j=0;j<17;j++){auto it=find(B.T.begin(),B.T.end(),f(A.T[j]));assert(it!=B.T.end());int l=it-B.T.begin();for(int d=0;d<10;d++)p[0][j][d]=A.pos[j][d],p[1][j][d]=B.pos[l][d];}
 for(int s=0;s<2;s++){string q=s?"583120":"503124";map<int,int>labels;for(int j=0;j<17;j++){auto v=A.pos[0];copy(p[s][j],p[s][j]+10,v.begin());want[s][j]=labels.emplace(A.label(139,q,v),labels.size()).first->second;}}assert(want[0]==want[1]);
 for(w=1;w<=6;w++){fill(raw,raw+4,0);fill(same,same+4,0);for(auto&s:seen)for(auto &x:s)x.clear();u[0].clear();u[1].clear();dfs(0);
 for(int k=0;k<4;k++){int both=0;for(auto&[x,q]:seen[0][k])both+=seen[1][k].count(x);cout<<"mode "<<w<<" "<<k<<" raw "<<raw[k]<<" sameLiteral "<<same[k]<<" classes "<<seen[0][k].size()<<" "<<seen[1][k].size()<<" sameMode "<<both<<endl;for(int s=0;s<2;s++)for(auto &[x,q]:seen[s][k])u[s].emplace(x,q);}
 int a=0;string qa="-",qb="-";for(auto &[x,q]:u[0])if(u[1].count(x))a++;else if(qa=="-")qa=q;for(auto &[x,q]:u[1])if(!u[0].count(x)&&qb=="-")qb=q;cout<<"width "<<w<<" full "<<u[0].size()<<" "<<u[1].size()<<" shared "<<a<<" firstNonshared "<<qa<<" "<<qb<<endl;
 }for(int s=0;s<2;s++){cout<<"optimalPhysics "<<s<<" "<<win[s].size();for(auto&q:win[s])cout<<" "<<q;cout<<endl;}for(auto&s:win[0])assert(!win[1].count(s));}
};int main(){Pair p;p.run();}
