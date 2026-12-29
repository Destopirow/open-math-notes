// Budget-aware envelope on an arbitrary named projection of the base posterior.
struct WE{S&s;int N,H,mask;using Mat=vector<V>;V rank[10],pi[10];map<pair<int,int>,Mat> cache;
WE(S&x):s(x),N(x.n),H(x.H.sz()),mask(1022^x.m){for(int w=1;w<=9;w++){pi[w].assign(N+1,0);for(auto&a:x.AQ[w]){V c;for(Z g:a.g)c.push_back(g.sz());sort(c.rbegin(),c.rend());int k=c.size();rank[w].resize(max(rank[w].size(),c.size()));for(int j=0;j<k;j++)rank[w][j]=max(rank[w][j],c[j]);V acc(1,0);for(int j:c)acc.push_back(acc.back()+j);for(int m=1;m<=N;m++){int h=min(k,m);while(h>pi[w][m]&&m>h+acc[k-h])--h;pi[w][m]=max(pi[w][m],h);}}}}
int term(int n,int h,int b){return n?max(0,(b+1)*(1+!!h)-n-h):0;}Mat init(int b){Mat a(N+1,V(H+1,-100000));a[0][0]=0;for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)a[n][h]=term(n,h,b);return a;}
Mat pack(Mat const&u,V const&caps){Mat z(N+1,V(H+1,-100000));z[0][0]=0;for(int cap:caps){Mat y=z;for(int a=0;a<=N;a++)for(int i=0;i<=min(a,H);i++)if(z[a][i]>=0){for(int b=1;b<=min(cap,N-a);b++)for(int j=0;j<=min(b,H-i);j++)y[a+b][i+j]=max(y[a+b][i+j],z[a][i]+u[b][j]);}z.swap(y);}return z;}
Mat&dp(int b,int m){auto key=make_pair(b,m);if(cache.count(key))return cache[key];Mat&v=cache[key];v=init(b);if(b<=1)return v;
if(b==2){for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)for(int w=1;w<=9;w++)if(m>>w&1){int ar=rank[w].size();v[n][h]=max(v[n][h],min({n+h,ar+h-(n>ar),pi[w][n]+h}));}return v;}
if(b==3){for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)v[n][h]=max(v[n][h],min(n+h,30+h-(n>30)));}else {auto p=pack(dp(b-2,m),V(30,N));for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)v[n][h]=max(v[n][h],p[n][h]);}
for(int w=1;w<=9;w++)if(m>>w&1){auto p=pack(dp(b-1,m&~(1<<w)),rank[w]);for(int n=1;n<=N;n++)for(int h=0;h<=min(n,H);h++)v[n][h]=max(v[n][h],p[n][h]);}return v;}
};
