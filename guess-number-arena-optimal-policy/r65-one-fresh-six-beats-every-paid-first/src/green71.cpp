#include "paidlib.hpp"
struct Half{string word;array<uint8_t,276> a;int n[2][10]{},ar=0,ub[10]{};};
struct Gscan{int c,s,l,st,lt;vector<Half>shorts;uint8_t digs[9][10][276]{};vector<int>opts[9];long long cnt=0,skip=0,scored=0,hi=0,shortRaw=0,longRaw=0,sur=0;int top=-1;string word;ofstream surv;map<int,long long>hist;
Gscan(int cc,string of):c(cc),surv(of){s=min(c,9-c);l=9-s;st=c<=4?0:c;lt=c<=4?c:0;for(int j=0;j<9;j++){bool x=false;for(int d=0;d<10;d++){bool nz=0;for(int i=0;i<276;i++)nz|=digs[j][d][i]=T[i].p[d]==j;if(nz||!x)opts[j].push_back(d);if(!nz)x=true;}}}
template<class Fun>void scan(int a,int len,int need,Fun cb){uint8_t ct[10][276]{};string w(len,'0');auto go=[&](auto&&self,int j)->void{if(j==len){Half h;h.word=w;for(int i=0;i<276;i++){int r=h.a[i]=ct[j][i];h.n[0][r]++;h.n[1][r]+=T[i].w==2;}for(int r=0;r<=len;r++)h.ar+=h.n[0][r]>0;if(h.ar<need)return;for(int k=1;k<=9-len+1;k++)for(int r=0;r<=len;r++)for(int t=0;t<2;t++)h.ub[k]+=packUb[t][k][h.n[t][r]];cb(h);return;}
 for(int d:opts[a+j]){auto*p=digs[a+j][d];uint8_t mx=0;for(int i=0;i<276;i++){ct[j+1][i]=ct[j][i]+p[i];mx=max(mx,ct[j+1][i]);}if(mx+len-j-1<need-1)continue;w[j]=48+d;self(self,j+1);}};go(go,0);}
void run(){set<array<uint8_t,276>>ss;scan(st,s,1,[&](Half&h){shortRaw++;if(h.ub[l+1]>=1071&&ss.insert(h.a).second)shorts.push_back(h);});cerr<<"cut "<<c<<" short "<<shortRaw<<" kept "<<shorts.size()<<endl;
 int mx=0;for(auto&h:shorts)mx=max(mx,h.ar);if(!mx){cout<<c<<" none by short marginal\n";return;}
 scan(lt,l,(11/mx)+1,[&](Half&h){longRaw++;if(h.ub[mx]<1071)return;cnt++;for(auto&e:shorts){if(h.ar*e.ar<=11||h.ub[e.ar]<1071||e.ub[h.ar]<1071)continue;scored++;int g[2][100]{},m=0,en[100];for(int i=0;i<276;i++){int a=e.a[i]*10+h.a[i];if(!g[0][a]++)en[m++]=a;g[1][a]+=T[i].w==2;}if(m<=11)continue;hi++;int u=0;for(int j=0;j<m;j++){int a=en[j];for(int t=0;t<2;t++)u+=Ucap[t][5][126][g[t][a]];}hist[u]++;if(u>=1071){sur++;surv<<c<<" "<<(c<=4?e.word+h.word:h.word+e.word)<<" "<<u<<"\n";}if(u>top)top=u,word=(c<=4?e.word+h.word:h.word+e.word);}});
 cout<<"cut "<<c<<" short "<<shortRaw<<" unique-live "<<shorts.size()<<" long-arity "<<longRaw<<" long-live "<<cnt<<" tested "<<scored<<" actual-arity12 "<<hi<<" max "<<top<<" arg "<<word<<" ge1071 "<<sur<<" omitted-at-most 1070\n";for(auto[v,n]:hist)cout<<"H "<<v<<" "<<n<<"\n";}
};
int main(int ac,char**av){start();Gscan t(atoi(av[1]),av[2]);t.run();}
