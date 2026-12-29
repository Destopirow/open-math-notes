// Exact one-receipt pricing at residual states; remaining children get a one-coin perfect-or-hold upper.
// The cheap fresh widths are NOT relaxed at this root; an independent optimistic DP prices each of them separately.
#define main red_program
#include "red_sep.cpp"
#undef main
struct Late:Solver{
 int b,M,inc,W;string win;int kind=0,best,repeatUpper;array<int,N>wt;
 void assess(int k,const string*wl,const string*wr,const array<int,N>&lab){
  int m=0,loss=0,r=b-2,h[N],s[N],mx[N],pen[N];
  for(int j=0;j<n;j++){int i=0;while(i<m&&h[i]!=lab[j])i++;if(i==m){h[i]=lab[j];s[i]=wt[j];mx[i]=wt[j];pen[i]=0;m++;continue;}loss-=pen[i];s[i]+=wt[j];mx[i]=max(mx[i],wt[j]);pen[i]=min(s[i],(r+1)*(s[i]-mx[i]));loss+=pen[i];if(r*W-loss<=best)return;}
  int v=r*W-loss;if(v>best){best=v;kind=k;win=*wl+(wr?*wr:"");}
 }
 void greens(int w){vector<vector<char>>cols;for(int j=0;j<w;j++){set<int>seen;vector<char> c;for(int d=0;d<10;d++){int z=0;for(int i=0;i<n;i++)if(X[i].p[d]==j)z|=1<<i;if(seen.insert(z).second)c.push_back(48+d);}cols.push_back(c);}
 string q(w,'0');function<void(int)>rec=[&](int j){if(j<w){for(char a:cols[j]){q[j]=a;rec(j+1);}return;}for(int c=w==1?0:1;c<w;c++){array<int,N>v;for(int i=0;i<n;i++){v[i]=0;for(int j=0;j<w;j++)if(X[i].p[q[j]-48]==j)v[i]+=(j<c?10:1);}assess(128+c,&q,nullptr,v);}};rec(0);}
 void reds(int w){auto L=halves(w/2,true),R=halves(w-w/2,false);for(int u=0;u<10;u++)for(int v=0;v<10;v++){bool c[N];for(int i=0;i<n;i++)c[i]=X[i].p[u]>=0&&X[i].p[v]==X[i].p[u]+1;for(auto&l:L[u])for(auto&r:R[v]){array<int,N>x;for(int i=0;i<n;i++)x[i]=l.r[i]+r.r[i]+(c[i]?Cc[l.a[i]][r.a[i]]:0);assess(139,&l.word,&r.word,x);}}}
};
int main(int ac,char**av){pow10v[0]=1;for(int i=1;i<9;i++)pow10v[i]=10*pow10v[i-1];for(int i=1;i<=5;i++)for(int j=1;i+j<=9&&j<=5;j++)for(int x=1;x<=i;x++)for(int y=1;y<=j;y++)Cc[i][j]+=pow10v[x+y-2];
 ifstream f(av[1]);ofstream o(av[2]);string ad,head,t;while(f>>ad>>head){Late s;f>>s.b>>s.M>>s.inc>>s.n;s.W=0;assert(s.b>=3&&s.n>9&&s.n<=12);for(int i=0;i<s.n;i++){f>>t;s.X.emplace_back(t);s.W+=(s.wt[i]=1+(t.size()==7));}s.best=s.inc;
// Y has <=4 groups. LCS has <=9 (at least one common digit, or at most four different others).
// Any query of arity a<n incurs at least n-a+1 units vs perfect if balance after payment >=1.
 int arityUpper=(s.b-2)*s.W-(s.n-9+1);
 for(int w=2;w<=9;w++)if(s.M>>w&1){s.greens(w);s.reds(w);}
 o<<ad<<" "<<s.inc<<" "<<max(s.best,arityUpper)<<" "<<s.kind<<" "<<(s.win.size()?s.win:"-")<<" "<<arityUpper<<endl;}}
