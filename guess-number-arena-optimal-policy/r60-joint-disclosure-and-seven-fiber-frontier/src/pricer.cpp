#define main auxiliary_main
#include "base.cpp"
#undef main
struct F{vector<Tgt>T;string id;int n,h=0,H[6][150]{};vector<vector<pair<int,int>>>bank[6];unordered_set<string>seen[6];int cnt[1024]{},heavy[1024]{},lst[140];void put(int k,string const&s){Q q(k,s);int a=0;for(auto&t:T){int y=obs(q,t);if(cnt[y]++==0)lst[a++]=y;heavy[y]+=t.w==2;}vector<pair<int,int>> g;for(int j=0;j<a;j++){int y=lst[j];g.push_back({cnt[y],heavy[y]});cnt[y]=heavy[y]=0;}sort(g.rbegin(),g.rend());string sig;for(auto [c,h]:g){sig+=char(c);sig+=char(h);}int w=s.size();if(!seen[w].insert(sig).second)return;bank[w].push_back(g);int pre[150]{};for(int i=0;i<a;i++)pre[i+1]=pre[i]+g[i].first;for(int m=1;m<=n;m++)for(int j=min(m,a);j>H[w][m];j--)if(m<=j+pre[a-j]){H[w][m]=j;break;}}
 void gen(){for(int w=1;w<=5;w++){string s(w,'0');function<void(int)>go=[&](int p){if(p<w){for(int d='0';d<='9';d++){s[p]=d;go(p+1);}return;}for(int c=w==1?0:1;c<w;c++)put(128+c,s);if(is_sorted(s.begin(),s.end()))put(137,s);put(138,s);put(139,s);};go(0);}}
 int V3(int n,int h,int ex){int W=n+h,H0=max(0,4*(1+!!h)-W);if(n==1)return 3*W;int s=0;for(int w=1;w<=5;w++)if(w!=ex)s=max(s,H[w][n]);return max(H0,W+s+min(s,h));}
 void go(ostream&o){int W=n+h,H0=max(0,5*(1+!!h)-W);if(n==1){o<<id<<" "<<n<<" "<<h<<" "<<4*W<<" "<<-1<<" "<<-1<<endl;return;}gen();int s=min(n,n<=30?n:29);int paid=W+s+min(s,h),fresh=0;for(int w=1;w<=5;w++)for(auto&g:bank[w]){int val=0;for(auto [sz,h]:g)val+=V3(sz,h,w);fresh=max(fresh,val);}o<<id<<" "<<n<<" "<<h<<" "<<max({H0,paid,fresh})<<" "<<paid<<" "<<fresh<<endl;}
};
int main(int ac,char**av){ifstream f(av[1]);ofstream o(av[2]);string id,t;int n;while(f>>id>>n){F z;z.id=id;z.n=n;for(int j=0;j<n;j++){f>>t;z.T.emplace_back(t);z.h+=t.size()==7;}z.go(o);}return 0;}
