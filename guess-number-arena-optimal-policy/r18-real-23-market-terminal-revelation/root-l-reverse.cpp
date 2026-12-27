#include <bits/stdc++.h>
using namespace std;
struct Job {int i,n,floor,cap,expected;vector<string> names;};
int lcs(const string&a,const string&b){int d[11]{};for(char x:a){int prior=0;for(int j=1;j<=int(b.size());++j){int old=d[j];d[j]=max({old,d[j-1],prior+(x==b[j-1])});prior=old;}}return d[b.size()];}
int main(){vector<Job> jobs;int id,n,f,c,e;while(cin>>id>>n>>f>>c>>e){Job j{id,n,f,c,e,{}};for(int i=0;i<n;i++){string x;cin>>x;j.names.push_back(x);}jobs.push_back(j);}
#pragma omp parallel for schedule(dynamic)
for(int h=0;h<(int)jobs.size();h++){auto j=jobs[h];int n=j.n;vector<int> wt(n),order(n);int d[32][32]{},D=0;for(int i=0;i<n;i++){wt[i]=1;for(int t=2;t<=9-(int)j.names[i].size();t++)wt[i]*=t;order[i]=i;for(int k=0;k<n;k++)D=max(D,d[i][k]=j.names[i].size()-lcs(j.names[i],j.names[k]));}sort(order.begin(),order.end(),[&](int a,int b){return wt[a]>wt[b];});int span=0;for(int t=0;t<min(n,D+1);t++)span+=wt[order[t]];int best=j.floor;long long nodes=0;int sel[11]{},lev[11]{};
 // Traverse winner labels from greatest to least, normalized greatest to zero. For speed, levels are stored as nonnegative distances below zero.
 auto visit=[&](auto&&self,uint32_t used,int k,int last,uint32_t labels,int sum)->void{
 ++nodes;int more=D-last,top=sum;for(int i:order)if(!(used>>i&1)&&more>0){top+=wt[i];--more;}if(top<=best)return;
 if(k&&sum>best){int toll=0;for(int t=0;t<n;t++)if(!(used>>t&1)){int lo=-10,hi=10;for(int a=0;a<k;a++){lo=max(lo,lev[a]-d[t][sel[a]]);hi=min(hi,lev[a]+d[sel[a]][t]);}if(lo>hi)return;
 bool forced=lo>=0&&hi<=D;for(int y=lo;forced&&y<=hi;y++)if(!(labels>>y&1))forced=false;if(forced)toll+=wt[t];}best=max(best,sum-toll);if(best>=j.cap)return;}
 for(int y=k?last+1:0;y<=(k?D:0);y++)for(int a:order)if(!(used>>a&1)){bool ok=true;for(int p=0;p<k;p++)if(y-lev[p]>d[sel[p]][a])ok=false;if(!ok)continue;sel[k]=a;lev[k]=y;self(self,used|1u<<a,k+1,y,labels|1u<<y,sum+wt[a]);if(best>=j.cap)return;}
 };
 if(span<=j.floor)best=span;else if(j.floor<j.cap)visit(visit,0,0,-1,0,0);best=min(best,j.cap);
 #pragma omp critical
 cout<<j.i<<' '<<j.floor<<' '<<j.cap<<' '<<j.expected<<' '<<best<<' '<<nodes<<' '<<(best==j.expected?"PASS":"FAIL")<<endl;
}
}
