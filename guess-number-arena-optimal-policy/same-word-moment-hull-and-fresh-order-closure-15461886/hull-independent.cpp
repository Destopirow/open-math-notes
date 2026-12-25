#include <bits/stdc++.h>
using namespace std; using ll=long long; const ll NEG=-(1LL<<55);
int wgt(string s){int w[]={362880,40320,5040,720,120,24,6,2,1,1};return w[s.size()];}
struct V{int d,m,q;};
int cost(int t,int b,int f,int n){return b?(t==0?0:n-f):(t==1?0:f);}
struct Case{
 vector<string>T;int n;int e[10][10]{},tri[10][10][10]{},maj[10][10]{};unordered_set<int> excluded;int type,need;ll a,c,cutoff;ll dp[9][11][10][9];long long branches=0;
 Case(vector<string>t):T(move(t)),n(T.size()){
 for(auto&s:T){for(int i=1;i<(int)s.size();i++)e[s[i-1]-'0'][s[i]-'0']++;for(int i=2;i<(int)s.size();i++)tri[s[i-2]-'0'][s[i-1]-'0'][s[i]-'0']++;
 for(int i=0;i+8<=(int)s.size();i++)for(char d='0';d<='9';d++){excluded.insert(stoi(s.substr(i,8)+d));excluded.insert(stoi(d+s.substr(i,8)));}
 for(int l=2;l<=7;l++)for(int i=0;i+l<=(int)s.size();i++)for(int j=0;j+9-l<=(int)s.size();j++)excluded.insert(stoi(s.substr(i,l)+s.substr(j,9-l)));
 }
 for(int x=0;x<10;x++)for(int y=0;y<10;y++)maj[x][y]=2*e[x][y]>n;}
 array<int,3> literal(int q,int t){int v[9];for(int i=8;i>=0;i--){v[i]=q%10;q/=10;}int b=0,D=0,M=0;for(int i=1;i<9;i++){int x=v[i-1],y=v[i],h=maj[x][y];b+=h;D+=cost(t,h,e[x][y],n);if(i>=2)M+=tri[v[i-2]][x][y];}return{b,D,M};}
 ll step(int x,int y,int z){return a*cost(type,maj[y][z],e[y][z],n)+(x==10?0:c*tri[x][y][z]);}
 bool search(int r,int x,int y,int b,ll val,int word){if(b<0||b>r||val+dp[r][x][y][b]<=cutoff)return false;if(!r)return !excluded.count(word);for(int z=0;z<10;z++){int k=maj[y][z];if(b>=k&&b-k<=r-1&&val+step(x,y,z)+dp[r-1][y][z][b-k]>cutoff){branches++;if(search(r-1,y,z,b-k,val+step(x,y,z),word*10+z))return true;}}return false;}
 bool above(int t,int b,ll A,ll C,ll limit){type=t;need=b;a=A;c=C;cutoff=limit;
 for(int x=0;x<=10;x++)for(int y=0;y<10;y++)for(int k=0;k<=b;k++)dp[0][x][y][k]=k?NEG:0;
 for(int r=1;r<=8;r++)for(int x=0;x<=10;x++)for(int y=0;y<10;y++)for(int k=0;k<=min(b,r);k++){ll v=NEG;for(int z=0;z<10;z++){int h=maj[y][z];if(k>=h&&k-h<=r-1)v=max(v,step(x,y,z)+dp[r-1][y][z][k-h]);}dp[r][x][y][k]=v;}
 for(int y=0;y<10;y++)if(dp[8][10][y][b]>cutoff&&search(8,10,y,b,0,y))return true;return false;}
};
int main(){int j,m,n,K,ex,hi,nt;long long counts=0,tiers=0,vertices=0,normals=0,branches=0,empty=0,exceptions=0;while(cin>>j>>m>>n>>K>>ex>>hi>>nt){vector<string>T(n);for(auto&s:T)cin>>s;
 Case all(T);if(all.excluded.size()!=(unsigned)ex){cerr<<"exception count "<<j<<" "<<all.excluded.size()<<" "<<ex<<endl;return 1;}exceptions+=ex;
 for(int u=0;u<nt;u++){int W,delta,N;cin>>W>>delta>>N;vector<string>C;for(auto&s:T)if(wgt(s)>=W)C.push_back(s);assert(C.size()==(unsigned)N);Case H(C);H.excluded=all.excluded;
 for(int l=0;l<27;l++){int ty,b,k;cin>>ty>>b>>k;vector<V>v(k);for(auto&x:v)cin>>x.d>>x.m>>x.q;
 for(int s=0;s<k;s++){auto x=v[s];if(H.excluded.count(x.q)||H.literal(x.q,ty)!=array<int,3>{b,x.d,x.m}||(s&&v[s-1].m>=x.m)){cerr<<"vertex "<<j<<" "<<u<<" "<<ty<<" "<<b<<endl;return 1;}vertices++;}
 auto test=[&](ll A,ll B,ll cap){normals++;if(H.above(ty,b,A,B,cap)){cerr<<"hull incomplete "<<j<<" "<<u<<" "<<ty<<" "<<b<<" "<<A<<" "<<B<<" "<<cap<<endl;exit(1);}};
 if(k==0){test(0,0,-1);empty++;continue;}
 test(1,-(8*N+1),v.front().d-(8LL*N+1)*v.front().m);test(1,8*N+1,v.back().d+(8LL*N+1)*v.back().m);
 for(int s=1;s<k;s++){auto x=v[s-1],y=v[s];ll A=y.m-x.m,B=x.d-y.d;if(s>=2){auto p=v[s-2];if((long long)(x.d-p.d)*(y.m-x.m)<=(long long)(y.d-x.d)*(x.m-p.m)){cerr<<"not strict hull "<<j<<endl;return 1;}}test(A,B,A*x.d+B*x.m);}
 }branches+=H.branches;tiers++;}
 counts++;if(counts%100==0)cerr<<counts<<" "<<normals<<" "<<branches<<endl;}
 cout<<counts<<" "<<tiers<<" "<<vertices<<" "<<normals<<" "<<empty<<" "<<branches<<" "<<exceptions<<endl;
}
