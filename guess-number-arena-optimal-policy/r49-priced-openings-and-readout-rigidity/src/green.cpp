#include <bits/stdc++.h>
using namespace std;using I=long long;struct Name{string t;int wt,y;};vector<Name>S;int ix[90];int lb[9][9][11][11];int N,H,ds[9]; 
int main(int ac,char**av){int limit=atoi(av[1]);string t;int h,y;while(cin>>t>>h>>y){t.resize(9,':');S.push_back({t,h,y});}N=S.size(); 
// Genie reveals every character outside the two chosen positions and both match bits inside.
// Receivers may also see the exact length; padding is sentinel. Grouping the complement works without it.
for(int i=0;i<9;i++)for(int j=i+1;j<9;j++){
 map<string,int> keys;vector<vector<int>> groups;for(int k=0;k<N;k++){auto s=S[k].t;s[i]=s[j]='x';int g=keys.emplace(s,keys.size()).first->second;if(g>=groups.size())groups.resize(g+1);groups[g].push_back(k);}
 for(auto&g:groups){if(g.size()<2)continue;bool mixed=false;for(int k:g)mixed|=S[k].y!=S[g[0]].y;if(!mixed)continue;
 for(int a=0;a<=10;a++)for(int b=0;b<=10;b++){int cnt[4][42]{},mass=0,top[4]{};for(int k:g){auto&v=S[k];int r=2*(a<10&&v.t[i]=='0'+a)+(b<10&&v.t[j]=='0'+b);cnt[r][v.y]+=v.wt;top[r]=max(top[r],cnt[r][v.y]);mass+=v.wt;}lb[i][j][a][b]+=mass-accumulate(top,top+4,0);}}}
for(int w=1;w<=(ac>2?atoi(av[2]):9);w++){long long total=0,passed=0,words=0,good=0;vector<int>o;for(int i=0;i<9;i++)if(i>=w)o.push_back(i);
 // Chosen order so restrictive position pairs are checked first; has no effect on membership.
 for(int i:{0,1,2,3,4,5,6,7,8})if(i<w)o.push_back(i);
 vector<vector<vector<int>>> mixg(w+1);for(int k=1;k<=w;k++){map<string,vector<int>> g;for(int n=0;n<N;n++)g[S[n].t.substr(k,w-k)].push_back(n);for(auto&[a,v]:g){bool mixed=false;for(int n:v)mixed|=S[n].y!=S[v[0]].y;if(mixed)mixg[k].push_back(v);}sort(mixg[k].begin(),mixg[k].end(),[](auto&a,auto&b){return a.size()>b.size();});}
 int d[9]{};auto check=[&](int k){ static int f[512][42],mx[512],last[512],tick;int err=0;
 for(auto&g:mixg[k]){tick++;for(int n:g){int a=0;for(int i=0;i<k;i++)a|=(S[n].t[i]=='0'+d[i])<<i;if(last[a]!=tick){last[a]=tick;mx[a]=0;memset(f[a],0,sizeof(f[a]));}int t=(f[a][S[n].y]+=S[n].wt);int newm=max(t,mx[a]);err+=S[n].wt-(newm-mx[a]);mx[a]=newm;if(err>limit)return false;}}return true;};map<int,int> hist;vector<tuple<int,int,string,int>>best;
 auto rec=[&](auto&&self,int p)->void{if(p==9){words++;string q;for(int i=0;i<w;i++)q+=char('0'+d[i]);for(int c=w==1?0:1;c<w;c++){passed++;int f[90][42]{},best0[90]{},ranks[90]{},m=0;for(auto&v:S){int A=0,B=0;for(int i=0;i<w;i++)if(v.t[i]=='0'+d[i]){if(i<c)A++;else B++;}int r=10*A+B;if(!best0[r])m++;f[r][v.y]+=v.wt;best0[r]=max(best0[r],f[r][v.y]);}int e=7632-accumulate(best0,best0+90,0);if(e<=limit){hist[e]++;good++;best.emplace_back(e,c,q,m);}}
 return;}int j=o[p];for(int a=j>=w?10:0;a<=(j>=w?10:9);a++){bool ok=true;for(int z=0;z<p;z++){int i=o[z];if((i<j?lb[i][j][d[i]][a]:lb[j][i][a][d[i]])>limit){ok=false;break;}}if(ok){d[j]=a;if(j>=w||j<3||check(j+1))self(self,p+1);}}};rec(rec,0);sort(best.begin(),best.end());cout<<"width "<<w<<" survivors "<<words<<" cutCandidates "<<passed<<" hits "<<good<<'\n';for(auto [e,c,q,rank]:best)cout<<"hit "<<w<<' '<<e<<' '<<c<<' '<<q<<' '<<rank<<'\n';cerr<<"width "<<w<<" "<<words<<" "<<good<<endl;}}
