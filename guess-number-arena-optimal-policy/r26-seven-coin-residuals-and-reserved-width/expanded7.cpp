#include <bits/stdc++.h>
using namespace std;
struct Q{char o;string s;int c;};struct Action{Q q;vector<unsigned char> r;int rank;double ql;};struct Target{string s;int w,pos[10],bm[10];};
vector<Target>T;vector<Action>A;vector<int> pool[10],all[10];int genN=0, held=-1,rootN,seed=1;uint32_t rnd(){static uint32_t v=811;v^=v<<13;v^=v>>17;v^=v<<5;return v;}
int obs(Q const&q,Target const&t){
 int sz=q.s.size();
 if(q.o=='Y'){int r=0;for(char d:q.s)r+=t.pos[d-'0']>=0;return r;}
 if(q.o=='G'){int l=0,r=0;for(int k=0;k<sz;k++)if(t.pos[q.s[k]-'0']==k)(k<q.c?l:r)++;return 10*l+r;}
 if(q.o=='L'){unsigned v=0;for(char d:q.s){unsigned z=v|t.bm[d-'0'];v=z&~(z-((v<<1)|1));}return __builtin_popcount(v);}
 int z[10]={},run=0,prev=-3;for(char d:q.s){int pos=t.pos[d-'0'];run=(pos<0?0:prev+1==pos?run+1:1);prev=pos<0?-3:pos;for(int k=2;k<=run;k++)z[k]++;}int ret=0;for(int k=2;k<=sz;k++)ret=10*ret+z[k];return ret;
}
int weight(string s){int z=1;for(int j=2;j<=9-(int)s.size();j++)z*=j;return z;}
string fmt(int v,int k){string s=to_string(v);return string(k-s.size(),'0')+s;}
vector<unordered_map<string,int>>seen(10);
int add(Q q){
 int k=q.s.size(),n=T.size();genN++;string key(n,'\0');vector<int>cnt;unordered_map<int,int>ix;
 for(int i=0;i<n;i++){int ob=obs(q,T[i]);auto[it,inserted]=ix.try_emplace(ob,ix.size());if(inserted)cnt.push_back(0);int r=it->second;assert(r<256);key[i]=r;cnt[r]+=T[i].w;}
 assert(ix.size()<=255);if(ix.size()<=1)return -1;auto [it,ins]=seen[k].try_emplace(key,A.size());if(!ins)return it->second;
 int idx=A.size();double pen=0;for(int w:cnt)pen+=w*log2(w+0.01)+((w<=2)?0:.4*w);
 A.push_back({q,vector<unsigned char>(key.begin(),key.end()),(int)ix.size(),-pen});all[k].push_back(idx);return idx;
}
vector<Q> bonuses; void build(Q old){
 held=add(old);int n=T.size();for(int k=1;k<=9;k++){
  if(k<=3){int tot=pow(10,k);for(int z=0;z<tot;z++){string s=fmt(z,k);for(char o:string("YLR"))add({o,s,0});if(k==1)add({'G',s,0});else for(int c=1;c<k;c++)add({'G',s,c});}}
  else{
   int tot=k==4?8500:5500;for(int z=0;z<tot;z++){
    string s(k,'0');int ty=z%6;for(int i=0;i<k;i++){
     auto&t=T[rnd()%n].s;s[i]=ty%3==0?char('0'+rnd()%10):i<(int)t.size()?t[i]:char('0'+rnd()%10);
    }
    if(ty==2||ty==5){auto&t=T[rnd()%n].s;int a=rnd()%(t.size()+1);for(int i=0;i<k;i++){if(rnd()%5==0||a>=(int)t.size())a=rnd()%t.size();s[i]=t[a++];}}
    if(ty==4){auto&t=T[rnd()%n].s;string u=t;for(int j=0;j<2;j++)if(u.size())swap(u[rnd()%u.size()],u[rnd()%u.size()]);for(int i=0;i<k;i++)s[i]=u[i%u.size()];}
    if(z%2==0){add({'L',s,0});add({'R',s,0});}else{add({'G',s,1+(int)(rnd()%(k-1))});if(z%5==1)add({'Y',s,0});}
   }
  }

  if(k>=3){for(auto q:bonuses)if(q.s.size()==k)add(q);
   vector<string> neigh[10];for(auto&t:T)for(int j=1;j<(int)t.s.size();j++)neigh[t.s[j-1]-'0'].push_back(t.s.substr(j-1,2));
   for(int z=0;z<13000;z++){string u;int d=rnd()%10;u+=char('0'+d);
    while((int)u.size()<k){auto&adj=neigh[d];if(!adj.empty()&&rnd()%8){auto e=adj[rnd()%adj.size()];d=e[1]-'0';}else d=rnd()%10;u+=char('0'+d);}
    add({'R',u,0});if(z%4==0)add({'L',u,0});
   }
   vector<int>pick;for(int i:all[k])if(A[i].q.o=='R')pick.push_back(i);sort(pick.begin(),pick.end(),[](int a,int b){return A[a].ql!=A[b].ql?A[a].ql>A[b].ql:a<b;});
   for(int i=0;i<min(45,(int)pick.size());i++){auto o=A[pick[i]].q;for(int j=0;j<k;j++)for(char c='0';c<='9';c++){auto u=o;u.s[j]=c;add(u);}}
  }
  auto v=all[k];sort(v.begin(),v.end(),[](int i,int j){return A[i].ql==A[j].ql?i<j:A[i].ql>A[j].ql;});
  int keep=min(650,(int)v.size());for(int i=0;i<keep;i++)pool[k].push_back(v[i]);for(int i=keep;i<(int)v.size();i++)if(i>=keep&&i<keep+450){int a=i+rnd()%(v.size()-i);swap(v[i],v[a]);pool[k].push_back(v[i]);}
 }
}
int H(int W,int hi,int b){return max(0,(b+1)*hi-W);}
using Set=vector<short>;struct V{int val;int act;vector<pair<int,string>>sub;};unordered_map<string,V> memo;
string key(const Set&s,int b,int M){string v;v.push_back(b);v.push_back(M&255);v.push_back(M>>8);for(short i:s){v.push_back(i&255);v.push_back(i>>8);}return v;}
struct Candidate{int a,one,cap;double score;};long long evals=0,states=0;
V solve(const Set&S,int b,int M,bool fixed=false){
 string K=key(S,b,M);if(!fixed&&memo.count(K))return memo[K];
 int W=0,h=0;for(int i:S)W+=T[i].w,h=max(h,T[i].w);int base=H(W,h,b),U=max(base,max(0,b-1)*W);
 V ans{base,-1,{}};if(b<=1||base==U)return memo[K]=ans;states++;int n=S.size(),root=(n==rootN);
 // Require the provided historical opener only in the separately labelled held run.
 vector<Candidate> best;int direct=-1;int directv=base;
 for(int k=1;k<=9;k++){int cost=1+((M>>k)&1),r=b-cost;if(r<=0)continue;vector<Candidate>B;int capN=root?18:(n>=20?4:2);
 const auto &v=root?all[k]:pool[k];for(int id:v){
  if(fixed&&id!=held)continue;
  auto&a=A[id];array<int,256> mass{},mx{},num{};int group[256],ng=0;
  for(int i:S){int y=a.r[i];if(!num[y]++)group[ng++]=y;mass[y]+=T[i].w;mx[y]=max(mx[y],T[i].w);}
  if(ng<=1)continue;int one=0,cap=0;double e=0;evals++;
  for(int z=0;z<ng;z++){int y=group[z],t=num[y],w=mass[y],m=mx[y],v0=H(w,m,r);one+=v0;cap+=max(v0,(r-1)*w);double expected=t==1?r:r-1.-0.35*log2(1.0+(t-2)*0.65);e+=max((double)v0,expected*w);}
  if(one>directv){directv=one;direct=id;}
  if(!fixed&&one==U){V v{one,id,{}};return memo[K]=v;}
  if(cap<=directv&&!fixed)continue;double sc=e+.00001*one;Candidate x{id,one,cap,sc};
  if((int)B.size()<capN||sc>B.back().score){
   // prevent duplicate identical child partitions at this width from filling the beam
   bool dup=false;for(auto&t:B)if(t.score==sc&&t.one==one&&t.cap==cap){int fwd[256],rev[256];fill(fwd,fwd+256,-1);fill(rev,rev+256,-1);bool eq=true;for(int i:S){int y=a.r[i],z=A[t.a].r[i];if((fwd[y]>=0&&fwd[y]!=z)||(rev[z]>=0&&rev[z]!=y)){eq=false;break;}fwd[y]=z;rev[z]=y;}if(eq){dup=true;break;}}
   if(dup)continue;B.push_back(x);stable_sort(B.begin(),B.end(),[](auto&a,auto&b){return a.score>b.score;});if((int)B.size()>capN)B.pop_back();
  }
 }
 best.insert(best.end(),B.begin(),B.end());
 }
 if(direct!=-1)ans={directv,direct,{}};
 stable_sort(best.begin(),best.end(),[](auto&a,auto&b){return a.score>b.score;});
 int tested=0,lim=root?42:n>=25?5:n>=9?4:3;
 for(auto x:best){
  if((!fixed&&x.cap<=ans.val)||tested++>=lim)continue;int k=A[x.a].q.s.size(),r=b-1-((M>>k)&1),m=M|(1<<k);map<int,Set>g;for(int i:S)g[A[x.a].r[i]].push_back(i);
  int score=0;vector<pair<int,string>>sub;
  for(auto &[y,G]:g){auto z=solve(G,r,m);score+=z.val;if(z.act>=0)sub.push_back({G[0],key(G,r,m)});}
  if(score>ans.val||(fixed&&ans.act<0))ans={score,x.a,sub};
  if(!fixed&&score==U)break;
 }
 if(!fixed)memo[K]=ans;return ans;
}
void tree(ostream&os,V v){if(v.act<0){os<<"null";return;}auto q=A[v.act].q;int tag=q.o=='Y'?137:q.o=='L'?138:q.o=='R'?139:128+q.c;os<<'['<<tag<<",\""<<q.s<<"\",[";bool first=true;for(auto [i,K]:v.sub){if(!first)os<<',';first=false;os<<"[\""<<T[i].s<<"\",";tree(os,memo.at(K));os<<']';}os<<"]]";}
int main(int argc,char**argv){int n,M,cut;char op;string old;cin>>n>>M>>op>>old>>cut;rootN=n;for(int i=0;i<n;i++){Target t;cin>>t.s;t.w=weight(t.s);fill(t.pos,t.pos+10,-1);fill(t.bm,t.bm+10,0);for(int k=0;k<(int)t.s.size();k++){int d=t.s[k]-'0';t.pos[d]=k;t.bm[d]=1<<k;}T.push_back(t);}
 string mark,mode,word;int c;while(cin>>mark){if(mark=="BONUS"){cin>>mode>>word>>c;bonuses.push_back({mode[0],word,c});}string line;getline(cin,line);} build({op,old,cut});Set s;for(int i=0;i<n;i++)s.push_back(i);
 bool fixed=argc>1&&string(argv[1])=="held";auto v=solve(s,7,M,fixed);
 cout<<"{\"n\":"<<n<<",\"M\":"<<M<<",\"held\":"<<(fixed?"true":"false")<<",\"value\":"<<v.val<<",\"states\":"<<states<<",\"rowsTested\":"<<evals<<",\"generated\":"<<genN<<",\"bank\":"<<A.size()<<",\"plan\":";tree(cout,v);cout<<"}\n";
}
