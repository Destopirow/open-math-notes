#include "bank.hpp"
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
#include <immintrin.h>
#endif
using U=unsigned long long;struct Hlf{U zero,one,two,near,front,back;string q;array<uint8_t,64>raw;};
int pc(unsigned long long x){return __builtin_popcountll(x);}using A=pair<int,string>;ofstream out;struct Ctx{
 int idx,F,n,W,h=7;V ids;B set0;U full,heavy=0;pair<int,string> opt={-1,""};string q;U pos[9][10]{};long long rjoins=0,lc=0;

 struct Req{int tag,md,lb,r,W,mn,mx;V us;};vector<Req>qs;int ar=13,mins=99;long long zeroL=0;string op;int label;
 void targets(){ifstream f("work/need-"+op+"-"+to_string(label)+".tsv");assert(f);int tag,md,lb,r;while(f>>tag>>md>>lb>>r){V us(n);int cost=0;for(int&v:us){f>>v;cost+=v;}int mn=*min_element(us.begin(),us.end()),mx=*max_element(us.begin(),us.end());Req z{tag,md,lb,r,cost,mn,mx,us};qs.push_back(z);ar=min(ar,r);sort(us.rbegin(),us.rend());int v=cost+(md==2?max(0,mx-2*mn):0),t=0;while(v<=lb&&t<n)v+=us[t++];mins=min(mins,t);}}
 int m(U x){return pc(x);}
 set<vector<U>>seen;
 void check(const U*ps,int total,int k,const string&q){
  int ov=0;vector<U>x;for(int j=0;j<total;j++)if(ps[j]){if((ov+=max(0,pc(ps[j])-h))>1)return;x.push_back(ps[j]);}
  if(x.size()>12||x.size()<ar)return;U single=0;for(U g:x)if(pc(g)==1)single|=g;if(pc(single)<mins)return;
 bool useful=false;for(auto&z:qs){if(x.size()<z.r||!z.md&&ov)continue;int upper=z.W;
 for(U g=single;g;g&=g-1)upper+=z.us[__builtin_ctzll(g)];int ext=0;if(z.md==2)for(U g:x)if(pc(g)==2){int a=z.us[__builtin_ctzll(g)],b=z.us[__builtin_ctzll(g&(g-1))];ext=max(ext,max(a,b)-2*min(a,b));}if(upper+ext>z.lb){useful=true;break;}}
 if(!useful)return;sort(x.begin(),x.end());if(seen.insert(x).second)out<<k<<" "<<q<<"\n";
 }
  void evaluate(const string&w,int k){U a[100]{};for(int j=0;j<n;j++)a[reply(k,w,ids[j])]|=1ull<<j;check(a,100,k,w);}
 void green(){vector<vector<pair<char,U>>>opts(9);for(int j=0;j<9;j++){map<U,char> mp;for(int c=0;c<10;c++)mp.emplace(pos[j][c],48+c);assert(mp.count(0));for(auto [ma,c]:mp)opts[j].push_back({c,ma});}q=string(9,'0');
 for(int cut=1;cut<9;cut++){array<array<uint8_t,64>,10>v{};auto rec=[&](auto&&go,int j)->void{if(j==9){U p[100]{};for(int i=0;i<n;i++)p[v[9][i]]|=1ull<<i;check(p,100,128+cut,q);return;}for(auto [d,b]:opts[j]){q[j]=d;for(int i=0;i<n;i++)v[j+1][i]=v[j][i]+((b>>i)&1)*(j<cut?10:1);go(go,j+1);}};rec(rec,0);}}
 vector<Hlf> halvesLocal(int d,bool left){unordered_set<string>seen;vector<Hlf>out;for(int z=0;z<10000;z++){string a=to_string(z);a=string(4-a.size(),'0')+a;string w=left?a+char(48+d):char(48+d)+a;string raw(n,0);for(int j=0;j<4;j++){int edge=(w[j]-48)*10+w[j+1]-48;for(int i=0;i<n;i++)raw[i]|=adj[ids[i]][edge]<<j;}if(!seen.insert(raw).second)continue;Hlf y{};y.q=w;for(int i=0;i<n;i++){int r=y.raw[i]=raw[i];U b=1ull<<i;int s=pc(r);if(!s)y.zero|=b;else if(s==1){y.one|=b;if(r&1)y.front|=b;if(r&8)y.back|=b;}else if(s==2){y.two|=b;if(r&(r>>1))y.near|=b;}}out.push_back(y);}return out;}
 void red(){for(int d=0;d<10;d++){auto L=halvesLocal(d,true),R=halvesLocal(d,false);rjoins+=(long long)L.size()*R.size();for(auto&p:L)for(auto&s:R){U a=p.zero&s.zero,b=(p.one&s.zero)|(p.zero&s.one);if(max(0,pc(a)-h)+max(0,pc(b)-h)>1)continue;auto both=(p.two&s.zero)|(p.zero&s.two)|(p.one&s.one),c=(p.near&s.zero)|(p.zero&s.near)|(p.back&s.front),e=both&~c;if(max(0,pc(a)-h)+max(0,pc(b)-h)+max(0,pc(c)-h)+max(0,pc(e)-h)>1)continue;U no=0;for(U x:{a,b,c,e})if(x&(x-1))no|=x;
 if(n-pc(no)<mins)continue;U ps[32]{};for(int i=0;i<n;i++)ps[runs[p.raw[i]|(s.raw[i]<<4)]]|=1ull<<i;int score=W;bool ok=true;for(U x:ps){if(pc(x)>h+1){ok=false;break;}if(x&&!(x&(x-1)))score+=m(x);}if(ok)check(ps,32,139,p.q+s.q.substr(1));}}}
 alignas(64) uint16_t M[10][64]{},col[10][64]{};int maskD=0;
 void allL(int dep,int ex){lc++;U masks[10]{};bool ok=true;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 __m512i sc[2];for(int j=0;j<2;j++)sc[j]=_mm512_popcnt_epi16(_mm512_load_si512(col[dep]+32*j));
 for(int a:{3,4,2,5,1,6,0,7,8,9}){auto b=_mm512_set1_epi16(a);U x=_mm512_cmpeq_epi16_mask(b,sc[0])|(U(_mm512_cmpeq_epi16_mask(b,sc[1]))<<32);x&=full;if(pc(x)>h){ok=false;break;}masks[a]=x;}
#else
 for(int i=0;i<n;i++){auto &x=masks[pc(col[dep][i])];x|=1ull<<i;if(pc(x)>h){ok=false;break;}}
#endif
 if(ok&&dep){string w=q.substr(0,dep);w.resize(9,w.back());check(masks,10,138,w);}if(dep==9)return;
 for(int d=0;d<10;d++)if((maskD>>d&1)&&d!=ex){q[dep]=48+d;
#if defined(__AVX512BITALG__) && defined(__AVX512BW__)
 for(int j=0;j<2;j++){auto z=_mm512_load_si512(col[dep]+32*j),u=_mm512_or_si512(z,_mm512_load_si512(M[d]+32*j)),v=_mm512_or_si512(_mm512_slli_epi16(z,1),_mm512_set1_epi16(1));_mm512_store_si512(col[dep+1]+32*j,_mm512_andnot_si512(_mm512_sub_epi16(u,v),u));}
#else
 for(int i=0;i<n;i++){unsigned z=col[dep][i],u=z|M[d][i];col[dep+1][i]=u&~(u-(2*z+1));}
#endif
 allL(dep+1,d);}}
 void lcs(){int r=ar;if(r>10)return;q=string(9,'0');set<string>zeroWords;for(int idx:ids){string rest;for(char c='0';c<='9';c++)if(T[idx].find(c)==string::npos)rest+=c;auto rec=[&](auto&&go,int j)->void{if(j==9){zeroWords.insert(q);return;}for(char c:rest){q[j]=c;go(go,j+1);}};rec(rec,0);}for(auto&s:zeroWords){zeroL++;evaluate(s,138);}if(r>9)return;assert(r>=7);set<string>sub;for(int i:ids){auto&t=T[i];for(int m=0;m<1<<t.size();m++)if(pc(m)==r){string s;for(int j=0;j<t.size();j++)if(m>>j&1)s+=t[j];sub.insert(s);}}for(auto&s:sub)for(int m=0;m<512;m++)if(pc(m)==r){auto go=[&](auto&&self,int j,int i)->void{if(j==9){lc++;evaluate(q,138);return;}if(m>>j&1){q[j]=s[i];self(self,j+1,i+1);}else for(char d='0';d<='9';d++){q[j]=d;self(self,j+1,i);}};go(go,0,0);}}
 void yellow(){map<string,int>histo;int v=0;for(int i:ids){string t=T[i];sort(t.begin(),t.end());v=max(v,++histo[t]);}if(v>h+1)return;q=string(9,'0');auto rec=[&](auto&&go,int j,int lo)->void{if(j==9){evaluate(q,137);return;}for(int i=lo;i<10;i++){q[j]=48+i;go(go,j+1,i);}};rec(rec,0,0);}
};
int main(int argc,char**argv){assert(argc==3);init();Ctx c;c.op=argv[1];c.label=atoi(argv[2]);for(int i=0;i<129;i++)if(reply(129,c.op,i)==c.label)c.ids.push_back(i);c.n=c.W=c.ids.size();if(c.op.size()==5)c.h=4;assert(c.n>0&&c.n<64);c.full=(1ull<<c.n)-1;c.targets();for(int i=0;i<c.n;i++)for(int d=0;d<10;d++){int j=P[c.ids[i]][d];if(j>=0)c.pos[j][d]|=1ull<<i;}out.open("work/low-"+c.op+"-"+to_string(c.label)+".tsv");if(c.ar>12)return 0;c.green();cout<<"GREEN "<<c.seen.size()<<endl;c.red();cout<<"RED cumulative "<<c.seen.size()<<" joins "<<c.rjoins<<endl;c.yellow();c.lcs();cout<<"all promising low "<<c.op<<" label "<<c.label<<" n "<<c.n<<" arity threshold "<<c.ar<<" minimum singles "<<c.mins<<" distinct "<<c.seen.size()<<" LCS subsequence trials "<<c.lc<<" zero-words "<<c.zeroL<<endl;}
