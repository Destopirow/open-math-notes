#include<bits/stdc++.h>
using namespace std;using U=uint32_t;using S=string;using V=vector<U>;
const int wt[]={362880,40320,5040,720,120,24,6,2,1,1},caparity[]={0,2,4,6,9,12,16,20,25,30};
vector<S>C;vector<array<int,10>>pos;vector<int>w;int n,m,W;bool full;vector<V>P[3];unordered_map<U,pair<int,int>>ms;unordered_map<uint64_t,int>memo;
pair<int,int>mass(U s){auto it=ms.find(s);if(it!=ms.end())return it->second;int a=0,h=0;while(s){int i=__builtin_ctz(s);a+=w[i];h=max(h,w[i]);s&=s-1;}return {a,h};}
int cap(int b,int K){vector<int>x=w;sort(x.rbegin(),x.rend());if(n<=K)return b*W;int t=accumulate(x.begin(),x.begin()+K,0);return(b-1)*W+max(t-x[K-1],(b+1)*t-b*W);}
int stop(U x,int b){auto [s,h]=mass(x);return max(0,(b+1)*h-s);}
int sub(U x,int b,int mask){if(b<=1)return stop(x,b);uint64_t k=(uint64_t(x)<<5)|(b<<3)|mask;auto hit=memo.find(k);if(hit!=memo.end())return hit->second;auto [s,h]=mass(x);int v=stop(x,b),ceil=max(v,(b-1)*s);if(!full&&(mask&4))return ceil;if(b==3)v=max(v,s);if(v>=ceil)return ceil;
for(int g=0;g<3;g++)if(mask>>g&1)for(auto &p:P[g]){int t=0;bool nontriv=false;for(U c:p){U y=c&x;if(!y)continue;if(y==x){t=0;break;}nontriv=true;t+=sub(y,b-1,mask^(1<<g));}if(nontriv)v=max(v,t);if(v>=ceil){memo[k]=ceil;return ceil;}}
memo[k]=v;return v;}
int obs(const S&q,int op,int cut,int i){auto&p=pos[i];auto&t=C[i];int z=0;if(op==0){int a=0,b=0;for(int j=0;j<(int)q.size()&&j<(int)t.size();j++)if(q[j]==t[j]){if(j<cut)a++;else b++;}return 10*a+b;}
if(op==1){for(char d:q)z+=p[d-'0']>=0;return z;}if(op==2){int dp[10]={};int k=0;for(char d:q){int a=p[d-'0'];if(a>=0){int j=lower_bound(dp,dp+k,a)-dp;dp[j]=a;if(j==k)k++;}}return k;}
int r=0,run[9]={};for(int j=1;j<=(int)q.size();j++){if(j<(int)q.size()&&p[q[j-1]-'0']>=0&&p[q[j]-'0']==p[q[j-1]-'0']+1)r++;else if(r){run[r]++;r=0;}}for(int j=1;j<9;j++)z=z*9+run[j];return z;}
void gen(int g,int k){set<V>seen;S q(k,'0');function<void(int)>rec=[&](int a){if(a<k){for(char d='0';d<='9';d++){q[a]=d;rec(a+1);}return;}auto add=[&](int op,int cut){map<int,U>cells;for(int i=0;i<n;i++)cells[obs(q,op,cut,i)]|=U(1)<<i;V p;for(auto [z,x]:cells)p.push_back(x);if(p.size()<2)return;sort(p.begin(),p.end());seen.insert(p);};for(int op=1;op<=3;op++)add(op,0);if(k==1)add(0,0);else for(int j=1;j<k;j++)add(0,j);};rec(0);P[g]=vector<V>(seen.begin(),seen.end());}
int main(){ios::sync_with_stdio(false);cin.tie(nullptr);int j,old,hi;long count=0,part=0,states=0;while(cin>>j>>m>>n>>old>>hi){C.resize(n);w.resize(n);pos.resize(n);W=0;for(int i=0;i<n;i++){cin>>C[i];w[i]=wt[C[i].size()];W+=w[i];pos[i].fill(-1);for(int k=0;k<(int)C[i].size();k++)pos[i][C[i][k]-'0']=k;}
U x=(U(1)<<n)-1;int root=max({stop(x,4),cap(3,caparity[m]),cap(2,30)});int v=root;full=m==3||(m==4&&n<=9);
 if(hi<root){if(!full){cerr<<"unsupported "<<j<<endl;return 1;}ms.clear();memo.clear();for(auto &p:P)p.clear();gen(0,1);gen(1,2);gen(2,m);v=max(stop(x,4),cap(2,30));for(int g=0;g<3;g++){for(auto&p:P[g]){int z=0;for(U y:p)z+=sub(y,3,7^(1<<g));v=max(v,z);if(v>=root)break;}if(v>=root)break;}v=min(v,root);for(auto &p:P)part+=p.size();states+=memo.size();}
 if(v>hi){cerr<<"FAIL "<<j<<" "<<m<<" "<<n<<" "<<v<<" > "<<hi<<endl;return 2;}cout<<j<<" "<<v<<" "<<hi<<"\n";++count;if(count%100==0)cerr<<count<<" states "<<states<<" partition "<<part<<endl;
}cerr<<"PASS "<<count<<" states "<<states<<" partition "<<part<<endl;}
