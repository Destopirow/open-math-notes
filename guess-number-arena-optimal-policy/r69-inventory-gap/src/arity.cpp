#include "arena.hpp"
// Only candidate widths 6--9. Never pad across widths.
struct X:Board{using Board::Board;int w,red,K,baseK,W,goal;vector<uint64_t>bits;int places[9];int msk[130],lab[130],rc[256];uint8_t gcode[9][512];int p10[10];vector<array<uint16_t,128>>pre[3];long long draws=0,nu=0;
void set(int p){draws++;auto &v=bits[p>>6];auto f=1ull<<(p&63);if(!(v&f)){v|=f;++nu;}}
void fill(int sum,int ix){if(ix==w){set(sum);return;}if(places[ix]<0){for(int d=0;d<=9;d++)fill(sum+d*p10[w-1-ix],ix+1);}else fill(sum+(places[ix]-48)*p10[w-1-ix],ix+1);}
void run(int mode,int width,int cap){red=mode;w=width;goal=cap;bits.assign((p10[w]+63)/64,0);draws=nu=0;W=mass(all);int heavyN=cnt(heavy);int col=goal+1;
 assert(col>=2);
 // Global maximum arity of words with at most r matched positions / edges on each name.
 int preCap=0;
 for(K=1;K<=(red?w-1:w)+1;K++){
 int ca=0;if(red){std::set<int>kinds;for(int m=0;m<1<<(w-1);m++)if(__builtin_popcount((unsigned)m)<K)kinds.insert(rc[m]);ca=kinds.size();}
 else{for(int c=1;c<w;c++){int ct=0;for(int a=0;a<=c;a++)for(int b=0;b<=w-c;b++)ct+=a+b<K;ca=max(ca,ct);}}
 if(ca>=col)break;preCap=ca;}
 K--;assert(K>=1); if(K>w-red){cout<<grp<<" "<<w<<" "<<red<<" algebraicArity "<<preCap<<" goal "<<goal<<"\n";return;}
 int lim=1<<(w-red);
 for(const string&t:T)for(int m=1;m<lim;m++)if(__builtin_popcount((unsigned)m)==K){
 std::fill(places,places+9,-1);
 if(!red){bool ok=1;for(int i=0;i<w;i++)if(m>>i&1){if(i>=t.size()){ok=0;break;}places[i]=t[i];}if(ok)fill(0,0);}
 else{vector<pair<int,int>>r;for(int i=0;i<w-1;)if(m>>i&1){int j=i;while(j<w-1&&(m>>j&1))j++;r.push_back({i,j-i+1});i=j;}else i++;
 auto rr=[&](auto&&self,int j)->void{if(j==r.size()){fill(0,0);return;}auto [off,len]=r[j];for(int a=0;a+len<=t.size();a++){for(int h=0;h<len;h++)places[off+h]=t[a+h];self(self,j+1);}};rr(rr,0);}
 }
 if(!red){for(int j=0;j<3;j++){pre[j].assign(1000,{});for(int a=0;a<1000;a++)for(int h=0;h<3;h++){int d=a/p10[2-h]%10,off=j*3+h;if(off>=w)continue;for(int i=0;i<n;i++)if(pos[i][d]==off)pre[j][a][i]|=1<<off;}}}
 int mx=0,acap=0;string ex="-";int bc=0;for(int i=0;i<bits.size();i++)for(uint64_t v=bits[i];v;v&=v-1){int j=64*i+__builtin_ctzll(v),u=j*p10[9-w];if(!red){auto&a=pre[0][u/1000000],&b=pre[1][u/1000%1000],&c=pre[2][u%1000];for(int h=0;h<n;h++)msk[h]=a[h]|b[h]|c[h];}else{int d[9];for(int h=w-1,jj=j;h>=0;h--){d[h]=jj%10;jj/=10;}for(int h=0;h<n;h++){int m=0;for(int t=1;t<w;t++){int x=pos[h][d[t-1]];m|=(x>=0&&pos[h][d[t]]==x+1)<<(t-1);}lab[h]=rc[m];}}
 for(int c=red?0:1;c<(red?1:w);c++){int l[64]{};int unit=0;for(int h=0;h<n;h++){int k=red?lab[h]:gcode[c][msk[h]],mass=1+int((heavy>>h)&1);if(l[k]==0){l[k]=mass;unit+=mass;}else if(l[k]>0){unit-=l[k];l[k]=-1;}}int rawarity=0;for(int i:l)rawarity+=bool(i);acap=max(acap,rawarity);if(unit>mx){mx=unit;bc=c;ex=to_string(j);ex=string(w-ex.size(),'0')+ex;}}}
 int lowMax=preCap>=n?W:preCap-1+min(preCap-1,heavyN);int cap2=max(acap,preCap);cout<<grp<<" "<<w<<" "<<red<<" thresholdColors "<<col<<" needHits "<<K<<" lowArity "<<preCap<<" draws "<<draws<<" words "<<nu<<" maxSingletonOnExceptions "<<mx<<" arg "<<bc<<" "<<ex<<" exceptionArity "<<acap<< " arityGuard "<<cap2<<"\n";assert(cap2<=goal);}
 void go(int goal){p10[0]=1;for(int i=1;i<=9;i++)p10[i]=10*p10[i-1];map<vector<int>,int>m;for(int i=0;i<256;i++){vector<int>r;int n=0;for(int j=0;j<=8;j++)if(i>>j&1)n++;else if(n)r.push_back(n),n=0;sort(r.begin(),r.end());rc[i]=m.emplace(r,m.size()).first->second;}for(int i=0;i<512;i++)for(int c=1;c<9;c++)gcode[c][i]=__builtin_popcount(i&((1<<c)-1))*(10-c)+__builtin_popcount(i>>c);
 for(int w=2;w<=9;w++)for(int r=0;r<2;r++)run(r,w,goal);}
};
int main(int ac,char**av){X x(13);vector<string> T;vector<array<int,10>> P;for(int i=0;i<x.n;i++)if(x.label(130,"840651",x.pos[i])==11){T.push_back(x.T[i]);P.push_back(x.pos[i]);}x.T=T;x.pos=P;x.n=T.size();x.all=(M(1)<<x.n)-1;x.heavy=0;for(int i=0;i<x.n;i++)if(T[i].size()==7)x.heavy|=M(1)<<i;assert(x.n==19&&cnt(x.heavy)==1);x.go(atoi(av[1]));}
