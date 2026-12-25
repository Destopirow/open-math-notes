#include <bits/stdc++.h>
#include <omp.h>
using namespace std;
struct Group{int idx,n,m,old,W,val,upper,ru;vector<string>C;};
int wt[10]={362880,40320,5040,720,120,24,6,2,1,1},shape[256],SH,coarseR[8][10],suffixPal[5][10][10][16];
vector<int> pattern(int x){vector<int> r;for(int j=0;j<8;){if(!(x>>j&1)){j++;continue;}int k=j;while(k<8&&(x>>k&1))k++;r.push_back(k-j);j=k;}sort(r.begin(),r.end());return r;}
bool feasibleMask(int k,int initial,int m,int len){
 // k is the one absent state; a hit requires two in-target consecutive positions.
 unsigned states=initial<0?(1u<<(k+1))-1:1u<<initial;
 for(int i=0;i<len;i++){unsigned next=0;for(int a=0;a<=k;a++)if(states>>a&1){unsigned hits=(a+1<k)?1u<<(a+1):0;next|=(m>>i&1)?hits:(((1u<<(k+1))-1)^hits);}states=next;if(!states)return false;}return true;
}
void init(){map<vector<int>,int>M;for(int x=0;x<256;x++){auto r=pattern(x);if(!M.count(r))M[r]=M.size();shape[x]=M[r];}SH=M.size();if(SH!=30)abort();
for(int p=1;p<8;p++)for(int k=0;k<10;k++){int labels=0;for(int x=0;x<256;x++){int low=(1<<p)-1,hi=255^low;if((x&low)==low||(x&hi)==hi)continue;if(feasibleMask(k,-1,x,8))labels|=1<<shape[x];}coarseR[p][k]=__builtin_popcount((unsigned)labels);}
for(int p=1;p<=4;p++)for(int k=0;k<10;k++)for(int j=0;j<=k;j++)for(int pre=0;pre<(1<<p);pre++){int labels=0;for(int post=0;post<((1<<(8-p))-1);post++)if(feasibleMask(k,j,post,8-p))labels|=1<<shape[pre|(post<<p)];suffixPal[p][k][j][pre]=labels;}
}
int nestedCap(const vector<int>&lengths,int W,const array<int,10>&palette){int a=0,b=0,M=0,N=0,cap=palette[lengths.back()];for(int k:lengths){if(a<palette[k]){a++;M+=wt[k];}if(b<min(palette[k],cap-1)){b++;N+=wt[k];}}return max({0,2*M-W,N});}
int globalCap(const vector<int>&lengths,int W,int k){array<int,10> p; p.fill(k);return nestedCap(lengths,W,p);}
struct Cuts{int R,G,Y,L;};
Cuts getCuts(const Group&g,const vector<int>&lengths){int r=0,G=0,Y,L;array<int,10> pal;
for(int split=1;split<8;split++){for(int k=0;k<10;k++)pal[k]=coarseR[split][k];r=max(r,nestedCap(lengths,g.W,pal));}
bool varying[9]={};for(int j=0;j<9;j++)for(auto &s:g.C){char x=j<(int)s.size()?s[j]:'-',y=j<(int)g.C[0].size()?g.C[0][j]:'-';varying[j]|=x!=y;}
for(int cut=1;cut<9;cut++){int A=0,B=0;for(int j=0;j<9;j++)if(varying[j])(j<cut?A:B)++;
for(int miss=0;miss<2;miss++){if((miss==0?A:B)==0)continue;
for(int k=0;k<10;k++){int a=0,b=0;for(int j=0;j<min(k,9);j++)if(varying[j])(j<cut?a:b)++;pal[k]=(1+min(a,A-(miss==0)))*(1+min(b,B-(miss==1)));}G=max(G,nestedCap(lengths,g.W,pal));}}
set<string>supports;for(auto s:g.C){sort(s.begin(),s.end());supports.insert(s);}pal.fill(min(10,(int)supports.size()));Y=nestedCap(lengths,g.W,pal);
for(int k=0;k<10;k++)pal[k]=k+1;L=nestedCap(lengths,g.W,pal);
return {r,G,Y,L};}
struct Matching{vector<int>owner;vector<unsigned>choices;unsigned visited;Matching(vector<unsigned>a):owner(30,-1),choices(a){}bool place(int i){for(unsigned bits=choices[i]&~visited;bits;bits&=bits-1){int l=__builtin_ctz(bits);unsigned bit=1u<<l;if(visited&bit)continue;visited|=bit;if(owner[l]<0||place(owner[l])){owner[l]=i;return true;}}return false;}};
int matchBound(vector<unsigned> p,const vector<int>&weights,int W){Matching M(p);unsigned U=0;for(auto x:p)U|=x;int a=0,v=0,last=0;for(int i=0;i<(int)weights.size();i++){M.visited=0;if(M.place(i)){a++;v+=weights[i];last=weights[i];}}return max({0,2*v-W,v-(a==__builtin_popcount(U)?last:0)});}
pair<int,long> complement(const Group&g,int cutoff){vector<string>C=g.C;sort(C.begin(),C.end(),[](auto&a,auto&b){return a.size()<b.size();});int n=C.size(),best=0;long count=0;vector<int>w(n);for(int i=0;i<n;i++)w[i]=wt[C[i].size()];
for(int orient=0;orient<2;orient++){if(orient)for(auto&s:C)reverse(s.begin(),s.end());vector<set<string>> D(6);for(int d=0;d<10;d++)D[1].insert(to_string(d));vector<array<int,10>> positions(n);for(int i=0;i<n;i++){auto &s=C[i];positions[i].fill(s.size());for(int j=0;j<(int)s.size();j++)positions[i][s[j]-'0']=j;for(int len=2;len<=5;len++)for(int j=0;j+len<=(int)s.size();j++)D[len].insert(s.substr(j,len));}
for(int p=1;p<=4;p++)for(auto &a:D[p])for(int d=0;d<10;d++){string q=a+char('0'+d);if(D[p+1].count(q))continue;vector<unsigned> masks(n);for(int i=0;i<n;i++){int k=C[i].size(),pre=0;for(int j=0;j<p;j++){int x=positions[i][q[j]-'0'],y=positions[i][q[j+1]-'0'];if(x+1==y&&y<k)pre|=1<<j;}if(pre==(1<<p)-1)abort();masks[i]=suffixPal[p][k][positions[i][d]][pre];}
count++;best=max(best,matchBound(masks,w,g.W));if(best>=cutoff)return {cutoff,count};}}
return {best,count};}
int main(){init();ifstream f("groups.txt");vector<Group>G;Group g;while(f>>g.idx>>g.n>>g.m>>g.old>>g.W>>g.val>>g.upper>>g.ru){g.C.resize(g.n);for(auto&x:g.C)f>>x;G.push_back(g);}vector<array<long,5>> O(G.size());atomic<int>bad=0,done=0;
#pragma omp parallel for schedule(dynamic,1)
for(int i=0;i<(int)G.size();i++){auto &g=G[i];vector<int>len;for(auto&s:g.C)len.push_back(s.size());sort(len.begin(),len.end());Cuts c=getCuts(g,len);int r=c.R;long count=0;if(r>max({g.old,c.G,c.Y,c.L}))tie(r,count)=complement(g,r);int final=max({g.val,c.G,c.Y,c.L,r});O[i]={r,final,count,max(g.val,globalCap(len,g.W,30)),max(g.val,globalCap(len,g.W,25))};
if(r!=g.ru||final!=g.upper){bad++;
#pragma omp critical
cerr<<"MISMATCH "<<g.idx<<" R "<<r<<" vs "<<g.ru<<" final "<<final<<" vs "<<g.upper<<" cuts "<<c.R<<","<<c.G<<","<<c.Y<<","<<c.L<<"\n";}
int d=++done;if(d%200==0){
#pragma omp critical
cerr<<"done "<<d<<"\n";
}}
long long total=0,upper=0,u30=0,u25=0;ofstream out("envelope-results.tsv");for(int i=0;i<(int)G.size();i++){auto [r,u,c,x,y]=O[i];out<<G[i].idx<<" "<<r<<" "<<u<<" "<<c<<" "<<x<<" "<<y<<"\n";total+=c;upper+=u*G[i].m;u30+=x*G[i].m;u25+=y*G[i].m;}cout<<"groups "<<G.size()<<" prefixChecks "<<total<<" upper "<<upper<<" UB30 "<<u30<<" UB25 "<<u25<<" bad "<<bad<<"\n";return bad?1:0;}
